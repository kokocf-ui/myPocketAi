import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';
import worker from './backend.js';
import { rankJourneySuggestions } from './journey_suggestion_rank.mjs';
import { createMixedLocalPlanner } from './mixed_local_planner.mjs';
import { rankMixedFlightCandidates, discoverMixedFlightCandidates } from './mixed_serpapi_discovery.mjs';
import { searchMixedIndicativeOptions } from './mixed_indicative_search.mjs';
import { connectCandidateFlightToGround } from './mixed_flight_ground_connections.mjs';
import { resolveRomanianIntercityStop, enrichRomanianDoorToDoorJourneys } from './ro_door_to_door.mjs';
import { ONE_FIELD_JOURNEY_SCRIPT } from './one_field_journey_ui.mjs';
import { TWO_FIELD_JOURNEY_SCRIPT } from './two_field_journey_ui.mjs';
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
      transit_departure_at: roDep(7,0)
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
      departureAt: roDep(3,4),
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
    { departureAt: roDep(7,30) }
  );
  assert.ok(accessRes.journeys.length >= 1, 'Oradea -> OMR airport access must resolve a verified ground journey');
  assert.ok(accessRes.journeys[0].walkToFirstStop, 'Airport access journey must carry walkToFirstStop');
  assert.ok(accessRes.journeys[0].arrivalPoint, 'Airport access journey must carry arrivalPoint');

  const egressRes = await planner(
    envWithRoUrban,
    { iata: 'OTP', label: 'Aeroportul Internațional Henri Coandă', city: 'Otopeni', country_code: 'RO', latitude: 44.5711, longitude: 26.085 },
    { label: 'Crângași, Bucharest, Romania', city: 'București', country_code: 'RO', latitude: 44.4519, longitude: 26.0478 },
    4,
    { departureAt: roDep(11,10) }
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
      transit_departure_at: roDep(3,4)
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
      transit_departure_at: roDep(5,0)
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

// ---------------------------------------------------------------------------
// 9. Fix A regression (Strada Nufărului 1, Oradea real-device screenshot):
//     the mistagged Sântion/Comuna Borș building (47.081, 21.844, bogus
//     "410100 Oradea" postcode) must never answer a Nufărul query; the exact
//     bare number 1 recovers through verified same-city apartment sub-numbers
//     (1A/1B) anchored by the verified urban street feature, with the bogus
//     fallback postcode stripped; 99 keeps returning no candidates.
// ---------------------------------------------------------------------------
{
  const nufarulStreet = {
    name: 'Strada Nufărului', street: 'Strada Nufărului', city: 'Oradea',
    municipality: 'Municipiul Oradea', country: 'Romania', country_code: 'ro',
    result_type: 'street', lat: 47.0301, lon: 21.9601,
    formatted: 'Strada Nufărului, Oradea, Romania'
  };
  const santionMistagged = {
    street: 'Strada Nufărului', housenumber: '1', city: 'Oradea',
    municipality: 'Comuna Borș', postcode: '410100', country: 'Romania',
    country_code: 'ro', result_type: 'building', lat: 47.081, lon: 21.844,
    formatted: 'Strada Nufărului 1, 410100 Oradea, Romania'
  };
  const block1A = {
    street: 'Strada Nufărului', housenumber: '1A', city: 'Oradea',
    municipality: 'Municipiul Oradea', postcode: '410100', country: 'Romania',
    country_code: 'ro', result_type: 'building', lat: 47.03005, lon: 21.96030,
    formatted: 'Strada Nufărului 1A, 410100 Oradea, Romania'
  };
  const block1B = {
    street: 'Strada Nufărului', housenumber: '1B', city: 'Oradea',
    municipality: 'Municipiul Oradea', postcode: '410100', country: 'Romania',
    country_code: 'ro', result_type: 'building', lat: 47.03035, lon: 21.96055,
    formatted: 'Strada Nufărului 1B, 410100 Oradea, Romania'
  };
  globalThis.fetch = async (input) => {
    const u = new URL(String(input?.url || input));
    if (u.hostname !== 'api.geoapify.com') return Response.json({ results: [], features: [] });
    const text = String(u.searchParams.get('text') || '');
    if (u.searchParams.get('type') === 'city') {
      return Response.json({ results: [{ name: 'Oradea', city: 'Oradea', country_code: 'ro', lat: 47.0465, lon: 21.9189, result_type: 'city' }] });
    }
    if (/Nuf[aă]rului/i.test(text)) {
      return Response.json({ results: [santionMistagged, nufarulStreet, block1A, block1B] });
    }
    return Response.json({ results: [], features: [] });
  };

  const res = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      journey_suggest: { query: 'Strada Nufărului 1, Oradea', national_public_transport: false },
      language: 'ro'
    })
  }), { GEOAPIFY_API_KEY: 'test-geo' });
  const data = await res.json();
  assert.ok(Array.isArray(data.candidates), 'Strada Nufărului 1, Oradea must return a candidate list');
  assert.ok(data.candidates.length >= 1, 'Apartment sub-numbers 1A/1B must be recovered for exact house 1');
  for (const cand of data.candidates) {
    const santionDist = haversineMeters(cand, { latitude: 47.081, longitude: 21.844 });
    assert.ok(santionDist > 1000, `Sântion (Comuna Borș) must never answer a Nufărul query, got ${Math.round(santionDist)} m candidate`);
    assert.equal(cand.city, 'Oradea', 'Recovered candidate must stay in Oradea');
    assert.doesNotMatch(String(cand.label || ''), /410100/, 'Bogus fallback postcode 410100 must be stripped from labels');
    assert.ok(/[1-9][A-D]|1\s+bl/i.test(String(cand.house_number || '') + String(cand.label || '')), 'Recovered candidates are verified apartment blocks 1A/1B');
    const anchorDist = haversineMeters(cand, { latitude: 47.0301, longitude: 21.9601 });
    assert.ok(anchorDist <= 300, `Apartment blocks must sit on the verified street (<=300 m), got ${Math.round(anchorDist)} m`);
  }
  assert.ok(data.candidates.some(c => String(c.house_number) === '1A'), 'Exact 1A sub-number must be present');

  const res99 = await worker.fetch(new Request('https://test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      journey_suggest: { query: 'Strada Nufărului 99, Oradea', national_public_transport: false },
      language: 'ro'
    })
  }), { GEOAPIFY_API_KEY: 'test-geo' });
  const data99 = await res99.json();
  assert.deepEqual(data99.candidates, [], 'Strada Nufărului 99, Oradea must keep returning no candidates (no invented substitute)');
}
globalThis.fetch = origFetch;

