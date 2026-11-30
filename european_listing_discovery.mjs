// Optional discovery hints, never evidence of a listing or a country filter.
// Only use these when the request explicitly identifies a country and the
// supported market/language is unambiguous. All other requests retain their
// existing original-text discovery path; no UK behaviour changes.
const markets={
 DE:{car:'Gebrauchtwagen kaufen',rent:'Wohnung mieten',sale:'Immobilien kaufen'},
 AT:{car:'Gebrauchtwagen kaufen',rent:'Wohnung mieten',sale:'Immobilien kaufen'},
 FR:{car:'voiture occasion vente',rent:'appartement location',sale:'immobilier vente'},
 ES:{car:'coches segunda mano venta',rent:'piso alquiler',sale:'vivienda venta'},
 IT:{car:'auto usate vendita',rent:'appartamento affitto',sale:'immobili vendita'},
 PT:{car:'carros usados venda',rent:'apartamento arrendamento',sale:'imóveis venda'},
 NL:{car:'tweedehands auto kopen',rent:'woning huren',sale:'woning kopen'}
};
export function europeanListingHint(country,kind,mode=''){
 const m=markets[String(country||'').toUpperCase()];
 if(!m)return '';
 if(kind==='vehicle')return m.car;
 if(kind==='property')return mode==='rent'?m.rent:mode==='sale'?m.sale:'';
 return '';
}
export function europeanListingDiscovery(query,{country='',kind='',mode=''}={}){
 const hint=europeanListingHint(country,kind,mode);
 return hint?(String(query||'').slice(0,450).trim()+' '+hint).trim():'';
}
