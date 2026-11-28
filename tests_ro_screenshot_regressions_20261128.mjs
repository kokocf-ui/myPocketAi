import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';
import worker from './backend.js';
import { rankJourneySuggestions } from './journey_suggestion_rank.mjs';
import { createMixedLocalPlanner } from './mixed_local_planner.mjs';
import { rankMixedFlightCandidates } from './mixed_serpapi_discovery.mjs';
import { searchMixedIndicativeOptions } from './mixed_indicative_search.mjs';
import { ONE_FIELD_JOURNEY_SCRIPT } from './one_field_journey_ui.mjs';
import { parseJourneyExpression, assistantJourneyHandoff } from './assistant_bare_destination.mjs';

globalThis.crypto ??= webcrypto;

function haversineMeters(a, b) {
  const rad = Math.PI / 180;
  const latA = Number(a?.latitude ?? a?.lat), lonA = Number(a?.longitude ?? a?.lon);
  const latB = Number(b?.latitude ?? b?.lat), lonB = Number(b?.longitude ?? b?.lon);
  const dLat = (latB - latA) * rad;
  const dLon = (lonB - lonA) * rad;
  const lat1 = latA * rad;
  const lat2 = latB * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.min(1, Math.sqrt(h)));
}

const origFetch = globalThis.fetch;

// ---------------------------------------------------------------------------
// 1A. Piața Unirii 1, Oradea: resolve right inside Piața Unirii (<=120 m),
//     NEVER jump ~650 m away onto Strada Tudor Vladimirescu due to OSM mistag.
// ---------------------------------------------------------------------------
{
  globalThis.fetch = async (input) => {
    const u = new URL(String(input?.url || input));
    if (u.hostname === 'api.geoapify.com' && (u.pathname === '/v1/geocode/search' || u.pathname === '/v1/geocode/autocomplete')) {
      const text = String(u.searchParams.get('text') || '');
      const rogueTudorVladimirescu = {
        name: '1 Piața Unirii',
        street: 'Piața Unirii',
        housenumber: '1',
        city: 'Oradea',
        municipality: 'Municipiul Oradea',
        postcode: '410100',
        country: 'Romania',
        country_code: 'ro',
        result_type: 'building',
        lat: 47.05682,
        lon: 21.92081,
        formatted: 'Piața Unirii 1, 410100 Oradea, Romania'
      };
      const primariaOradea = {
        name: 'Primăria Municipiului Oradea',
        street: 'Piața Unirii',
        housenumber: '1-3',
        city: 'Oradea',
        municipality: 'Municipiul Oradea',
        postcode: '410100',
        country: 'Romania',
        country_code: 'ro',
        result_type: 'building',
        lat: 47.05528,
        lon: 21.92832,
        formatted: 'Primăria Municipiului Oradea, Piața Unirii 1-3, 410100 Oradea, Romania'
      };
      const piataUniriiSquare = {
        name: 'Piața Unirii',
        street: 'Piața Unirii',
        city: 'Oradea',
        municipality: 'Municipiul Oradea',
        postcode: '410100',
        country: 'Romania',
        country_code: 'ro',
        result_type: 'street',
        lat: 47.05482,
        lon: 21.92854,
        formatted: 'Piața Unirii, 410100 Oradea, Romania'
      };
      if (/^1\s+Pia/i.test(text)) {
        return Response.json({ results: [rogueTudorVladimirescu] });
      }
      return Response.json({ results: [rogueTudorVladimirescu, primariaOradea, piataUniriiSquare] });
    }
    return Response.json({ results: [], features: [] });
  };

  const res = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      journey_suggest: { query: 'Piața Unirii 1, Oradea', national_public_transport: false },
      language: 'ro'
    })
  }), { GEOAPIFY_API_KEY: 'test-geo' });
  const data = await res.json();
  assert.ok(Array.isArray(data.candidates) && data.candidates.length >= 1, 'Piața Unirii 1, Oradea must resolve a verified candidate');
  const distFromRealSquare = haversineMeters(data.candidates[0], { latitude: 47.05482, longitude: 21.92854 });
  assert.ok(distFromRealSquare <= 120, `Expected Piața Unirii 1 inside Piața Unirii (<=120 m), got ${Math.round(distFromRealSquare)} m`);
}

// ---------------------------------------------------------------------------
// 1B. Strada Morii 15, Oradea vs neighbouring commune Sânmartin (410100 Oradea):
//     must never return Sânmartin / Băile Felix disguised as Oradea.
// ---------------------------------------------------------------------------
{
  globalThis.fetch = async (input) => {
    const u = new URL(String(input?.url || input));
    if (u.hostname === 'api.geoapify.com') {
      return Response.json({
        results: [
          {
            street: 'Strada Morii',
            housenumber: '15',
            city: 'Oradea', // mistagged addr:city in OSM inside Comuna Sânmartin
            postcode: '410100',
            country: 'Romania',
            country_code: 'ro',
            result_type: 'building',
            lat: 47.00124,
            lon: 21.97348,
            formatted: 'Strada Morii 15, 410100 Oradea, Romania'
          },
          {
            street: 'Strada Morii',
            housenumber: '15',
            city: 'Oradea',
            municipality: 'Municipiul Oradea',
            postcode: '410605',
            country: 'Romania',
            country_code: 'ro',
            result_type: 'building',
            lat: 47.08842,
            lon: 21.91825,
            formatted: 'Strada Morii 15, 410605 Oradea, Romania'
          }
        ]
      });
    }
    return Response.json({ results: [], features: [] });
  };

  const res = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      journey_suggest: { query: 'Strada Morii 15, Oradea', national_public_transport: false },
      language: 'ro'
    })
  }), { GEOAPIFY_API_KEY: 'test-geo' });
  const data = await res.json();
  assert.equal(data.candidates.length, 1, 'Only Municipiul Oradea Strada Morii 15 may satisfy explicit Oradea locality');
  assert.ok(data.candidates[0].latitude > 47.05, 'Candidate must lie inside Municipiul Oradea, north of Sânmartin border');

  const ranked = rankJourneySuggestions('Strada Morii 15, Oradea', [
    {
      label: 'Strada Morii 15, 410100 Oradea, Romania',
      latitude: 47.00124,
      longitude: 21.97348,
      city: 'Sânmartin',
      country_code: 'RO',
      street: 'Strada Morii',
      house_number: '15',
      kind: 'building',
      _postcode: '410100'
    }
  ]);
  assert.equal(ranked.length, 0, 'rankJourneySuggestions must not let mistagged label override structured city Sânmartin');

  const indexSrc = fs.readFileSync(new URL('./index.js', import.meta.url), 'utf8');
  assert.match(indexSrc, /sameStageEndpoint/, 'openTransitJourneyMap must guard against A -> A walk stage headers');
}