// ---------------------------------------------------------------------------
// 10. Fix B regression: Bilo rail locality "Bucharest" (English exonym) and
//     CFR platform suffix "Gr.A" must resolve "București Nord Gr.A" in ONE
//     primary geocode subrequest (no alt/Exa/places cascade).
// ---------------------------------------------------------------------------
{
  const calls = [];
  const mockFetch = async (input, init) => {
    const u = new URL(String(input?.url || input));
    const text = String(u.searchParams.get('text') || '');
    if (u.pathname === '/v1/geocode/search') {
      calls.push({ text, type: u.searchParams.get('type') || '' });
      if (u.searchParams.get('type') === 'city') {
        return Response.json({ results: [{ name: 'București', city: 'București', country_code: 'ro', lat: 44.4268, lon: 26.1025, result_type: 'city' }] });
      }
      if (/Bucure[sşș]ti\s+Nord/i.test(text)) {
        return Response.json({ results: [{
          name: 'Gara București Nord', street: 'Bulevardul Dinicu Golescu', housenumber: '2-4',
          city: 'București', country_code: 'ro', lat: 44.4288, lon: 26.0290, result_type: 'building',
          formatted: 'Gara București Nord, București, Romania'
        }] });
      }
      return Response.json({ results: [], features: [] });
    }
    return Response.json({});
  };
  const resolved = await resolveRomanianIntercityStop({ GEOAPIFY_API_KEY: 'test' }, {
    rawName: 'București Nord Gr.A', locality: 'Bucharest', mode: 'train',
    fetchImpl: mockFetch
  });
  assert.ok(resolved, 'București Nord Gr.A must resolve through the exonym fold');
  assert.equal(resolved.verified, true);
  assert.equal(Math.round(resolved.latitude * 10000) / 10000, 44.4288, 'Resolved to Gara București Nord coordinates');
  assert.ok(!calls.some(c => /Gr\.?\s*A/i.test(c.text)), 'CFR platform suffix Gr.A must be stripped before geocoding');
  const stopCalls = calls.filter(c => c.type !== 'city');
  assert.equal(stopCalls.length, 1, `Primary geocode must resolve in 1 subrequest, got ${stopCalls.length}`);
}

