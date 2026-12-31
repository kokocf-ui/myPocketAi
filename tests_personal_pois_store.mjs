import assert from 'node:assert/strict';
import vm from 'node:vm';
import {PERSONAL_POI_STORE_SCRIPT} from './personal_pois_store.mjs';

const storage=new Map();
const localStorage={
 getItem(key){return storage.has(key)?storage.get(key):null;},
 setItem(key,value){storage.set(key,String(value));},
 removeItem(key){storage.delete(key);}
};
const context=vm.createContext({
 localStorage,
 crypto:{randomUUID:()=>`test-poi-${storage.size+1}`},
 Date,Math
});
vm.runInContext(PERSONAL_POI_STORE_SCRIPT+'\nglobalThis.poiStoreTestApi={loadPersonalPois,savePersonalPoi,deletePersonalPoi,searchPersonalPois};',context);
const api=context.poiStoreTestApi;

assert.deepEqual(Array.from(api.loadPersonalPois()),[]);
assert.equal(api.savePersonalPoi({name:'',latitude:51.5,longitude:-0.1}).ok,false,'Names are required');
assert.equal(api.savePersonalPoi({name:'Invalid',latitude:91,longitude:0}).ok,false,'Coordinates are range checked');

const saved=api.savePersonalPoi({
 name:'  Café Central  ',latitude:51.5154,longitude:-0.1419,
 address:'Oxford Street, London',postcode:'W1D 1BS',accuracy:7.4,source:'gps'
});
assert.equal(saved.ok,true);
assert.equal(saved.poi.name,'Café Central');
assert.equal(saved.poi.accuracy,7.4);
assert.equal(saved.poi.source,'gps');
assert.equal(storage.has('mypocketai.personal_pois.v1'),true,'POIs are persisted locally on this device');

const result=Array.from(api.searchPersonalPois('cafe oxford'));
assert.equal(result.length,1,'Search matches normalized name and address without diacritics');
assert.equal(result[0].id,saved.poi.id);
assert.equal(Array.from(api.searchPersonalPois('W1D 1BS')).length,1,'Postcodes are searchable when the provider supplied one');

const custom=api.savePersonalPoi({name:'Park entrance',latitude:51.516,longitude:-0.142,source:'user'});
assert.equal(custom.ok,true);
assert.equal(Array.from(api.loadPersonalPois()).length,2);
assert.equal(api.deletePersonalPoi(custom.poi.id),true);
assert.equal(Array.from(api.loadPersonalPois()).length,1);
assert.equal(api.deletePersonalPoi('missing'),true,'Unknown ids can be removed without disturbing stored places');

storage.set('mypocketai.personal_pois.v1','not-json');
assert.deepEqual(Array.from(api.loadPersonalPois()),[],'Corrupt local data is ignored safely');

console.log('PASS device-local personal POI validation, persistence, search, and deletion');