// ---------------------------------------------------------------------------
// 2. Oradea -> Piața Unirii 2, Cluj-Napoca: includes urban CTP Cluj transit leg
//    from Cluj arrival hub to Piața Unirii 2 instead of >2 km pure walking.
// ---------------------------------------------------------------------------
{
  globalThis.fetch = async (input, init) => {
    const u = new URL(String(input?.url || input));
    if (u.hostname === 'mcp.bilo.ro' && u.pathname === '/api/v1/search') {
      return Response.json({
        results: [
          {
            mode: 'bus',
            operator: 'Fany',
            route: 'BUS 101',
            from: 'Autogara Oradea',
            fromLocality: 'Oradea',
            to: 'Autogara Fany Cluj-Napoca',
            toLocality: 'Cluj-Napoca',
            departureTime: '07:00',
            arrivalTime: '09:45',
            durationMinutes: 165
          }
        ]
      });
    }
    if (u.hostname === 'bilo.ro') {
      return Response.json({ results: [] });
    }
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v1/geocode/search') {
      const text = String(u.searchParams.get('text') || '');
      if (/Oradea/i.test(text)) {
        return Response.json({
          features: [{
            properties: {
              name: 'Autogara Oradea',
              city: 'Oradea',
              country_code: 'ro',
              lat: 47.0695,
              lon: 21.9345,
              formatted: 'Autogara Oradea, Oradea, Romania'
            }
          }]
        });
      }
      if (/Cluj/i.test(text)) {
        return Response.json({
          features: [{
            properties: {
              name: 'Autogara Fany Cluj-Napoca',
              city: 'Cluj-Napoca',
              country_code: 'ro',
              lat: 46.7848,
              lon: 23.5872,
              formatted: 'Autogara Fany, Cluj-Napoca, Romania'
            }
          }]
        });
      }
      return Response.json({ features: [] });
    }
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v1/routing') {
      const mode = u.searchParams.get('mode');
      const [wpA, wpB] = String(u.searchParams.get('waypoints') || '').split('|').map(p => p.split(',').map(Number));
      const dist = haversineMeters({ latitude: wpA[0], longitude: wpA[1] }, { latitude: wpB[0], longitude: wpB[1] });
      const speed = mode === 'walk' ? 1.3 : 7.5;
      const secs = Math.max(60, Math.round(dist * 1.25 / speed));
      return Response.json({
        features: [{
          properties: {
            distance: Math.round(dist * 1.25),
            distance_units: 'meters',
            time: secs,
            legs: [{ steps: [{ distance: Math.round(dist * 1.25), instruction: { text: 'Mergi înainte.' } }] }]
          },
          geometry: {
            type: 'LineString',
            coordinates: [[wpA[1], wpA[0]], [(wpA[1] + wpB[1]) / 2, (wpA[0] + wpB[0]) / 2], [wpB[1], wpB[0]]]
          }
        }]
      });
    }
    if (u.hostname === 'overpass.kumi.systems' || u.hostname === 'maps.mail.ru') {
      return Response.json({
        elements: [
          { id: 101, type: 'node', lat: 46.7842, lon: 23.5875, tags: { name: 'Gara Cluj-Napoca', highway: 'bus_stop' } },
          { id: 102, type: 'node', lat: 46.7701, lon: 23.5892, tags: { name: 'Memorandumului Sud', highway: 'bus_stop' } },
          {
            id: 9001,
            type: 'relation',
            tags: { type: 'route', route: 'bus', ref: '9', operator: 'CTP Cluj-Napoca' },
            members: [
              { type: 'node', ref: 101, role: 'stop' },
              { type: 'node', ref: 102, role: 'stop' }
            ]
          }
        ]
      });
    }
    return Response.json({ results: [], features: [] });
  };

  const mockRoUrbanVpc = {
    fetch: async () => Response.json({ status: 'no_routes', journeys: [] })
  };

  const res = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'Transport public de la Piața Unirii 1, Oradea la Piața Unirii 2, Cluj-Napoca',
      language: 'ro',
      module: 'maps',
      mixed_journey: true,
      journey_origin: {
        label: 'Piața Unirii 1, Oradea, Romania',
        city: 'Oradea',
        country_code: 'RO',
        latitude: 47.05528,
        longitude: 21.92832
      },
      transit_destination: {
        label: 'Piața Unirii 2, Cluj-Napoca, Romania',
        city: 'Cluj-Napoca',
        country_code: 'RO',
        latitude: 46.7694,
        longitude: 23.5898
      },
      transit_departure_at: '2026-11-29T07:00:00+02:00'
    })
  }), {
    AI: { run: async () => ({ response: '' }) },
    BILO_API_KEY: 'test-bilo',
    GEOAPIFY_API_KEY: 'test-geo',
    RO_URBAN_VPC: mockRoUrbanVpc,
    RO_URBAN_API_TOKEN: 'secret-service-token-12345678901234567890'
  });

  const payload = await res.json();
  assert.equal(payload.transit_available, true, 'Oradea -> Cluj-Napoca must return verified transit journeys');
  const firstJourney = payload.transit[0];
  const clujUrbanLeg = firstJourney.legs.find(l => (l.lineNames || []).includes('9') || /9|CTP/i.test(`${l.line || ''} ${l.operator || ''} ${l.summary || ''}`));
  assert.ok(clujUrbanLeg, `Expected local urban CTP Cluj leg to Piața Unirii 2, got legs: ${JSON.stringify(firstJourney.legs.map(l => ({ mode: l.mode, line: l.line || l.lineNames, from: l.from, to: l.to, urban: l.urban_leg })))}`);
}