// ---------------------------------------------------------------------------
// 11. Fix B regression: with RO_OSM_URBAN_FALLBACK=true the OSM urban planner
//     sends a descriptive User-Agent to overpass.private.coffee, queries way
//     platforms with around:900 + `out center`, accepts terminal walks snapped
//     up to 350 m, and builds real access bus legs (Oradea Bus 28) instead of
//     a 6.5 km rural walk. The walkFallback contract (no fallback env) is
//     still walk+coach+walk (covered in tests_ro_door_to_door.mjs).
// ---------------------------------------------------------------------------
{
  const depIso = roDepUtc(7,5);
  const arrIso = roDepUtc(10,30);
  const originPoint = { latitude: 47.0301, longitude: 21.9601, label: 'Strada Nufărului 1, Oradea', country_code: 'RO' };
  const destinationPoint = { latitude: 46.7699, longitude: 23.5876, label: 'Piața Unirii 2, Cluj-Napoca', country_code: 'RO' };
  const rawBilo = [{
    startDateTime: depIso,
    arrivalDateTime: arrIso,
    durationMinutes: 205,
    time_zone: 'Europe/Bucharest',
    scheduled: true,
    real_time: false,
    source: 'Bilo: operator schedule',
    legs: [{
      mode: 'bus',
      from: 'Oradea · Autogara Intrans',
      to: 'Cluj-Napoca · Autogara Fany',
      departureTime: depIso,
      arrivalTime: arrIso,
      operator: 'Petdor',
      lineNames: []
    }]
  }];
  const overpassCalls = [];
  const mockFetch = async (input, init) => {
    const u = new URL(String(input?.url || input));
    if (u.hostname.endsWith('overpass.private.coffee') || u.hostname.endsWith('overpass.kumi.systems')) {
      overpassCalls.push({ body: decodeURIComponent(String(init?.body || '').replace(/^data=/, '')), ua: String(init?.headers?.['User-Agent'] || '') });
      const stop1 = { type: 'node', id: 101, lat: 47.0335, lon: 21.9590, tags: { name: 'Nufărul', public_transport: 'stop_position', highway: 'bus_stop' } };
      const stop2 = { type: 'node', id: 102, lat: 47.0520, lon: 21.9555, tags: { name: 'Autogara Intrans', public_transport: 'station' } };
      const wayPlatform = { type: 'way', id: 9001, center: { lat: 47.0308, lon: 21.9599 }, tags: { name: 'Platformă Nufărul', public_transport: 'platform' } };
      const relation = { type: 'relation', id: 70028, members: [
        { type: 'node', ref: 101, role: 'stop' }, { type: 'node', ref: 102, role: 'stop' }
      ], tags: { type: 'route', route: 'bus', ref: '28', operator: 'OTL Oradea' } };
      return Response.json({ elements: [stop1, stop2, wayPlatform, relation] });
    }
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v1/routing') {
      const [a, b] = String(u.searchParams.get('waypoints') || '').split('|').map(p => p.split(',').map(Number));
      const meters = haversineMeters({ latitude: a[0], longitude: a[1] }, { latitude: b[0], longitude: b[1] });
      return Response.json({ features: [{
        geometry: { type: 'LineString', coordinates: [[a[1], a[0]], [b[1], b[0]]] },
        properties: { distance: Math.max(15, meters), time: Math.max(40, meters / 1.3), legs: [{ steps: [] }] }
      }] });
    }
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v1/geocode/search') {
      const text = String(u.searchParams.get('text') || '');
      if (u.searchParams.get('type') === 'city') {
        if (/Cluj/i.test(text)) return Response.json({ results: [{ name: 'Cluj-Napoca', city: 'Cluj-Napoca', country_code: 'ro', lat: 46.7712, lon: 23.6236, result_type: 'city' }] });
        return Response.json({ results: [{ name: 'Oradea', city: 'Oradea', country_code: 'ro', lat: 47.0465, lon: 21.9189, result_type: 'city' }] });
      }
      if (/Intrans/i.test(text)) {
        return Response.json({ results: [{ name: 'Autogara Intrans', street: 'Strada Slt. Gheorghe Ionescu', housenumber: '2', city: 'Oradea', country_code: 'ro', lat: 47.0518, lon: 21.9562, result_type: 'building', formatted: 'Autogara Intrans, Strada Slt. Gheorghe Ionescu 2, Oradea, Romania' }] });
      }
      if (/Fany/i.test(text)) {
        return Response.json({ results: [{ name: 'Autogara Fany', street: 'Strada Constantin Brâncuși', housenumber: '148', city: 'Cluj-Napoca', country_code: 'ro', lat: 46.7842, lon: 23.5875, result_type: 'building', formatted: 'Autogara Fany, Strada Constantin Brâncuși 148, Cluj-Napoca, Romania' }] });
      }
      return Response.json({ results: [], features: [] });
    }
    if (u.hostname === 'api.geoapify.com' && u.pathname === '/v2/places') {
      return Response.json({ features: [] });
    }
    return Response.json({});
  };
  const enriched = await enrichRomanianDoorToDoorJourneys(
    { GEOAPIFY_API_KEY: 'test', RO_OSM_URBAN_FALLBACK: 'true' },
    rawBilo,
    { originPoint, destinationPoint, originCity: 'Oradea', destinationCity: 'Cluj-Napoca',
      localPlanner: async () => ({ status: 'not_configured', journeys: [] }), lang: 'ro', fetchImpl: mockFetch }
  );
  assert.equal(enriched.length, 1);
  assert.equal(enriched[0].door_to_door_mapped, true);
  assert.ok(overpassCalls.length >= 1, 'OSM urban planner must query Overpass when RO_OSM_URBAN_FALLBACK=true');
  for (const call of overpassCalls) {
    assert.match(call.ua, /myPocketAI/, 'Overpass requests must carry a descriptive User-Agent');
    assert.ok(call.body.includes('way(around:900'), 'Query must include way platform scan with 900 m radius');
    assert.ok(call.body.includes('out center;'), 'Query must fetch way platform centers');
    assert.ok(!call.body.includes('around:1150'), 'Legacy 1150 m radius must be replaced by 900 m');
  }
  const busLeg = enriched[0].legs.find(l => l.mode === 'bus' && (l.lineNames || []).includes('28'));
  assert.ok(busLeg, `Expected OSM Oradea Bus 28 access leg, got modes: ${enriched[0].legs.map(l => l.mode).join(',')}`);
  assert.equal(busLeg.operator.includes('OTL Oradea'), true, 'Bus leg keeps the OSM operator attribution');
  assert.equal(enriched[0].legs[0].mode, 'walking', 'Access walk precedes the bus leg');
  assert.ok((enriched[0].legs[0].distanceMeters || 0) < 450, 'Access walk is the short verified walk to the bus stop, not a 6.5 km rural hike');
}

