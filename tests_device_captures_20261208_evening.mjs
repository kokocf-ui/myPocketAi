// tests_device_captures_20261208_evening.mjs
// End-to-end regression suite for the 6 live mobile bug-report screenshots
// (Screenshot_20261208_212827 - Screenshot_20261208_212958):
// 1. "Tabel cu mașini BMW de vânzare în UK, fabricate între anii 2012-2015":
//    - casual Romanian range phrasing ("fabricate între anii 2012-2015") matches
//      advertised/model/registration years (while explicit "fabricație" / "an de
//      fabricație" / "year of manufacture" stays strict);
//    - PistonTraders supports make-only UK searches ("BMW" without requiring
//      "seria N") and returns individual dealer listings;
//    - Brave receives targeted English classifieds queries instead of raw Romanian;
//    - vehicleDetailLinks and extractVehicleCards handle real UK classified URLs
//      (/car-details/20261208..., query-string tracking params, sibling prices).
// 2. "Tabel cu apartamente de închiriat în zona Thurrock":
//    - propertyVarietyQueries expands discovery across studio, 1, 2, 3+ bedrooms
//      when the user does not restrict bedroom count;
//    - attachRetrievedTableSourceLinks rewrites plain-text portal names
//      ("Rightmove", "Renthom") in Markdown tables into real clickable
//      [Portal](https://...) links matched from retrieved sources;
//    - assistantListingData + appendAssistantListingCards render every row as a
//      card with a real clickable <a href="https://..."> link.
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {asksManufacturingYear,matchingVehicleListings,extractVehicleListings,vehicleDetailLinks} from './vehicle_listing_evidence.mjs';
import {pistonTradersQuery} from './pistontraders_vehicle_source.mjs';
import {propertyVarietyQueries,propertyDetailDiscoveryQuery,classifyPropertyUrl,extractPropertyDetailLinksFromHtml,extractPropertyDetailLinksFromSources,attachRetrievedTableSourceLinks} from './property_listing_evidence.mjs';
import worker from './backend.js';

globalThis.crypto??=webcrypto;

// ── 1. Vehicle year-range phrasing vs strict manufacture noun ──
{
  const reportedVehicleQuery='Tabel cu mașini BMW de vânzare în UK, fabricate între anii 2012-2015';
  assert.equal(asksManufacturingYear(reportedVehicleQuery),false,'casual range phrasing "fabricate între anii 2012-2015" is a general year-range filter');
  assert.equal(asksManufacturingYear('Cars manufactured between 2012 and 2015 for sale in UK'),false,'English participial range phrasing is a general year-range filter');
  // Strict manufacture requests remain strict:
  assert.equal(asksManufacturingYear('Caută BMW seria 5, fabricație 2012-2017, de vânzare în UK'),true,'explicit noun "fabricație" stays strict');
  assert.equal(asksManufacturingYear('BMW cu an de fabricație 2014 de vânzare în UK'),true,'explicit "an de fabricație" stays strict');
  assert.equal(asksManufacturingYear('BMW year of manufacture 2014 for sale in UK'),true,'explicit "year of manufacture" stays strict');
  assert.equal(asksManufacturingYear('BMW fabricate în 2014 de vânzare în UK'),true,'single-year "fabricate în 2014" stays strict');

  // PistonTraders make-only UK query:
  const ptUrl=pistonTradersQuery(reportedVehicleQuery);
  assert.ok(ptUrl,'PistonTraders accepts make-only BMW UK range request');
  const parsedPt=new URL(ptUrl);
  assert.equal(parsedPt.searchParams.get('make'),'BMW');
  assert.equal(parsedPt.searchParams.get('model'),null,'make-only query omits series model parameter');
  assert.equal(parsedPt.searchParams.get('year_min'),'2012');
  assert.equal(parsedPt.searchParams.get('year_max'),'2015');

  // Matching listings with advertised/registration years for the exact screenshot query:
  const rows=matchingVehicleListings(reportedVehicleQuery,[{
    vehicleListings:[
      {url:'https://dealer.example/car-details/202612081111',title:'2013 BMW 3 Series 320d M Sport',brand:'BMW',model:'320d',year:null,modelYear:null,advertisedYear:2013,registrationYear:null,price:6495,currency:'GBP',mileage:'84,000 miles',fuel:'Diesel',transmission:'Automatic',country:'GB'},
      {url:'https://dealer.example/car-details/202612082222',title:'2015 BMW 1 Series 118i SE',brand:'BMW',model:'118i',year:null,modelYear:2015,advertisedYear:2015,registrationYear:null,price:5990,currency:'GBP',mileage:'71,000 miles',fuel:'Petrol',transmission:'Manual',country:'GB'},
      {url:'https://dealer.example/car-details/202612083333',title:'2018 BMW 5 Series 520d',brand:'BMW',model:'520d',year:null,modelYear:2018,advertisedYear:2018,registrationYear:null,price:14500,currency:'GBP',mileage:'52,000 miles',fuel:'Diesel',transmission:'Automatic',country:'GB'}
    ]
  }]);
  assert.equal(rows.length,2,'2013 and 2015 BMW rows match; 2018 is excluded');
  assert.deepEqual(rows.map(r=>r.price),[5990,6495],'sorted ascending by price');
}