// ---------------------------------------------------------------------------
// 3 & 4. Biserica cu Lună, Oradea -> Crângași, Bucharest:
//        - Exonym "Bucharest" resolves to "București" for Bilo rail/coach
//        - Bilo rail/coach suppresses redundant Exa/Brave ground quota error
//        - OMR (4.5 km from Oradea) outranks CLJ (136 km from Oradea)
//        - Flight airport access (Oradea -> OMR) & egress (OTP -> Crângași, 16.5 km)
//          produce verified local ground legs instead of "nu este încă verificat".
// ---------------------------------------------------------------------------
{
  const rankedCandidates = rankMixedFlightCandidates(
    [
      {
        totalFlightDurationMinutes: 55,
        legs: [{ from: 'CLJ', to: 'OTP', startLocal: '2026-11-29T06:15', endLocal: '2026-11-29T07:10', flightNumber: 'RO 650', airline: 'TAROM' }]
      },
      {
        totalFlightDurationMinutes: 70,
        legs: [{ from: 'OMR', to: 'OTP', startLocal: '2026-11-29T09:30', endLocal: '2026-11-29T10:40', flightNumber: 'H4 102', airline: 'HiSky' }]
      }
    ],
    {
      max: 10,
      airportCandidates: {
        origin: [
          { iata: 'OMR', name: 'Oradea Airport', latitude: 47.0253, longitude: 21.9025, distanceMeters: 4500 },
          { iata: 'CLJ', name: 'Cluj Airport', latitude: 46.7852, longitude: 23.6862, distanceMeters: 136000 }
        ],
        destination: [
          { iata: 'OTP', name: 'Henri Coandă Airport', latitude: 44.5711, longitude: 26.085, distanceMeters: 15800 }
        ]
      }
    }
  );
  assert.equal(rankedCandidates[0].legs[0].from, 'OMR', 'Nearby Oradea Airport (OMR) must outrank distant Cluj Airport (CLJ)');

  let exaOrBraveCalls = 0;
  const mixedNoGround = await searchMixedIndicativeOptions(
    { EXA_API_KEY: 'exa-key', BRAVE_SEARCH_API_KEY: 'brave-key' },
    {
      origin: { label: 'Biserica cu Lună, Piața Unirii 2, Oradea, Romania', city: 'Oradea', country_code: 'RO', latitude: 47.0545, longitude: 21.9289 },
      destination: { label: 'Crângași, Bucharest, Romania', city: 'București', country_code: 'RO', latitude: 44.4519, longitude: 26.0478 },
      departureAt: '2026-11-29T03:04:00+02:00',
      includeFlights: false,
      includeGroundDiscovery: false
    },
    {
      fetcher: async (url) => {
        if (/exa\.ai|search\.brave\.com/i.test(String(url))) exaOrBraveCalls++;
        return Response.json({});
      }
    }
  );
  assert.equal(exaOrBraveCalls, 0, 'includeGroundDiscovery: false must not spend subrequests or trigger quota errors on Exa/Brave');
  assert.deepEqual(mixedNoGround.operator_source_errors || [], [], 'No false ground refusal/quota banner may be emitted when Bilo already succeeded');

  const roUrbanMock = {
    fetch: async () => Response.json({ status: 'no_routes', journeys: [] })
  };
  const envWithRoUrban = {
    AI: { run: async () => ({ response: '' }) },
    GEOAPIFY_API_KEY: 'test-geo',
    RO_URBAN_VPC: roUrbanMock,
    RO_URBAN_API_TOKEN: 'secret-service-token-12345678901234567890'
  };
  globalThis.fetch = async (input, init) => {
    const u = new URL(String(input?.url || input));
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v1/routing') {
      const mode = u.searchParams.get('mode');
      const [wpA, wpB] = String(u.searchParams.get('waypoints') || '').split('|').map(p => p.split(',').map(Number));
      const dist = haversineMeters({ latitude: wpA[0], longitude: wpA[1] }, { latitude: wpB[0], longitude: wpB[1] });
      const speed = mode === 'walk' ? 1.3 : 8.5;
      return Response.json({
        features: [{
          properties: {
            distance: Math.round(dist * 1.2),
            distance_units: 'meters',
            time: Math.max(90, Math.round(dist * 1.2 / speed)),
            legs: [{ steps: [{ distance: Math.round(dist * 1.2), instruction: { text: 'Continue.' } }] }]
          },
          geometry: {
            type: 'LineString',
            coordinates: [[wpA[1], wpA[0]], [wpB[1], wpB[0]]]
          }
        }]
      });
    }
    if (u.hostname === 'overpass.kumi.systems' || u.hostname === 'maps.mail.ru') {
      const body = decodeURIComponent(String(init?.body || input?.body || ''));
      if (body.includes('47.0')) {
        return Response.json({
          elements: [
            { id: 1, type: 'node', lat: 47.0547, lon: 21.9286, tags: { name: 'Piața Unirii', highway: 'bus_stop' } },
            { id: 2, type: 'node', lat: 47.0358, lon: 21.9070, tags: { name: 'Aeroportul Oradea', highway: 'bus_stop' } },
            { id: 28, type: 'relation', tags: { type: 'route', route: 'bus', ref: '28', operator: 'OTL' }, members: [{ type: 'node', ref: 1, role: 'stop' }, { type: 'node', ref: 2, role: 'stop' }] }
          ]
        });
      }
      return Response.json({
        elements: [
          { id: 11, type: 'node', lat: 44.5721, lon: 26.0772, tags: { name: 'Aeroport Henri Coandă Sosiri', highway: 'bus_stop' } },
          { id: 12, type: 'node', lat: 44.4524, lon: 26.0481, tags: { name: 'Crângași', highway: 'bus_stop' } },
          { id: 100, type: 'relation', tags: { type: 'route', route: 'bus', ref: '100', operator: 'STB' }, members: [{ type: 'node', ref: 11, role: 'stop' }, { type: 'node', ref: 12, role: 'stop' }] }
        ]
      });
    }
    return Response.json({ results: [], features: [] });
  };
  const planner = createMixedLocalPlanner({
    env: envWithRoUrban,
    dispatch: (req, e) => worker.fetch(req, e),
    language: 'ro'
  });

  const accessRes = await planner(
    envWithRoUrban,
    { label: 'Biserica cu Lună, Piața Unirii 2, Oradea', city: 'Oradea', country_code: 'RO', latitude: 47.0545, longitude: 21.9289 },
    { iata: 'OMR', label: 'Aeroportul Internațional Oradea', city: 'Oradea', country_code: 'RO', latitude: 47.0253, longitude: 21.9025 },
    4,
    { departureAt: '2026-11-29T07:30:00+02:00' }
  );
  assert.ok(accessRes.journeys.length >= 1, 'Oradea -> OMR airport access must resolve a verified ground journey');
  assert.ok(accessRes.journeys[0].walkToFirstStop, 'Airport access journey must carry walkToFirstStop');
  assert.ok(accessRes.journeys[0].arrivalPoint, 'Airport access journey must carry arrivalPoint');

  const egressRes = await planner(
    envWithRoUrban,
    { iata: 'OTP', label: 'Aeroportul Internațional Henri Coandă', city: 'Otopeni', country_code: 'RO', latitude: 44.5711, longitude: 26.085 },
    { label: 'Crângași, Bucharest, Romania', city: 'București', country_code: 'RO', latitude: 44.4519, longitude: 26.0478 },
    4,
    { departureAt: '2026-11-29T11:10:00+02:00' }
  );
  assert.ok(egressRes.journeys.length >= 1, 'OTP -> Crângași (16.5 km) airport egress must resolve a verified ground journey');
  assert.ok(egressRes.journeys[0].legs.some(l => l.mode !== 'walking'), 'OTP -> Crângași must use transit rather than pure walking');

  let biloBodies = [];
  globalThis.fetch = async (input, init) => {
    const u = new URL(String(input?.url || input));
    if (u.hostname === 'mcp.bilo.ro' && u.pathname === '/api/v1/search') {
      const body = JSON.parse(String(init?.body || '{}'));
      biloBodies.push(body);
      return Response.json({
        results: [
          {
            mode: 'train',
            operator: 'CFR Călători',
            trainNumber: 'IR 1742',
            from: 'Oradea',
            fromLocality: 'Oradea',
            to: 'București Nord',
            toLocality: 'București',
            departureTime: '05:10',
            arrivalTime: '17:35',
            durationMinutes: 745
          },
          {
            mode: 'bus',
            operator: 'FlixBus',
            route: 'BUS 910',
            from: 'Autogara Oradea',
            fromLocality: 'Oradea',
            to: 'Autogara Militari București',
            toLocality: 'București',
            departureTime: '06:30',
            arrivalTime: '16:30',
            durationMinutes: 600
          }
        ]
      });
    }
    if (u.hostname === 'bilo.ro') return Response.json({ results: [] });
    if (u.hostname === 'api.geoapify.com') {
      if (u.pathname === '/v1/geocode/search') {
        const text = String(u.searchParams.get('text') || '');
        if (/Oradea/i.test(text)) return Response.json({ features: [{ properties: { name: 'Gara Oradea', city: 'Oradea', country_code: 'ro', lat: 47.0694, lon: 21.9339, formatted: 'Gara Oradea, Romania' } }] });
        if (/Bucure/i.test(text)) return Response.json({ features: [{ properties: { name: 'Gara București Nord', city: 'București', country_code: 'ro', lat: 44.4468, lon: 26.0744, formatted: 'Gara de Nord, București, Romania' } }] });
        return Response.json({ features: [] });
      }
      if (u.pathname === '/v1/routing') {
        const [wpA, wpB] = String(u.searchParams.get('waypoints') || '').split('|').map(p => p.split(',').map(Number));
        const dist = haversineMeters({ latitude: wpA[0], longitude: wpA[1] }, { latitude: wpB[0], longitude: wpB[1] });
        return Response.json({
          features: [{
            properties: { distance: Math.round(dist * 1.2), distance_units: 'meters', time: Math.max(90, Math.round(dist / 5)), legs: [{ steps: [{ distance: Math.round(dist * 1.2), instruction: { text: 'Mergi.' } }] }] },
            geometry: { type: 'LineString', coordinates: [[wpA[1], wpA[0]], [wpB[1], wpB[0]]] }
          }]
        });
      }
    }
    if (u.hostname === 'overpass.kumi.systems' || u.hostname === 'maps.mail.ru') {
      return Response.json({
        elements: [
          { id: 21, type: 'node', lat: 44.4469, lon: 26.0742, tags: { name: 'Gara de Nord', railway: 'subway_entrance' } },
          { id: 22, type: 'node', lat: 44.4518, lon: 26.0476, tags: { name: 'Crângași', railway: 'subway_entrance' } },
          { id: 501, type: 'relation', tags: { type: 'route', route: 'subway', ref: 'M1', operator: 'Metrorex' }, members: [{ type: 'node', ref: 21, role: 'stop' }, { type: 'node', ref: 22, role: 'stop' }] }
        ]
      });
    }
    return Response.json({ results: [], features: [] });
  };

  const chatRes = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'Transport public de la Biserica cu Lună, Piața Unirii 2, Oradea la Crângași, Bucharest',
      language: 'ro',
      module: 'maps',
      mixed_journey: true,
      journey_origin: {
        label: 'Biserica cu Lună, Piața Unirii 2, Oradea, Romania',
        city: 'Oradea',
        country_code: 'RO',
        latitude: 47.0545,
        longitude: 21.9289
      },
      transit_destination: {
        label: 'Crângași, Bucharest, Romania',
        city: 'Bucharest',
        country_code: 'RO',
        latitude: 44.4519,
        longitude: 26.0478
      },
      transit_departure_at: '2026-11-29T03:04:00+02:00'
    })
  }), {
    AI: { run: async () => ({ response: '' }) },
    BILO_API_KEY: 'test-bilo',
    GEOAPIFY_API_KEY: 'test-geo',
    EXA_API_KEY: 'exa-key',
    BRAVE_SEARCH_API_KEY: 'brave-key',
    RO_URBAN_VPC: roUrbanMock,
    RO_URBAN_API_TOKEN: 'secret-service-token-12345678901234567890'
  });
  const chatPayload = await chatRes.json();
  assert.ok(biloBodies.length >= 1, 'English exonym "Bucharest" must dispatch Romanian national Bilo search');
  assert.equal(biloBodies[0].origin, 'Oradea');
  assert.equal(biloBodies[0].destination, 'București');
  assert.equal(chatPayload.transit_available, true, 'Oradea -> Crângași, Bucharest must return verified rail and coach journeys');
  assert.ok(chatPayload.transit.length >= 2, 'Both train and coach options must be returned');
  assert.deepEqual(chatPayload.operator_source_errors || [], [], 'No ground search refusal/quota error may appear alongside verified Bilo journeys');
}