// ---------------------------------------------------------------------------
// 12. Fix C regressions:
//     a) domestic RO -> RO flight discovery must never probe a foreign
//        borderAirport (ROU/Bulgaria burned 9 SerpApi queries = 18 subrequests);
//     b) unreachable early services (05:25 CLJ departure for a 05:00 request)
//        rank behind reachable ones (06:45 OMR departure);
//     c) domestic Romanian flights board at T-55 (not T-90), so the 06:45
//        OMR -> OTP service has a real 05:00..05:50 access window.
// ---------------------------------------------------------------------------
{
  const searchRequests = [];
  const domesticOrigin = { latitude: 44.5010, longitude: 26.0850, country_code: 'RO', label: 'Str. Martori 10, București' };
  const domesticDestination = { latitude: 46.7860, longitude: 23.6840, country_code: 'RO', label: 'Str. Memorandumului 5, Cluj-Napoca' };
  const roAirports = async (_env, place) => ({
    status: 'candidates_only',
    airports: place === domesticOrigin
      ? [{ iata: 'OMR', country_code: 'RO', distanceMeters: 6000 }]
      : [{ iata: 'CLJ', country_code: 'RO', distanceMeters: 8000 }, { iata: 'ROU', country_code: 'BG', distanceMeters: 120000 }]
  });
  const earlyFlight = { legs: [{ from: 'OMR', to: 'CLJ', startLocal: '2026-11-30 05:25', endLocal: '2026-11-30 06:25', airline: 'Early service', flightNumber: 'E100' }], totalFlightDurationMinutes: 60 };
  const reachableFlight = { legs: [{ from: 'OMR', to: 'CLJ', startLocal: '2026-11-30 06:45', endLocal: '2026-11-30 07:45', airline: 'Morning service', flightNumber: 'M200' }], totalFlightDurationMinutes: 60 };
  const discovery = await discoverMixedFlightCandidates(
    { SERPAPI_FLIGHTS_PILOT_ENABLED: 'true', SERPAPI_FLIGHTS_TERMS_REVIEWED: 'true' },
    { origin: domesticOrigin, destination: domesticDestination,
      departureAt: '2026-11-30T03:00:00.000Z', now: Date.parse('2026-11-28T20:00:00Z'),
      discover: roAirports,
      search: async (_env, req) => { searchRequests.push(req); return { status: 'candidate_results_only', candidates: [earlyFlight, reachableFlight] }; },
      maxProviderQueries: 4 }
  );
  assert.equal(discovery.borderAirport, null, 'Domestic RO -> RO must never nominate a foreign borderAirport');
  assert.ok(!searchRequests.some(q => q.arrivalAirports.length === 1 && q.arrivalAirports[0] === 'ROU'),
    'No single-arrival probe against the foreign airport');
  assert.equal(discovery.candidates[0]?.legs?.[0]?.startLocal, '2026-11-30 06:45',
    'Reachable 06:45 service must rank ahead of the unreachable 05:25 service');

  const ranked = rankMixedFlightCandidates([earlyFlight, reachableFlight], {
    requestedDepartureLocal: '2026-11-30 05:00', checkInMinutes: 55 });
  assert.deepEqual(ranked.map(f => f.legs[0].startLocal), ['2026-11-30 06:45', '2026-11-30 05:25'],
    'Unreachable early departure ranks last');

  // Route diversity: more than 3 variants of one corridor spill to the tail.
  const corridor = n => ({ legs: [{ from: 'OMR', to: 'CLJ', startLocal: `2026-11-30 ${String(7 + n).padStart(2, '0')}:00`, endLocal: `2026-11-30 ${String(8 + n).padStart(2, '0')}:00`, airline: 'Corridor', flightNumber: `C${n}` }], totalFlightDurationMinutes: 60 });
  const other = { legs: [{ from: 'BBU', to: 'CLJ', startLocal: '2026-11-30 07:30', endLocal: '2026-11-30 08:30', airline: 'Other', flightNumber: 'O1' }], totalFlightDurationMinutes: 60 };
  const diverse = rankMixedFlightCandidates([corridor(1), corridor(2), corridor(3), corridor(4), other], { max: 10 });
  assert.equal(diverse.filter(f => f.legs[0].from === 'OMR').length <= 4, true, 'Corridor capped at maxPerRoute before alternatives appear');
  assert.equal(diverse.some(f => f.legs[0].from === 'BBU'), true, 'Route-diverse alternative stays visible');

  const flightOmrOtp = { legs: [{ from: 'OMR', to: 'OTP', startLocal: '2026-11-30 06:45', endLocal: '2026-11-30 07:45', airline: 'RO Air', flightNumber: 'RO 101' }], fareObserved: { amount: 40, currency: 'GBP' } };
  const roTripOrigin = { latitude: 44.5010, longitude: 26.0850, country_code: 'RO', label: 'Str. Martori 10, București' };
  const roTripDestination = { latitude: 44.4350, longitude: 26.0500, country_code: 'RO', label: 'Str. Berzei 12, București' };
  const zoneBucharest = async () => ({ name: 'Europe/Bucharest', offsetSeconds: 7200 });
  const accessJourney = {
    provider: 'OTPB',
    startDateTime: '2026-11-30T03:10:00.000Z',
    arrivalDateTime: '2026-11-30T03:45:00.000Z',
    durationMinutes: 35,
    legs: [{ mode: 'bus', from: 'Str. Martori 10', to: 'Aeroport Băneasa (OMR)',
      departurePoint: { lat: 44.5010, lon: 26.0850 },
      arrivalPoint: { lat: 44.5010, lon: 26.0850 },
      departureTime: '2026-11-30T03:10:00.000Z', arrivalTime: '2026-11-30T03:45:00.000Z', lineNames: ['65'] }]
  };
  const egressJourney = {
    provider: 'OTPB',
    startDateTime: '2026-11-30T06:35:00.000Z',
    arrivalDateTime: '2026-11-30T07:10:00.000Z',
    durationMinutes: 35,
    legs: [{ mode: 'tram', from: 'Aeroport Henri Coandă', to: 'Str. Berzei 12',
      departurePoint: { lat: 44.5710, lon: 26.0850 },
      arrivalPoint: { lat: 44.4350, lon: 26.0500 },
      departureTime: '2026-11-30T06:35:00.000Z', arrivalTime: '2026-11-30T07:10:00.000Z', lineNames: ['41'] }]
  };
  const airportRo = async (_env, place) => ({
    status: 'candidates_only',
    airports: place === roTripOrigin
      ? [{ iata: 'OMR', name: 'Băneasa', latitude: 44.5010, longitude: 26.0850, country_code: 'RO' }]
      : [{ iata: 'OTP', name: 'Henri Coandă', latitude: 44.5710, longitude: 26.0850, country_code: 'RO' }]
  });
  const domesticConnect = await connectCandidateFlightToGround({}, {
    origin: roTripOrigin, destination: roTripDestination, flight: flightOmrOtp,
    requestedAt: '2026-11-30T03:00:00.000Z'
  }, {
    now: Date.parse('2026-11-28T20:00:00Z'),
    discover: airportRo, resolveZone: zoneBucharest,
    planAccess: async () => ({ status: 'success', journeys: [accessJourney] }),
    planEgress: async () => ({ status: 'success', journeys: [egressJourney] })
  });
  assert.equal(domesticConnect.boardingBufferMinutes, 55, 'Domestic RO flights use the 55-minute check-in buffer');
  assert.equal(domesticConnect.boardingDeadline, '2026-11-30T03:50:00.000Z', '06:45 OMR departure boards at 05:50 local, reachable from a 05:00 door time');
  assert.equal(domesticConnect.completeDoorToDoor, true, 'The 05:00..05:50 window admits the 03:45Z access arrival');
  const tightConnect = await connectCandidateFlightToGround({}, {
    origin: roTripOrigin, destination: roTripDestination, flight: flightOmrOtp,
    requestedAt: '2026-11-30T03:00:00.000Z'
  }, {
    now: Date.parse('2026-11-28T20:00:00Z'),
    discover: airportRo, resolveZone: zoneBucharest,
    planAccess: async () => ({ status: 'success', journeys: [{
      ...accessJourney, arrivalDateTime: '2026-11-30T03:55:00.000Z',
      legs: [{ ...accessJourney.legs[0], arrivalTime: '2026-11-30T03:55:00.000Z' }] }] }),
    planEgress: async () => ({ status: 'success', journeys: [egressJourney] })
  });
  assert.equal(tightConnect.completeDoorToDoor, false, 'Access arriving after T-55 never completes the itinerary');
  assert.equal(tightConnect.accessStatus, 'informational_connection_outside_deadline',
    'The T-55 criterion is informational, not a rejection');
  assert.equal(tightConnect.accessJourney.legs.length, 1, 'The real connection stays visible');
}