// ── 2. UK classified card & detail-link extraction (/car-details/ + query params) ──
{
  const hubUrl='https://classifieds.example/cars/bmw/2015';
  const hubHtml=`<html><body>
    <div class="card"><a href="/car-details/20261208987654?advertising-location=at_cars">2015 BMW 1 Series 1.6 116d ED EfficientDynamics</a><div class="price">£5,495</div><p>79,000 miles · Diesel · Manual</p></div>
    <div class="card"><a href="/vehicle-details/bmw-3-series-320d-m-sport-99887766?from=search">2012 BMW 3 Series 2.0 320d M Sport</a><div class="price">£6,250</div><p>92,000 miles · Diesel · Automatic</p></div>
  </body></html>`;
  const cards=extractVehicleListings(hubHtml,hubUrl);
  assert.equal(cards.length,2,'both /car-details/ and long-slug /vehicle-details/ cards extract cleanly');
  assert.equal(cards[0].url,'https://classifieds.example/car-details/20261208987654');
  assert.equal(cards[0].price,5495);
  assert.equal(cards[1].url,'https://classifieds.example/vehicle-details/bmw-3-series-320d-m-sport-99887766');
  assert.equal(cards[1].price,6250);
  const detailLinks=vehicleDetailLinks(hubHtml,hubUrl,'Tabel cu mașini BMW de vânzare în UK, fabricate între anii 2012-2015');
  assert.equal(detailLinks.length,2,'detail links strip query params and retain both adverts');
}

// ── 3. Full Worker E2E for the exact BMW 2012-2015 UK screenshot query ──
{
  const reportedVehicleQuery='Tabel cu mașini BMW de vânzare în UK, fabricate între anii 2012-2015';
  const braveQueries=[];
  const oldFetch=globalThis.fetch;
  globalThis.fetch=async(input)=>{
    const url=typeof input==='string'?input:input.url;
    if(url.startsWith('https://www.pistontraders.co.uk/api/v1/vehicles/')){
      return Response.json({ok:true,results:{cars:[
        {year:2013,make:'BMW',model:'3 SERIES 320D',price:5895,mileage:88000,fuel_type:'diesel',transmission:'manual',dealer:'ukcars.example',loc:'Birmingham',url:'https://www.pistontraders.co.uk/cars/detail/55511/bmw-320d',sold:false},
        {year:2015,make:'BMW',model:'1 SERIES 116D',price:6450,mileage:74000,fuel_type:'diesel',transmission:'manual',dealer:'ukcars.example',loc:'Manchester',url:'https://www.pistontraders.co.uk/cars/detail/55522/bmw-116d',sold:false}
      ]}});
    }
    if(url.startsWith('https://api.search.brave.com/res/v1/web/search')){
      const u=new URL(url);
      braveQueries.push({q:u.searchParams.get('q'),lang:u.searchParams.get('search_lang'),country:u.searchParams.get('country')});
      return Response.json({web:{results:[
        {title:'2014 BMW 5 Series 520d SE for sale',url:'https://ukdealer.example/car-details/88776655',description:'£7,200 · 91,000 miles'}
      ]}});
    }
    if(url==='https://ukdealer.example/robots.txt')return new Response('User-agent: *\nAllow: /');
    if(url==='https://ukdealer.example/car-details/88776655'){
      return new Response('<html><head><title>2014 BMW 5 Series 520d SE</title></head><body><h1>2014 BMW 5 Series 520d SE</h1><div>£7,200</div><p>91,000 miles · Diesel · Automatic</p></body></html>',{headers:{'content-type':'text/html'}});
    }
    throw Error('Unexpected fetch: '+url);
  };
  try{
    const res=await worker.fetch(new Request('https://example.test/api/chat',{
      method:'POST',headers:{'content-type':'application/json'},
      body:JSON.stringify({module:'assistant',language:'ro',message:reportedVehicleQuery})
    }),{BRAVE_API_KEY:'fixture',AI:{run:async()=>{throw Error('deterministic vehicle route must not call LLM')}}});
    const body=await res.json();
    assert.equal(res.status,200);
    assert.equal(body.vehicle_listing_count,3,'returns all 3 verified UK BMW 2012-2015 listings instead of 0');
    assert.equal(braveQueries.length,1);
    assert.doesNotMatch(braveQueries[0].q,/Tabel cu mașini/i,'Brave receives targeted English classifieds query, not raw Romanian UI prompt');
    assert.match(braveQueries[0].q,/bmw.*used car for sale/i);
    assert.equal(braveQueries[0].lang,'en');
    assert.equal(braveQueries[0].country,'GB');
    assert.match(body.reply,/£5,895/);
    assert.match(body.reply,/£6,450/);
    assert.match(body.reply,/£7,200/);
    assert.match(body.reply,/\[pistontraders\.co\.uk\]\(https:\/\/www\.pistontraders\.co\.uk\/cars\/detail\/55511\/bmw-320d\)/);
    assert.match(body.reply,/\[ukdealer\.example\]\(https:\/\/ukdealer\.example\/car-details\/88776655\)/);
  }finally{
    globalThis.fetch=oldFetch;
  }
}
console.log('PASS vehicle screenshot fix: UK BMW 2012-2015 returns verified rows with clickable links');