// ---------------------------------------------------------------------------
// 4. Follow-up screenshot 183636 / 183738:
//    Strada Nufărului 1, Oradea must NEVER resolve into Sântandrei (47.0315, 21.8695,
//    mistagged addr:city=Oradea, postcode=410100), while explicit Sântandrei still works.
// ---------------------------------------------------------------------------
{
  globalThis.fetch = async (input) => {
    const u = new URL(String(input?.url || input));
    if (u.hostname === 'api.geoapify.com') {
      return Response.json({
        results: [
          {
            street: 'Strada Nufărului',
            housenumber: '1',
            city: 'Oradea', // mistagged OSM building in Comuna Sântandrei
            postcode: '410100',
            country: 'Romania',
            country_code: 'ro',
            result_type: 'building',
            lat: 47.03152,
            lon: 21.86948,
            formatted: 'Strada Nufărului 1, 410100 Oradea, Romania'
          },
          {
            street: 'Strada Nufărului',
            housenumber: '1',
            city: 'Oradea',
            municipality: 'Municipiul Oradea',
            postcode: '410583',
            country: 'Romania',
            country_code: 'ro',
            result_type: 'building',
            lat: 47.04421,
            lon: 21.94652,
            formatted: 'Strada Nufărului 1, 410583 Oradea, Romania'
          }
        ]
      });
    }
    return Response.json({ results: [], features: [] });
  };

  const resOradea = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      journey_suggest: { query: 'Strada Nufărului 1, Oradea', national_public_transport: false },
      language: 'ro'
    })
  }), { GEOAPIFY_API_KEY: 'test-geo' });
  const dataOradea = await resOradea.json();
  assert.equal(dataOradea.candidates.length, 1, 'Sântandrei mistagged Oradea address must be rejected for explicit Oradea');
  assert.ok(dataOradea.candidates[0].longitude > 21.92, 'Must resolve inside Municipiul Oradea (Nufărul), not Sântandrei');

  const resSantandrei = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      journey_suggest: { query: 'Strada Nufărului 1, Sântandrei', national_public_transport: false },
      language: 'ro'
    })
  }), { GEOAPIFY_API_KEY: 'test-geo' });
  const dataSantandrei = await resSantandrei.json();
  assert.equal(dataSantandrei.candidates.length, 1, 'Explicit Sântandrei query must still match Sântandrei');
  assert.ok(dataSantandrei.candidates[0].longitude < 21.895);
}