// ---------------------------------------------------------------------------
// 13. Fix D regressions (index.js):
//     completeDoorToDoor flight itineraries are promoted into the unified top
//     options (fareComplete:false, precomputed zero-network detail opener) and
//     the remaining air candidate cards carry times, duration, carrier/flight
//     number, and route deduplication.
// ---------------------------------------------------------------------------
{
  const indexSrc = fs.readFileSync(new URL('./index.js', import.meta.url), 'utf8');
  assert.ok(indexSrc.includes('const promotedAir=promoteCompleteMixedAirOptions(flights);'),
    'renderMixedUnifiedResults must promote complete air itineraries');
  assert.ok(indexSrc.includes('...promotedAir]'), 'Promoted itineraries join the unified top options list');
  assert.ok(indexSrc.includes('fareComplete:false,'), 'Promoted itineraries keep fareComplete:false');
  assert.ok(indexSrc.includes('if(journey.mixedAirGroundCandidate){appendMixedAirGroundDetails(body,journey);return;}'),
    'Selecting a promoted card opens the precomputed details branch');
  assert.ok(indexSrc.includes('resolveMixedFlightGroundOptions(state.lastTransitChoice,journey.mixedAirGroundCandidate,details);'),
    'Promoted detail opener reuses the precomputed resolver without network calls');
  assert.ok(indexSrc.includes('const sig=String(legs[0].from||\'\')+\'>\'+String(legs.at(-1).to||\'\')+\'|\'+String(legs[0].startLocal||\'\')+\'|\'+String(legs[0].flightNumber||legs[0].airline||\'\');'),
    'Air candidate cards deduplicate by displayed route signature (first departure + first flight)');
  assert.ok(indexSrc.includes('const flightsRanked=[...flights].sort((a,b)=>fareOf(a)-fareOf(b));'),
    'Duplicate displayed itineraries keep the cheapest fare');
  assert.ok(indexSrc.includes('const durationMin=Number(flight?.totalFlightDurationMinutes);'),
    'Air candidate cards show total flight duration');
  assert.ok(indexSrc.includes('const carrier=String(legs[0].airline||\'\').trim();'),
    'Air candidate cards show the carrier');
  assert.ok(indexSrc.includes("dialogText(' · cu escală',' · connecting')"),
    'Connecting itineraries are labeled, never shown as direct');
  // The locked rendering contracts survive: ground operator + air candidate
  // sections are still appended for incomplete evidence.
  assert.ok(indexSrc.includes('if(providers.length)appendMixedGroundOperatorCards(host,providers,choice);'));
  assert.ok(indexSrc.includes('if(flights.length)appendMixedAirCandidateCards(host,flights,choice);'));
}

// ---------------------------------------------------------------------------
// 14. Destination street fallback in the one-field journey UI: a destination
//     whose exact house number is unmapped (0 verified / 0 completion matches)
//     offers the verified street instead of dead-ending.
// ---------------------------------------------------------------------------
{
  const makeEl = tag => {
    const cls = new Set();
    const el = {
      tag, children: [], style: {}, listeners: new Map(), textContent: '', value: '',
      className: '', id: '', hidden: false, disabled: false,
      classList: { add(...c) { c.forEach(x => cls.add(x)); }, remove(...c) { c.forEach(x => cls.delete(x)); }, contains: x => cls.has(x) },
      append(...nodes) { for (const n of nodes) this.children.push(n); },
      replaceChildren(...nodes) { this.children = nodes; },
      setAttribute(k, v) { this[k] = v; }, getAttribute(k) { return this[k]; },
      removeAttribute() {}, remove() {}, addEventListener(ev, fn) {
        if (!this.listeners.has(ev)) this.listeners.set(ev, []);
        this.listeners.get(ev).push(fn);
      }, removeEventListener() {},
      dispatch(ev, extra = {}) {
        for (const fn of (this.listeners.get(ev) || [])) fn({ target: this, preventDefault() {}, stopImmediatePropagation() {}, ...extra });
      }, click() { if (typeof this.onclick === 'function') this.onclick({ preventDefault() {} }); this.dispatch('click'); },
      focus() {}, blur() {}, contains: () => true, isConnected: true
    };
    return el;
  };
  const host = makeEl('div'); host.id = 'moduleLayerBody';
  const chatInput = makeEl('input');
  let pendingTimer = null;
  const doc = {
    createElement: makeEl,
    createTextNode: text => ({ textContent: String(text ?? ''), children: [] }),
    getElementById: id => (id === 'moduleLayerBody' ? host : null),
    querySelector: () => null, contains: () => true, body: { contains: () => true }
  };
  const uiMocks = new Map([
    ['Nufărului 1, Oradea', {
      candidates: [{ label: 'Strada Nufărului 1A, Oradea, România', latitude: 47.03005, longitude: 21.96030, city: 'Oradea', country_code: 'RO', street: 'Strada Nufărului', house_number: '1A', kind: 'building' }],
      completions: []
    }],
    ['Crângași 2, București', { candidates: [], completions: [] }],
    ['Strada Crângași, București', {
      candidates: [{ label: 'Strada Crângași, Sector 6, București, România', latitude: 44.4519, longitude: 26.0478, city: 'București', country_code: 'RO', street: 'Strada Crângași', kind: 'street' }],
      completions: []
    }]
  ]);
  const ctx = vm.createContext({
    state: { language: 'ro', activeModule: 'maps', busy: false, navigationReturnContext: null },
    CLIENT_CONFIG: { apiUrl: 'https://example.test/api/chat' },
    TRAVEL_MODE_TEXT: { ro: ['Cum călătorești?', 'Pe jos', 'Transport public', 'Cu mașina'], en: ['How do you travel?', 'Walking', 'Public transport', 'Driving'] },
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
  const [, uiInput, , , statusEl, resultsEl] = host.children[0].children;
  uiInput.value = 'De la Nufărului 1, Oradea la Crângași 2, București';
  uiInput.dispatch('input');
  await pendingTimer();
  for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r));
  assert.ok(resultsEl.children.length >= 1, 'Unmapped destination house number must still offer the verified street');
  assert.match(resultsEl.children[0].textContent, /Strada Crângași/);
  assert.match(statusEl.textContent, /confirmă strada de destinație/i);
}