// ── 4. Property variety discovery + deterministic clickable source links + SPA card rendering ──
{
  const reportedPropertyQuery='Tabel cu apartamente de închiriat în zona Thurrock';
  const variety=propertyVarietyQueries(reportedPropertyQuery);
  assert.equal(variety.length,2,'unconstrained apartment search adds multi-bedroom/studio discovery queries');
  assert.ok(variety.some(q=>/2 bedroom 3 bedroom/i.test(q)&&/thurrock/i.test(q)),'explicitly queries 2 & 3 bedroom flats in Thurrock');
  assert.ok(variety.some(q=>/studio 1 bedroom 2 bedroom/i.test(q)&&/thurrock/i.test(q)),'explicitly queries studio/1/2 bedroom flats in Thurrock');
  assert.deepEqual(propertyVarietyQueries('Tabel cu apartamente cu 2 camere de închiriat în zona Thurrock'),[],'explicit bedroom filter skips multi-size expansion');

  // Exact reproduction of screenshot Screenshot_20261208_212937 / 212951 where LLM wrote plain "Rightmove" and "Renthom":
  const llmUnlinkedTable=[
    'Apartamente de închiriat găsite în zona Thurrock, ordonate crescător după preț:',
    '',
    '| **Proprietate** | **Zonă** | **Suprafață** | **Camere** | **Preț** | **Sursă** |',
    '| --- | --- | --- | --- | --- | --- |',
    '| Studio flat | Chafford Hundred | 34 m² | Studio | £925 pcm (neverificat) | Rightmove |',
    '| 1 bedroom flat | Grays | 39 m² | 1 cameră | £1,100 pcm (neverificat) | Rightmove |',
    '| 2 bedroom apartment | Grays | 64 m² | 2 camere | £1,395 pcm (neverificat) | Renthom |',
    '| 3 bedroom flat | Purfleet-on-Thames | 82 m² | 3 camere | £1,650 pcm (neverificat) | Zoopla |'
  ].join('\n');
  const retrievedSources=[
    {title:'Studio flat to rent in Chafford Hundred, Thurrock £925 pcm',url:'https://www.rightmove.co.uk/properties/154000111',snippets:['Studio flat Chafford Hundred £925 pcm']},
    {title:'1 bedroom flat to rent in High Street, Grays £1,100 pcm',url:'https://www.rightmove.co.uk/properties/154000222',snippets:['1 bedroom flat Grays £1,100 pcm 420 sq ft']},
    {title:'2 bedroom apartment for rent in Grays, Thurrock £1,395 pcm',url:'https://renthom.com/uk/thurrock/grays-2-bedroom-apartment-778899',snippets:['2 bedroom apartment Grays £1,395 pcm']},
    {title:'3 bed flat to rent in Purfleet-on-Thames, Thurrock £1,650 pcm',url:'https://www.zoopla.co.uk/to-rent/details/68000333/',snippets:['3 bed flat Purfleet-on-Thames £1,650 pcm']}
  ];
  const repaired=attachRetrievedTableSourceLinks(llmUnlinkedTable,retrievedSources);
  assert.match(repaired,/\[Rightmove\]\(https:\/\/www\.rightmove\.co\.uk\/properties\/154000111\)/,'studio row matched to its Rightmove property URL');
  assert.match(repaired,/\[Rightmove\]\(https:\/\/www\.rightmove\.co\.uk\/properties\/154000222\)/,'1-bed Grays row matched to its distinct Rightmove property URL');
  assert.match(repaired,/\[Renthom\]\(https:\/\/renthom\.com\/uk\/thurrock\/grays-2-bedroom-apartment-778899\)/,'2-bed Renthom row matched to its Renthom URL');
  assert.match(repaired,/\[Zoopla\]\(https:\/\/www\.zoopla\.co\.uk\/to-rent\/details\/68000333\/\)/,'3-bed Zoopla row matched to its Zoopla URL');

  // Verify Worker E2E research fallback repairs links and runs multi-bedroom Tavily queries:
  const tavilySeen=[],braveSeen=[];
  const oldFetch=globalThis.fetch;
  globalThis.fetch=async(input,opts={})=>{
    const url=typeof input==='string'?input:input.url;
    if(url.startsWith('https://api.search.brave.com/res/v1/web/search')){
      const u=new URL(url);
      braveSeen.push({q:u.searchParams.get('q'),lang:u.searchParams.get('search_lang')});
      return Response.json({web:{results:retrievedSources.slice(0,2).map(s=>({title:s.title,url:s.url,description:s.snippets[0]}))}});
    }
    if(url==='https://api.tavily.com/search'){
      const q=JSON.parse(opts.body).query;
      tavilySeen.push(q);
      return Response.json({results:retrievedSources.slice(2).map(s=>({title:s.title,url:s.url,content:s.snippets[0]}))});
    }
    throw Error('Unexpected fetch in property E2E: '+url);
  };
  try{
    const res=await worker.fetch(new Request('https://example.test/api/chat',{
      method:'POST',headers:{'content-type':'application/json'},
      body:JSON.stringify({module:'assistant',language:'ro',message:reportedPropertyQuery})
    }),{
      BRAVE_API_KEY:'fixture',
      TAVILY_API_KEY:'fixture',
      AI:{run:async()=>({response:llmUnlinkedTable})}
    });
    const body=await res.json();
    assert.equal(res.status,200);
    assert.equal(braveSeen[0].q,'flats apartments to rent thurrock','Brave searches English property query');
    assert.equal(braveSeen[0].lang,'en','Brave uses English search_lang for UK/English-market query');
    assert.ok(tavilySeen.some(q=>/2 bedroom 3 bedroom/i.test(q)),'Tavily executes multi-bedroom variety query');
    assert.equal(body.sources.length,4,'all retrieved sources returned in response payload');
    assert.match(body.reply,/\[Rightmove\]\(https:\/\/www\.rightmove\.co\.uk\/properties\/154000111\)/,'Worker post-processor attaches real clickable Markdown links');

    // Verify SPA assistantListingData parses the repaired bold-header table into 4 clickable cards:
    const indexSource=readFileSync(new URL('./index.js',import.meta.url),'utf8');
    const start=indexSource.indexOf('function resolveListingPortalSourceUrl(');
    const end=indexSource.indexOf('function answerExceedsFourLines',start);
    assert.ok(start>0&&end>start,'SPA listing functions found');
    const fnCode=indexSource.slice(start,end).replace(/\\\\/g,'\\');
    const {parse}=new Function('dialogText','state',fnCode+'\nreturn {parse:assistantListingData};')((ro)=>ro,{lastResponseSources:body.sources});
    const parsedCards=parse(body.reply);
    assert.ok(parsedCards,'bold-header property table qualifies for assistantListingData cards');
    assert.equal(parsedCards.items.length,4,'all 4 varied apartment sizes (Studio, 1-bed, 2-bed, 3-bed) become cards');
    assert.ok(parsedCards.items.every(item=>item.url.startsWith('https://')),'every card carries a verified clickable HTTPS link');
    assert.deepEqual(parsedCards.items.map(i=>i.url),[
      'https://www.rightmove.co.uk/properties/154000111',
      'https://www.rightmove.co.uk/properties/154000222',
      'https://renthom.com/uk/thurrock/grays-2-bedroom-apartment-778899',
      'https://www.zoopla.co.uk/to-rent/details/68000333/'
    ]);

    // Also verify client-side fallback when an older unlinked table is parsed with state.lastResponseSources:
    const clientFallbackCards=parse(llmUnlinkedTable);
    assert.ok(clientFallbackCards,'client fallback resolves plain portal names from state.lastResponseSources');
    assert.equal(clientFallbackCards.items.length,4);
    assert.ok(clientFallbackCards.items.every(item=>item.url.startsWith('https://')));

    // ── 5. Follow-up device report (v222 / UI 1.0.196): replace agency/category hub URLs with individual advert URLs ──
    assert.equal(classifyPropertyUrl('https://www.rightmove.co.uk/property-to-rent/Thurrock.html'),'hub');
    assert.equal(classifyPropertyUrl('https://www.zoopla.co.uk/to-rent/property/thurrock/'),'hub');
    assert.equal(classifyPropertyUrl('https://www.openrent.co.uk/properties-to-rent/thurrock'),'hub');
    assert.equal(classifyPropertyUrl('https://www.localagency.co.uk/lettings/'),'hub');
    assert.equal(classifyPropertyUrl('https://www.localagency.co.uk/'),'hub');
    assert.equal(classifyPropertyUrl('https://www.rightmove.co.uk/properties/154000111'),'detail');
    assert.equal(classifyPropertyUrl('https://www.zoopla.co.uk/to-rent/details/68000333/'),'detail');
    assert.equal(classifyPropertyUrl('https://www.onthemarket.com/details/15234567/'),'detail');
    assert.equal(classifyPropertyUrl('https://www.openrent.co.uk/property-to-rent/grays/2-bed-flat-high-street/2145678'),'detail');
    assert.ok(/Floorplan/i.test(propertyDetailDiscoveryQuery(reportedPropertyQuery)),'detail discovery query targets individual property detail pages');

    // When LLM wrote agency/category hub links in the table AND search results contain both hub + individual detail URLs,
    // both backend attachRetrievedTableSourceLinks AND client assistantListingData upgrade every row to its individual advert URL:
    const llmHubLinkedTable=[
      'Apartamente de închiriat în zona Thurrock:',
      '',
      '| **Proprietate** | **Zonă** | **Suprafață** | **Camere** | **Preț** | **Sursă** |',
      '| --- | --- | --- | --- | --- | --- |',
      '| Studio flat | Chafford Hundred | 34 m² | Studio | £925 pcm | [Rightmove](https://www.rightmove.co.uk/property-to-rent/Thurrock.html) |',
      '| 1 bedroom flat | Grays | 39 m² | 1 cameră | £1,100 pcm | [Rightmove](https://www.rightmove.co.uk/property-to-rent/Grays.html) |',
      '| 2 bedroom flat | Grays | 64 m² | 2 camere | £1,395 pcm | [OpenRent](https://www.openrent.co.uk/properties-to-rent/thurrock) |',
      '| 3 bedroom flat | Purfleet-on-Thames | 82 m² | 3 camere | £1,650 pcm | [Zoopla](https://www.zoopla.co.uk/to-rent/property/thurrock/) |'
    ].join('\n');
    const mixedHubAndDetailSources=[
      {title:'Flats and apartments to rent in Thurrock',url:'https://www.rightmove.co.uk/property-to-rent/Thurrock.html',snippets:['Properties to rent in Thurrock from £925 pcm']},
      {title:'Properties to rent in Thurrock | OpenRent',url:'https://www.openrent.co.uk/properties-to-rent/thurrock',snippets:['Flats to rent in Thurrock']},
      {title:'Flats to rent in Thurrock - Zoopla',url:'https://www.zoopla.co.uk/to-rent/property/thurrock/',snippets:['3 bed flat Purfleet £1,650 pcm']},
      {title:'Studio flat to rent in Chafford Hundred, Thurrock £925 pcm',url:'https://www.rightmove.co.uk/properties/154000111',snippets:['Studio flat Chafford Hundred £925 pcm']},
      {title:'1 bedroom flat to rent in High Street, Grays £1,100 pcm',url:'https://www.rightmove.co.uk/properties/154000222',snippets:['1 bedroom flat Grays £1,100 pcm']},
      {title:'2 Bed Flat, High Street, Grays RM17 - £1,395 pcm',url:'https://www.openrent.co.uk/property-to-rent/grays/2-bed-flat-high-street/2145678',snippets:['2 bedroom flat Grays £1,395 pcm']},
      {title:'3 bed flat to rent in Purfleet-on-Thames, Thurrock £1,650 pcm',url:'https://www.zoopla.co.uk/to-rent/details/68000333/',snippets:['3 bed flat Purfleet-on-Thames £1,650 pcm']}
    ];
    const upgradedMarkdown=attachRetrievedTableSourceLinks(llmHubLinkedTable,mixedHubAndDetailSources);
    assert.doesNotMatch(upgradedMarkdown,/Thurrock\.html|Grays\.html|\/properties-to-rent\/thurrock|\/to-rent\/property\/thurrock/,'all hub/category URLs replaced by individual property advert URLs');
    assert.match(upgradedMarkdown,/https:\/\/www\.rightmove\.co\.uk\/properties\/154000111/);
    assert.match(upgradedMarkdown,/https:\/\/www\.rightmove\.co\.uk\/properties\/154000222/);
    assert.match(upgradedMarkdown,/https:\/\/www\.openrent\.co\.uk\/property-to-rent\/grays\/2-bed-flat-high-street\/2145678/);
    assert.match(upgradedMarkdown,/https:\/\/www\.zoopla\.co\.uk\/to-rent\/details\/68000333\//);

    // Client-side SPA upgrade even if an un-upgraded hub-linked table reaches assistantListingData:
    const {parse:parseWithMixed}=new Function('dialogText','state',fnCode+'\nreturn {parse:assistantListingData};')((ro)=>ro,{lastResponseSources:mixedHubAndDetailSources.map(s=>({title:s.title,url:s.url,evidence_excerpt:s.snippets[0]}))});
    const clientUpgradedCards=parseWithMixed(llmHubLinkedTable);
    assert.deepEqual(clientUpgradedCards.items.map(i=>i.url),[
      'https://www.rightmove.co.uk/properties/154000111',
      'https://www.rightmove.co.uk/properties/154000222',
      'https://www.openrent.co.uk/property-to-rent/grays/2-bed-flat-high-street/2145678',
      'https://www.zoopla.co.uk/to-rent/details/68000333/'
    ],'client card parser upgrades hub links to individual property detail URLs');

    // Verify HTML category-to-detail extraction on an authorized agency category page:
    const agencyHubHtml=`<html><body>
      <nav><a href="/about-us">About</a><a href="/lettings">Lettings</a><a href="/valuation">Valuation</a></nav>
      <div class="card"><a href="/property/1-bedroom-flat-high-street-grays-880011">1 Bedroom Flat, High Street, Grays</a><span>£1,125 pcm · 42 m²</span></div>
      <div class="card"><a href="/property/2-bedroom-apartment-chafford-hundred-880022">2 Bedroom Apartment, Chafford Hundred</a><span>£1,450 pcm · 66 m²</span></div>
      <div class="card"><a href="/property/let-agreed-flat-880033">1 Bed Flat</a><span>Let Agreed £995 pcm</span></div>
    </body></html>`;
    const extractedDetails=extractPropertyDetailLinksFromHtml(agencyHubHtml,'https://agency.example/lettings/thurrock');
    assert.deepEqual(extractedDetails.map(d=>d.url),[
      'https://agency.example/property/1-bedroom-flat-high-street-grays-880011',
      'https://agency.example/property/2-bedroom-apartment-chafford-hundred-880022'
    ],'extracts individual property links from agency HTML while skipping nav hubs and Let Agreed items');

    // Verify snippet-embedded detail URL extraction when Tavily/Exa return markdown links inside a hub result's content:
    const snippetSources=[{
      url:'https://www.rightmove.co.uk/property-to-rent/Thurrock.html',
      title:'Flats to rent in Thurrock',
      providers:['Tavily'],
      snippets:[
        'Featured: [2 bedroom apartment, Grays £1,350 pcm](https://www.rightmove.co.uk/properties/154999111#/?channel=RES_LET) and /properties/154999222 1 bed flat Chafford Hundred £1,050 pcm'
      ]
    }];
    const fromSnippets=extractPropertyDetailLinksFromSources(snippetSources);
    assert.deepEqual(fromSnippets.map(d=>d.url),[
      'https://www.rightmove.co.uk/properties/154999111',
      'https://www.rightmove.co.uk/properties/154999222'
    ],'extracts clean individual advert URLs directly from search provider markdown/relative snippets');
  }finally{
    globalThis.fetch=oldFetch;
  }
}
console.log('PASS property screenshot fix: multi-bedroom Thurrock discovery + clickable source links on every card');