// ---------------------------------------------------------------------------
// 5. Follow-up screenshot 183339:
//    "De la Morii 15, Oradea la Crângași 2, București"
//    (A) Backend queries "Strada Morii 15, Oradea" when bare street "Morii 15, Oradea" is entered.
//    (B) If #15 is unmapped in Oradea OSM, One-Field UI falls back to verified "Strada Morii, Oradea"
//        instead of failing with "Nu am putut confirma plecarea."
// ---------------------------------------------------------------------------
{
  const seenTexts = [];
  globalThis.fetch = async (input) => {
    const u = new URL(String(input?.url || input));
    if (u.hostname === 'api.geoapify.com') {
      const text = String(u.searchParams.get('text') || '');
      seenTexts.push(text);
      if (/^Strada Morii 15,\s*Oradea$/i.test(text)) {
        return Response.json({
          results: [{
            street: 'Strada Morii',
            housenumber: '15',
            city: 'Oradea',
            municipality: 'Municipiul Oradea',
            postcode: '410605',
            country: 'Romania',
            country_code: 'ro',
            result_type: 'building',
            lat: 47.0744,
            lon: 21.8975,
            formatted: 'Strada Morii 15, 410605 Oradea, Romania'
          }]
        });
      }
      return Response.json({ results: [] });
    }
    return Response.json({ results: [] });
  };

  const resBare = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      journey_suggest: { query: 'Morii 15, Oradea', national_public_transport: false },
      language: 'ro'
    })
  }), { GEOAPIFY_API_KEY: 'test-geo' });
  const dataBare = await resBare.json();
  assert.ok(seenTexts.some(t => /^Strada Morii 15,\s*Oradea$/i.test(t)), 'Bare Romanian street must also query "Strada <street>"');
  assert.equal(dataBare.candidates.length, 1, 'Morii 15, Oradea must resolve when indexed under Strada Morii 15');

  // Case B: Unmapped house #15 in Oradea -> One-Field UI offers verified "Strada Morii, Oradea"
  const makeEl = (tag) => {
    const cls = new Set();
    const el = {
      tagName: String(tag || 'div').toUpperCase(),
      className: '',
      id: '',
      value: '',
      _text: '',
      innerHTML: '',
      style: { cssText: '' },
      classList: { add(...c) { c.forEach(x => cls.add(x)); }, remove(...c) { c.forEach(x => cls.delete(x)); }, contains: x => cls.has(x) },
      attrs: new Map(),
      children: [],
      listeners: new Map(),
      get textContent() { return this._text + this.children.map(c => c.textContent || '').join(''); },
      set textContent(v) { this._text = String(v ?? ''); this.children = []; },
      setAttribute(k, v) { this.attrs.set(k, String(v)); },
      getAttribute(k) { return this.attrs.get(k) ?? null; },
      append(...nodes) {
        for (const n of nodes) {
          this.children.push(typeof n === 'string' ? { textContent: n, children: [] } : n);
        }
      },
      appendChild(n) { this.children.push(n); return n; },
      replaceChildren(...nodes) { this.children = []; this._text = ''; this.append(...nodes); },
      remove() {},
      addEventListener(ev, fn) {
        if (!this.listeners.has(ev)) this.listeners.set(ev, []);
        this.listeners.get(ev).push(fn);
      },
      removeEventListener() {},
      dispatch(ev, extra = {}) {
        for (const fn of (this.listeners.get(ev) || [])) fn({ target: this, preventDefault() {}, stopImmediatePropagation() {}, ...extra });
      },
      click() {
        if (typeof this.onclick === 'function') this.onclick({ preventDefault() {} });
        this.dispatch('click');
      },
      focus() {},
      blur() {},
      contains: () => true,
      isConnected: true
    };
    return el;
  };
  const host = makeEl('div');
  host.id = 'moduleLayerBody';
  const chatInput = makeEl('input');
  let pendingTimer = null;
  const doc = {
    createElement: makeEl,
    createTextNode: text => ({ textContent: String(text ?? ''), children: [] }),
    getElementById: id => (id === 'moduleLayerBody' ? host : null),
    querySelector: () => null,
    contains: () => true,
    body: { contains: () => true }
  };
  const uiMocks = new Map([
    ['Crângași 2, București', {
      candidates: [{
        label: 'Calea Crângași 2, Sector 6, București, România',
        latitude: 44.4519,
        longitude: 26.0478,
        city: 'București',
        country_code: 'RO',
        street: 'Calea Crângași',
        house_number: '2',
        kind: 'building'
      }],
      completions: []
    }],
    ['Morii 15, Oradea', { candidates: [], completions: [] }],
    ['Strada Morii, Oradea', {
      candidates: [{
        label: 'Strada Morii, Oradea, România',
        latitude: 47.0744,
        longitude: 21.8975,
        city: 'Oradea',
        country_code: 'RO',
        street: 'Strada Morii',
        kind: 'street'
      }],
      completions: []
    }]
  ]);
  const ctx = vm.createContext({
    state: { language: 'ro', activeModule: 'maps', busy: false, navigationReturnContext: null },
    CLIENT_CONFIG: { apiUrl: 'https://example.test/api/chat' },
    TRAVEL_MODE_TEXT: {
      ro: ['Cum călătorești?', 'Pe jos', 'Transport public', 'Cu mașina'],
      en: ['How do you travel?', 'Walking', 'Public transport', 'Driving']
    },
    $: id => doc.getElementById(id),
    inputEl: chatInput,
    document: doc,
    AbortController,
    fetch: async (_url, opts) => {
      const { journey_suggest } = JSON.parse(opts.body);
      return { ok: true, json: async () => uiMocks.get(journey_suggest.query) || { candidates: [], completions: [] } };
    },
    setTimeout: fn => { pendingTimer = fn; return 1; },
    clearTimeout: () => { pendingTimer = null; },
    setModuleLayerMode: () => {},
    dialogText: (ro, en) => ro || en,
    rememberNavigationSource: () => {},
    enterModuleRouteConversation: () => {},
    submitMessage: async () => {},
    runModuleSearch: async () => {},
    parseJourneyExpression,
    assistantJourneyHandoff
  });
  vm.runInContext(ONE_FIELD_JOURNEY_SCRIPT, ctx);
  ctx.showOneFieldJourney({ id: 'journey', mixedJourney: true });
  const [, uiInput, , statusEl, , resultsEl, confirmedEl] = host.children[0].children;
  uiInput.value = 'De la Morii 15, Oradea la Crângași 2, București';
  uiInput.dispatch('input');
  await pendingTimer();
  await new Promise(r => setImmediate(r));
  assert.equal(resultsEl.children.length, 1);
  resultsEl.children[0].click();
  for (let i = 0; i < 6; i++) await new Promise(r => setImmediate(r));

  assert.doesNotMatch(statusEl.textContent, /Nu am putut confirma plecarea/i, 'Unmapped house #15 must fall back to verified street instead of failing');
  assert.equal(resultsEl.children.length, 1, 'Verified Strada Morii, Oradea button must be offered');
  assert.match(resultsEl.children[0].textContent, /Strada Morii, Oradea/);
  resultsEl.children[0].click();
  await new Promise(r => setImmediate(r));
  assert.ok(confirmedEl.children.length >= 2, 'Tapping verified street origin must open travel mode cards');
}