// ---------------------------------------------------------------------------
// 15. Two-field journey editor (De la: / Către:):
//     - both fields are interactive from the first keystroke, with verified
//       suggestions and explicit user selection per field;
//     - an empty "De la" field means the journey departs from the phone GPS;
//     - selected origin/destination feed the same mixed-journey stage as before.
// ---------------------------------------------------------------------------
{
  const makeEl = tag => {
    const cls = new Set();
    const el = {
      tag, children: [], style: {}, listeners: new Map(), textContent: '', value: '',
      className: '', id: '', hidden: false, disabled: false, readOnly: false,
      classList: { add(...c) { c.forEach(x => cls.add(x)); }, remove(...c) { c.forEach(x => cls.delete(x)); }, contains: x => cls.has(x) },
      append(...nodes) { for (const n of nodes) this.children.push(n); },
      replaceChildren(...nodes) { this.children = nodes; },
      setAttribute(k, v) { this[k] = v; }, getAttribute(k) { return this[k]; },
      removeAttribute() {}, remove() {}, addEventListener(ev, fn) {
        if (!this.listeners.has(ev)) this.listeners.set(ev, []);
        this.listeners.get(ev).push(fn);
      }, removeEventListener() {},
      querySelector(sel) {
        const wanted = String(sel).replace(/^\./, '');
        const stack = [...this.children];
        while (stack.length) {
          const n = stack.shift();
          if (String(n.className || '').includes(wanted)) return n;
          stack.unshift(...n.children);
        }
        return null;
      },
      dispatch(ev, extra = {}) {
        for (const fn of (this.listeners.get(ev) || [])) fn({ target: this, preventDefault() {}, stopImmediatePropagation() {}, ...extra });
      },
      click() { if (typeof this.onclick === 'function') this.onclick({ preventDefault() {} }); this.dispatch('click'); },
      focus() {}, blur() {}, contains: () => true, isConnected: true
    };
    return el;
  };
  const host = makeEl('div'); host.id = 'moduleLayerBody';
  const chatInput = makeEl('input');
  const uiMocks = new Map([
    ['Nufărului 1, Oradea', {
      candidates: [{ label: 'Strada Nufărului 1, Oradea, România', latitude: 47.03588, longitude: 21.94552, city: 'Oradea', country_code: 'RO', street: 'Strada Nufărului', house_number: '1', kind: 'building' }],
      completions: []
    }],
    ['Crângași 2, București', {
      candidates: [{ label: 'Strada Crângași 2, Sector 6, București, România', latitude: 44.4519, longitude: 26.0478, city: 'București', country_code: 'RO', street: 'Strada Crângași', house_number: '2', kind: 'building' }],
      completions: []
    }]
  ]);
  const suggestedQueries = [];
  const timers = [];
  const doc = {
    createElement: makeEl,
    createTextNode: text => ({ textContent: String(text ?? ''), children: [] }),
    getElementById: id => (id === 'moduleLayerBody' ? host : null),
    querySelector: () => null, contains: () => true, body: { contains: () => true }
  };
  const moduleSearchCalls = [];
  let gpsCalls = 0;
  let gpsMode = 'ok';
  const journeyState = { language: 'ro', activeModule: 'maps', busy: false, navigationReturnContext: null, deviceCountry: 'RO' };
  const ctx = vm.createContext({
    state: journeyState,
    CLIENT_CONFIG: { apiUrl: 'https://example.test/api/chat' },
    TRAVEL_MODE_TEXT: { ro: ['Cum călătorești?', 'Pe jos', 'Transport public', 'Cu mașina'], en: ['How do you travel?', 'Walking', 'Public transport', 'Driving'] },
    $: id => doc.getElementById(id),
    inputEl: chatInput,
    document: doc,
    AbortController,
    fetch: async (_url, opts) => {
      const { journey_suggest } = JSON.parse(opts.body);
      suggestedQueries.push(journey_suggest.query);
      return { ok: true, json: async () => uiMocks.get(journey_suggest.query) || { candidates: [], completions: [] } };
    },
    setTimeout: (fn, ms) => {
      if (ms === 300) { timers.push(fn); return timers.length; }
      return 0; // fetch deadline timers never fire in the harness
    },
    clearTimeout: () => {},
    setModuleLayerMode: () => {},
    dialogText: (ro, en) => ro || en,
    rememberNavigationSource: () => {},
    enterModuleRouteConversation: () => {},
    submitMessage: async () => {},
    runModuleSearch: async opts => { moduleSearchCalls.push(opts); },
    getCurrentCoordinates: async () => {
      gpsCalls++;
      if (gpsMode === 'fail') throw new Error('gps_denied');
      return { latitude: 47.0550, longitude: 21.9370, accuracy: 25 };
    },
    createTransportDepartureStep: undefined,
    parseJourneyExpression,
    assistantJourneyHandoff
  });
  vm.runInContext(ONE_FIELD_JOURNEY_SCRIPT, ctx);
  vm.runInContext(TWO_FIELD_JOURNEY_SCRIPT, ctx);
  const flushTimers = async () => {
    const pending = timers.splice(0);
    for (const fn of pending) if (fn) await fn();
    for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r));
  };
  const deepFind = (el, pred) => {
    const stack = [...el.children];
    while (stack.length) {
      const n = stack.shift();
      if (pred(n)) return n;
      stack.unshift(...n.children);
    }
    return null;
  };
  journeyState.deviceCountry = 'RO';
  ctx.showTwoFieldJourney({ id: 'journey', mixedJourney: true });
  const screen = host.children[0];
  // Compact stack: the two inputs sit directly under each other (no large
  // labels, no full-width clear buttons), the ✕ lives inside each field and
  // the explanatory texts come as one block below both fields.
  const [uiTitle, fromWrap, toWrap, hintsBox] = screen.children;
  assert.match(String(uiTitle.textContent), /Delimitează plecarea/i, 'Two-field editor must be titled with departure/destination wording');
  const countryLine = hintsBox.children[2];
  assert.match(String(countryLine.textContent), /stradă, număr, localitate, județ/i, 'Romanian device country must show the Romanian address format');
  assert.match(String(countryLine.textContent), /opțional/i, 'The Romanian hint must mark the postcode as optional');
  const fromInput = fromWrap.children[0].children[0];
  const fromClear = fromWrap.children[0].children[1];
  const toInput = toWrap.children[0].children[0];
  const toClear = toWrap.children[0].children[1];
  assert.equal(String(fromClear.textContent), '✕', 'The departure clear action is an inline ✕ inside the field');
  assert.equal(String(toClear.textContent), '✕', 'The destination clear action is an inline ✕ inside the field');
  assert.ok(String(fromInput.placeholder).includes('GPS'), 'Empty departure must advertise the GPS fallback');
  assert.ok(String(toInput.placeholder).includes('Nufărului'), 'Without large labels the placeholder carries the example');
  assert.match(String(hintsBox.children[0].textContent), /GPS/, 'The departure hint sits below both fields');
  assert.match(String(hintsBox.children[1].textContent), /prima tastă/, 'The destination hint sits below both fields');
  // Interactive from the first keystroke: a single character explains itself,
  // two or more characters immediately fetch verified suggestions.
  toInput.value = 'N';
  toInput.dispatch('input');
  await flushTimers();
  assert.match(String(toWrap.children[1].textContent || ''), /Începe să scrii/, 'A single character must explain itself before suggestions');
  toInput.value = 'Nufărului 1, Oradea';
  toInput.dispatch('input');
  await flushTimers();
  assert.ok(suggestedQueries.includes('Nufărului 1, Oradea'), 'Destination field must fetch suggestions while typing');
  const toSuggestions = toWrap.children.find(c => String(c.className || '').includes('journey-two-field-to-suggestions'));
  assert.ok(toSuggestions && toSuggestions.children.length >= 1, 'Destination suggestions must render from the first keystroke');
  // Android fires a redundant change event when focus leaves the field while
  // the user taps a suggestion; the rendered buttons must survive it.
  toInput.dispatch('change');
  await flushTimers();
  assert.ok(toSuggestions.children.length >= 1, 'A redundant change event must not destroy the suggestion buttons mid-tap');
  const toButton = toSuggestions.children[0];
  assert.match(String(toButton.textContent), /Strada Nufărului 1, Oradea/);
  toButton.click();
  assert.ok(toInput.readOnly, 'Selecting a destination must confirm the Către field');
  assert.match(String(toWrap.children.find(c => String(c.className || '').includes('journey-selected-destination')).children[0].textContent), /Destinație confirmată/);
  assert.equal(toSuggestions.children.length, 0, 'The option list must disappear once an address is selected');
  toInput.dispatch('input');
  toInput.dispatch('change');
  await flushTimers();
  assert.equal(toSuggestions.children.length, 0, 'Duplicate Android events must not resurrect the option list after selection');
  // Origin field: same interactive behavior, user picks the departure address.
  fromInput.value = 'Crângași 2, București';
  fromInput.dispatch('input');
  await flushTimers();
  const fromSuggestions = fromWrap.children.find(c => String(c.className || '').includes('journey-two-field-from-suggestions'));
  assert.ok(fromSuggestions && fromSuggestions.children.length >= 1, 'Departure suggestions must render while typing');
  fromSuggestions.children[0].click();
  assert.ok(fromInput.readOnly, 'Selecting an origin must confirm the De la field');
  const gpsCallsAfterSelection = gpsCalls;
  // The transport-type selection is its own window: it replaces the editor
  // view and offers Back, it is never appended below the fields.
  const actions = screen;
  assert.ok(deepFind(actions, c => String(c.className || '').includes('journey-mode-back')),
    'Confirmed destination must open the independent travel-mode window');
  const transitCard = deepFind(actions, c => String(c.className || '').includes('journey-two-field-mode-transit'));
  assert.ok(transitCard, 'Mixed-transport mode card must be present');
  transitCard.click();
  for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r));
  const calendar = screen.children.find(c => String(c.className || '').includes('transport-departure-step'));
  assert.ok(calendar, 'Confirmed origin+destination must open the departure calendar');
  assert.equal(gpsCalls, gpsCallsAfterSelection, 'A selected departure must not consult the phone GPS');
  const searchBtn = deepFind(calendar, c => String(c.textContent) === 'Caută trasee');
  assert.ok(searchBtn, 'Departure calendar must offer the search action');
  searchBtn.click();
  for (let i = 0; i < 12; i++) await new Promise(r => setImmediate(r));
  assert.equal(moduleSearchCalls.length, 1, 'Calendar search must run the mixed journey once');
  assert.equal(moduleSearchCalls[0].journeyOrigin.label, 'Strada Crângași 2, Sector 6, București, România');
  assert.equal(moduleSearchCalls[0].transitDestination.label, 'Strada Nufărului 1, Oradea, România');

  // Empty "De la" field: the journey departs from the phone GPS location.
  journeyState.deviceCountry = 'GB';
  ctx.showTwoFieldJourney({ id: 'journey', mixedJourney: true });
  const screen2 = host.children[0];
  const fromWrap2 = screen2.children[1], toWrap2 = screen2.children[2];
  const countryLine2 = screen2.children[3].children[2];
  assert.match(String(countryLine2.textContent), /Marea Britanie|UK format/, 'A UK device country must show the UK address format');
  assert.match(String(countryLine2.textContent), /codul poștal|postcode/i, 'The UK hint must mention postcode search');
  const toInput2 = toWrap2.children[0].children[0];
  toInput2.value = 'Nufărului 1, Oradea';
  toInput2.dispatch('input');
  await flushTimers();
  const toSuggestions2 = toWrap2.children.find(c => String(c.className || '').includes('journey-two-field-to-suggestions'));
  toSuggestions2.children[0].click();
  const actions2 = screen2;
  assert.ok(deepFind(actions2, c => String(c.className || '').includes('journey-two-field-mode-transit')), 'Destination-only confirmation must reveal the mode cards');
  const departureNote = deepFind(actions2, c => String(c.className || '').includes('journey-origin-confirmation'));
  assert.match(String(departureNote.textContent), /Locația telefonului \(GPS\)/, 'Empty departure must advertise the GPS origin');
  const transitCard2 = deepFind(actions2, c => String(c.className || '').includes('journey-two-field-mode-transit'));
  transitCard2.click();
  for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r));
  const calendar2 = screen2.children.find(c => String(c.className || '').includes('transport-departure-step'));
  assert.ok(calendar2, 'GPS departure must open the departure calendar');
  const searchBtn2 = deepFind(calendar2, c => String(c.textContent) === 'Caută trasee');
  assert.ok(searchBtn2, 'GPS departure calendar must offer the search action');
  searchBtn2.click();
  for (let i = 0; i < 12; i++) await new Promise(r => setImmediate(r));
  assert.equal(moduleSearchCalls.length, 2, 'GPS departure search must run the mixed journey');
  assert.equal(gpsCalls, 1, 'Empty departure must resolve the phone GPS exactly once');
  assert.equal(moduleSearchCalls[1].journeyOrigin.label, 'Locația telefonului (GPS)');
  assert.ok(Math.abs(moduleSearchCalls[1].journeyOrigin.latitude - 47.055) < 1e-6);
  assert.equal(moduleSearchCalls[1].transitDestination.label, 'Strada Nufărului 1, Oradea, România');

  // GPS failure: the user is told to fill in the departure field instead of a dead end.
  gpsMode = 'fail';
  ctx.showTwoFieldJourney({ id: 'journey', mixedJourney: true });
  const screen3 = host.children[0];
  const fromWrap3 = screen3.children[1], toWrap3 = screen3.children[2];
  const toInput3 = toWrap3.children[0].children[0];
  toInput3.value = 'Nufărului 1, Oradea';
  toInput3.dispatch('input');
  await flushTimers();
  const toSuggestions3 = toWrap3.children.find(c => String(c.className || '').includes('journey-two-field-to-suggestions'));
  toSuggestions3.children[0].click();
  const actions3 = screen3;
  deepFind(actions3, c => String(c.className || '').includes('journey-two-field-mode-transit')).click();
  for (let i = 0; i < 8; i++) await new Promise(r => setImmediate(r));
  assert.ok(!screen3.children.some(c => String(c.className || '').includes('transport-departure-step')), 'No calendar may open without a resolvable departure');
  assert.match(String(toWrap3.children[1].textContent || ''), /Completează câmpul „De la”/, 'GPS failure must instruct the user to fill the departure field');
}

globalThis.fetch = origFetch;
console.log('PASS Romanian real-device screenshot regressions (Piața Unirii 1 Oradea, Strada Morii Sânmartin isolation, Cluj CTP final leg, Oradea->Bucharest rail/coach + OMR/OTP airport ground connections, Nufărului 1 Sântion isolation + apartment sub-numbers, București Nord Gr.A exonym fold, OSM way-platform urban fallback, domestic RO->RO flight budget/reachability/55-min boarding, complete air itinerary promotion, destination street fallback, two-field De la/Către editor with GPS departure, mid-tap IME change protection, country-aware address format hints)');


// Worker-facing departures must always be future relative to the run clock:
// hardcoded dates aged out on 2026-11-29 ("departure_time_out_of_range").
// Hoisted function declaration; locked sections are untouched.
function roDep(hour,minute){
  const d=new Date(Date.now()+36*3600e3);
  const ymd=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
  return ymd+'T'+String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0')+':00+02:00';
}
function roDepUtc(hour,minute){
  const d=new Date(Date.now()+36*3600e3);
  return d.toISOString().slice(0,10)+'T'+String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0')+':00.000Z';
}