// ---------------------------------------------------------------------------
// 6. Follow-up screenshots 183738, 183739, 183805, 183811:
//    Full live-faithful Worker /api/chat test for Strada Nufărului 1, Oradea ->
//    Calea Crângași 2, București:
//    - Runway centroid airport coords (OMR 47.0253,21.9025; OTP 44.5711,26.0850; BAY 47.6584,23.4700)
//    - 1-transfer Overpass urban transit (Tram T1 + Bus 28 to OMR; Bus 100 + Tram 41 from OTP)
//    - Whole-day Bilo search with 10 tripIds + trip-details
//    - Enforces <= 45 total fetch() subrequests (strictly under Cloudflare's 50-subrequest limit!)
//    - Enforces verified ground legs on OMR -> OTP AND BAY -> OTP!
// ---------------------------------------------------------------------------
{
  let totalSubrequests = 0;
  let biloSearchCalls = 0;
  globalThis.fetch = async (input, init) => {
    totalSubrequests++;
    const u = new URL(String(input?.url || input));

    if (u.hostname === 'mcp.bilo.ro' && u.pathname === '/api/v1/search') {
      biloSearchCalls++;
      const body = JSON.parse(String(init?.body || '{}'));
      if (/Baia Mare|Maramure/i.test(String(body.destination || ''))) {
        return Response.json({
          results: [{
            id: 'bilo-omr-bay-1',
            mode: 'bus',
            operator: 'Fany',
            route: 'BUS 401',
            from: 'Autogara Oradea',
            fromLocality: 'Oradea',
            to: 'Autogara Baia Mare',
            toLocality: 'Baia Mare',
            departureTime: '06:00',
            arrivalTime: '09:20',
            durationMinutes: 200
          }]
        });
      }
      // 10 records with tripIds (previously caused 21 subrequests per call!)
      return Response.json({
        results: Array.from({ length: 10 }, (_, idx) => ({
          id: `bilo-ob-${idx + 1}`,
          mode: idx % 2 === 0 ? 'train' : 'bus',
          operator: idx % 2 === 0 ? 'CFR Călători' : 'FlixBus',
          route: idx % 2 === 0 ? `IR ${1741 + idx}` : `BUS ${300 + idx}`,
          from: idx % 2 === 0 ? 'Oradea' : 'Autogara Oradea',
          fromLocality: 'Oradea',
          to: idx % 2 === 0 ? 'București Nord' : 'Autogara Militari',
          toLocality: 'București',
          departureTime: `0${5 + (idx % 4)}:15`,
          arrivalTime: `${16 + (idx % 4)}:45`,
          durationMinutes: 690
        }))
      });
    }
    if (u.hostname === 'mcp.bilo.ro' && u.pathname === '/api/v1/trip-details') {
      const { tripId } = JSON.parse(String(init?.body || '{}'));
      if (tripId === 'bilo-omr-bay-1') {
        return Response.json({
          trip: {
            mode: 'bus',
            operator: 'Fany',
            line: 'BUS 401',
            from: 'Autogara Oradea',
            to: 'Autogara Baia Mare',
            departureTime: '06:00',
            arrivalTime: '09:20',
            durationMinutes: 200
          }
        });
      }
      const n = Number(String(tripId).split('-').pop()) || 1;
      return Response.json({
        trip: {
          mode: n % 2 === 1 ? 'train' : 'bus',
          operator: n % 2 === 1 ? 'CFR Călători' : 'FlixBus',
          line: n % 2 === 1 ? `IR ${1740 + n}` : `BUS ${300 + n}`,
          from: n % 2 === 1 ? 'Oradea' : 'Autogara Oradea',
          to: n % 2 === 1 ? 'București Nord' : 'Autogara Militari',
          departureTime: `0${5 + (n % 4)}:15`,
          arrivalTime: `${16 + (n % 4)}:45`,
          durationMinutes: 690
        }
      });
    }
    if (u.hostname === 'bilo.ro') {
      return Response.json({ results: [] });
    }
    if (u.hostname === 'serpapi.com') {
      if (u.pathname === '/account.json') {
        return Response.json({ plan_monthly_price: 0, total_searches_left: 95 });
      }
      const outDate = String(u.searchParams.get('outbound_date') || '2026-11-30');
      const depId = String(u.searchParams.get('departure_id') || '');
      const arrId = String(u.searchParams.get('arrival_id') || '');
      const bestFlights = [];
      if (depId.split(',').includes('OMR') && arrId.split(',').includes('OTP')) {
        bestFlights.push({
          price: 78,
          total_duration: 65,
          flights: [{
            airline: 'TAROM',
            flight_number: 'RO 628',
            duration: 65,
            departure_airport: { id: 'OMR', name: 'Oradea Airport', time: `${outDate} 14:20` },
            arrival_airport: { id: 'OTP', name: 'Henri Coandă Airport', time: `${outDate} 15:25` }
          }]
        });
      }
      if (depId.split(',').includes('BAY') && arrId.split(',').includes('OTP')) {
        bestFlights.push({
          price: 92,
          total_duration: 75,
          flights: [{
            airline: 'HiSky',
            flight_number: 'H4 472',
            duration: 75,
            departure_airport: { id: 'BAY', name: 'Maramureș International Airport', time: `${outDate} 13:10` },
            arrival_airport: { id: 'OTP', name: 'Henri Coandă Airport', time: `${outDate} 14:25` }
          }]
        });
      }
      return Response.json({ best_flights: bestFlights, other_flights: [] });
    }
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v2/places') {
      const f = String(u.searchParams.get('filter') || '');
      // Return runway centroids (>1.25 km from terminal stops!) just like live Geoapify aerodrome features!
      if (f.includes('21.9465')) {
        return Response.json({
          features: [
            { properties: { name: 'Aeroportul Internațional Oradea', categories: ['airport.international'], datasource: { raw: { iata: 'OMR' } }, lat: 47.0253, lon: 21.9025, country_code: 'ro', distance: 5200 } },
            { properties: { name: 'Aeroportul Internațional Maramureș', categories: ['airport.international'], datasource: { raw: { iata: 'BAY' } }, lat: 47.6584, lon: 23.4700, country_code: 'ro', distance: 138000 } }
          ]
        });
      }
      return Response.json({
        features: [
          { properties: { name: 'Aeroportul Internațional Henri Coandă București', categories: ['airport.international'], datasource: { raw: { iata: 'OTP' } }, lat: 44.5711, lon: 26.0850, country_code: 'ro', distance: 14500 } }
        ]
      });
    }
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v1/geocode/reverse') {
      const lat = Number(u.searchParams.get('lat'));
      return Response.json({
        features: [{
          properties: {
            country_code: 'ro',
            city: lat > 47.3 ? 'Baia Mare' : lat > 46.5 ? 'Oradea' : 'București',
            timezone: { name: 'Europe/Bucharest', offset_STD_seconds: 7200, offset_DST_seconds: 10800 }
          }
        }]
      });
    }
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v1/geocode/search') {
      const text = String(u.searchParams.get('text') || '');
      if (/Baia Mare/i.test(text)) {
        return Response.json({ features: [{ properties: { name: 'Autogara Baia Mare', city: 'Baia Mare', country_code: 'ro', lat: 47.6532, lon: 23.5515 } }] });
      }
      if (/Oradea/i.test(text)) {
        return Response.json({ features: [{ properties: { name: 'Gara Oradea', city: 'Oradea', country_code: 'ro', lat: 47.0694, lon: 21.9336 } }] });
      }
      return Response.json({ features: [{ properties: { name: 'Gara București Nord', city: 'București', country_code: 'ro', lat: 44.4467, lon: 26.0744 } }] });
    }
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v1/routing') {
      const [wpA, wpB] = String(u.searchParams.get('waypoints') || '').split('|').map(p => p.split(',').map(Number));
      const dist = haversineMeters({ latitude: wpA[0], longitude: wpA[1] }, { latitude: wpB[0], longitude: wpB[1] });
      return Response.json({
        features: [{
          properties: {
            distance: Math.round(dist * 1.2),
            distance_units: 'meters',
            time: Math.max(90, Math.round(dist * 1.2 / 1.3)),
            legs: [{ steps: [{ distance: Math.round(dist * 1.2), instruction: { text: 'Mergi pe jos.' } }] }]
          },
          geometry: { type: 'LineString', coordinates: [[wpA[1], wpA[0]], [wpB[1], wpB[0]]] }
        }]
      });
    }
    if (u.hostname === 'overpass.private.coffee' || u.hostname === 'overpass.kumi.systems') {
      const bodyStr = decodeURIComponent(String(init?.body || ''));
      // 1-transfer Oradea: Nufărului (Tram T1) -> Piața Unirii -> Aeroportul Oradea (Bus 28)
      if (bodyStr.includes('47.0442') && bodyStr.includes('47.0356')) {
        return Response.json({
          elements: [
            { id: 101, type: 'node', lat: 47.0446, lon: 21.9458, tags: { name: 'Biserica Emanuel / Nufărului', railway: 'tram_stop' } },
            { id: 102, type: 'node', lat: 47.0547, lon: 21.9287, tags: { name: 'Piața Unirii', railway: 'tram_stop' } },
            { id: 103, type: 'node', lat: 47.0544, lon: 21.9282, tags: { name: 'Piața Unirii Sud', highway: 'bus_stop' } },
            { id: 104, type: 'node', lat: 47.0358, lon: 21.9048, tags: { name: 'Aeroportul Oradea', highway: 'bus_stop' } },
            { id: 1001, type: 'relation', tags: { type: 'route', route: 'tram', ref: '1N', operator: 'OTL' }, members: [{ type: 'node', ref: 101, role: 'stop' }, { type: 'node', ref: 102, role: 'stop' }] },
            { id: 1002, type: 'relation', tags: { type: 'route', route: 'bus', ref: '28', operator: 'OTL' }, members: [{ type: 'node', ref: 103, role: 'stop' }, { type: 'node', ref: 104, role: 'stop' }] }
          ]
        });
      }
      // 1-transfer Bucharest: OTP Terminal (Bus 100) -> Piața Presei -> Calea Crângași 2 (Tram 41)
      if (bodyStr.includes('44.5712') && bodyStr.includes('44.4504')) {
        return Response.json({
          elements: [
            { id: 201, type: 'node', lat: 44.5710, lon: 26.0765, tags: { name: 'Aeroportul Henri Coandă Sosiri', highway: 'bus_stop' } },
            { id: 202, type: 'node', lat: 44.4801, lon: 26.0711, tags: { name: 'Piața Presei', highway: 'bus_stop' } },
            { id: 203, type: 'node', lat: 44.4796, lon: 26.0704, tags: { name: 'Piața Presei Tramvai 41', railway: 'tram_stop' } },
            { id: 204, type: 'node', lat: 44.4507, lon: 26.0468, tags: { name: 'Piața Crângași', railway: 'tram_stop' } },
            { id: 2001, type: 'relation', tags: { type: 'route', route: 'bus', ref: '100', operator: 'STB' }, members: [{ type: 'node', ref: 201, role: 'stop' }, { type: 'node', ref: 202, role: 'stop' }] },
            { id: 2002, type: 'relation', tags: { type: 'route', route: 'tram', ref: '41', operator: 'STB' }, members: [{ type: 'node', ref: 203, role: 'stop' }, { type: 'node', ref: 204, role: 'stop' }] }
          ]
        });
      }
      // Direct Oradea Nufărului -> Gara Oradea (Tram 3R)
      if (bodyStr.includes('47.0442') && bodyStr.includes('47.0694')) {
        return Response.json({
          elements: [
            { id: 301, type: 'node', lat: 47.0446, lon: 21.9458, tags: { name: 'Nufărului', railway: 'tram_stop' } },
            { id: 302, type: 'node', lat: 47.0692, lon: 21.9338, tags: { name: 'Gara Centrală Oradea', railway: 'tram_stop' } },
            { id: 3001, type: 'relation', tags: { type: 'route', route: 'tram', ref: '3R', operator: 'OTL' }, members: [{ type: 'node', ref: 301, role: 'stop' }, { type: 'node', ref: 302, role: 'stop' }] }
          ]
        });
      }
      // Baia Mare Autogara -> BAY Terminal (Bus 8)
      if (bodyStr.includes('47.6532') && bodyStr.includes('47.6599')) {
        return Response.json({
          elements: [
            { id: 401, type: 'node', lat: 47.6535, lon: 23.5508, tags: { name: 'Autogara Baia Mare', highway: 'bus_stop' } },
            { id: 402, type: 'node', lat: 47.6598, lon: 23.4685, tags: { name: 'Aeroportul Internațional Maramureș', highway: 'bus_stop' } },
            { id: 4001, type: 'relation', tags: { type: 'route', route: 'bus', ref: '8', operator: 'URBIS Baia Mare' }, members: [{ type: 'node', ref: 401, role: 'stop' }, { type: 'node', ref: 402, role: 'stop' }] }
          ]
        });
      }
      // București Nord -> Crângași (Metro M1)
      return Response.json({
        elements: [
          { id: 501, type: 'node', lat: 44.4469, lon: 26.0742, tags: { name: 'Gara de Nord', railway: 'subway_entrance' } },
          { id: 502, type: 'node', lat: 44.4508, lon: 26.0469, tags: { name: 'Crângași', railway: 'subway_entrance' } },
          { id: 5001, type: 'relation', tags: { type: 'route', route: 'subway', ref: 'M1', operator: 'Metrorex' }, members: [{ type: 'node', ref: 501, role: 'stop' }, { type: 'node', ref: 502, role: 'stop' }] }
        ]
      });
    }
    return Response.json({ results: [], features: [] });
  };

  const liveRes = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'Transport mixt de la Strada Nufărului 1, Oradea la Calea Crângași 2, București',
      language: 'ro',
      module: 'maps',
      mixed_journey: true,
      journey_origin: {
        label: 'Strada Nufărului 1, Oradea, România',
        city: 'Oradea',
        country_code: 'RO',
        latitude: 47.0442,
        longitude: 21.9465
      },
      transit_destination: {
        label: 'Calea Crângași 2, Sector 6, București, România',
        city: 'București',
        country_code: 'RO',
        latitude: 44.4504,
        longitude: 26.0462
      },
      transit_departure_at: '2026-11-30T05:00:00+02:00'
    })
  }), {
    AI: { run: async () => ({ response: '' }) },
    BILO_API_KEY: 'test-bilo',
    GEOAPIFY_API_KEY: 'test-geo',
    SERPAPI_API_KEY: 'test-serp',
    SERPAPI_FLIGHTS_PILOT_ENABLED: 'true',
    SERPAPI_FLIGHTS_TERMS_REVIEWED: 'true',
    RO_URBAN_VPC: { fetch: async () => Response.json({ status: 'no_verified_itinerary', journeys: [] }) },
    RO_URBAN_API_TOKEN: 'secret-service-token-12345678901234567890'
  });
  const livePayload = await liveRes.json();

  assert.ok(totalSubrequests <= 45, `Expected <= 45 Worker subrequests (under Cloudflare 50-subrequest limit), got ${totalSubrequests}`);
  assert.ok(biloSearchCalls <= 3, `Whole-day Bilo search must be deduplicated across multi-timestamp probes, got ${biloSearchCalls} calls`);
  assert.ok(Array.isArray(livePayload.flight_candidates) && livePayload.flight_candidates.length >= 2, 'Expected OMR->OTP and BAY->OTP flight candidates');

  const omrFlight = livePayload.flight_candidates.find(c => c.legs?.[0]?.from === 'OMR');
  assert.ok(omrFlight, 'OMR -> OTP flight must be present');
  assert.equal(omrFlight.itinerary?.completeDoorToDoor, true, `OMR->OTP must be completeDoorToDoor, got status=${omrFlight.itinerary?.status} access=${omrFlight.itinerary?.accessStatus} egress=${omrFlight.itinerary?.egressStatus}`);
  assert.ok(omrFlight.itinerary.accessJourney.legs.some(l => (l.lineNames || []).includes('1N')), 'OMR access must include Tram 1N');
  assert.ok(omrFlight.itinerary.accessJourney.legs.some(l => (l.lineNames || []).includes('28')), 'OMR access must include OTL Bus 28');
  assert.ok(omrFlight.itinerary.egressJourney.legs.some(l => (l.lineNames || []).includes('100')), 'OTP egress must include STB Bus 100');
  assert.ok(omrFlight.itinerary.egressJourney.legs.some(l => (l.lineNames || []).includes('41')), 'OTP egress must include Tram 41');

  // Verify frontend index.js airport radius check (3800 m) accepts runway-centroid airportFrom/airportTo
  const accessEndDist = haversineMeters(omrFlight.itinerary.accessJourney.legs.at(-1).arrivalPoint, omrFlight.itinerary.airportFrom);
  const egressStartDist = haversineMeters(omrFlight.itinerary.egressJourney.legs[0].departurePoint, omrFlight.itinerary.airportTo);
  assert.ok(accessEndDist <= 3800, `Access arrival within 3800 m of runway centroid (${Math.round(accessEndDist)} m)`);
  assert.ok(egressStartDist <= 3800, `Egress departure within 3800 m of runway centroid (${Math.round(egressStartDist)} m)`);

  const bayFlight = livePayload.flight_candidates.find(c => c.legs?.[0]?.from === 'BAY');
  assert.ok(bayFlight, 'BAY -> OTP flight must be present');
  assert.equal(bayFlight.itinerary?.completeDoorToDoor, true, `BAY->OTP must also be completeDoorToDoor via cached Bilo + Bus 8 + OTP 100/41, got status=${bayFlight.itinerary?.status} access=${bayFlight.itinerary?.accessStatus} egress=${bayFlight.itinerary?.egressStatus}`);
}

globalThis.fetch = origFetch;
console.log('PASS Romanian real-device screenshot regressions (Piața Unirii 1 Oradea, Strada Morii Sânmartin isolation, Cluj CTP final leg, Oradea->Bucharest rail/coach + OMR/OTP airport ground connections)');
