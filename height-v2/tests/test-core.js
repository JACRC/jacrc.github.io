const assert=require('node:assert/strict');
const fs=require('node:fs');
const C=require('../app/core.js');
const catalog=JSON.parse(fs.readFileSync(__dirname+'/../../setup/biblioteca/catalogo.json'));
const map=JSON.parse(fs.readFileSync(__dirname+'/../app/ride-fields.json'));
const cal=C.calibrate(2664,2792,2928);
assert(Math.abs(cal.R-51.92353)<.0001);
for(const [raw,h] of [[2664,10],[2792,20],[2928,30],[2601,4.98828],[2727,14.96839],[2859,25.03366]])assert(Math.abs(C.height(raw,cal)-h)<.0001);
assert(C.measurement(2601,cal).valid);
assert(C.measurement(2928,cal).valid);
for(const r of [2574,3030,0,4095])assert(!C.measurement(r,cal).valid);
for(const r of [2576,2589,2600,2929,2942,2957,2972]){const result=C.measurement(r,cal);assert(result.valid);assert(result.estimated)}
assert.equal(C.measurement(2601,cal).estimated,false);assert.equal(C.measurement(2928,cal).estimated,false);
assert.throws(()=>C.calibrate(2664,2664,2928));
assert.throws(()=>C.calibrate(2664,2792,2793));
const rev=C.calibrate(4095-2664,4095-2792,4095-2928);
assert(Math.abs(C.height(4095-2727,rev)-14.96839)<.0001);
assert(C.measurement(4095-2601,rev).valid);
const wrap=C.calibrate((2664+1400)%4096,(2792+1400)%4096,(2928+1400)%4096);
assert(Math.abs(C.height((2859+1400)%4096,wrap)-25.03366)<.0001);
assert.deepEqual(C.parsePacket('R,2792,20,120,2048'),{ok:true,raw:2792,status:32,agc:120,magnitude:2048});
for(const p of ['R,4096,20,0,0','R,100,30,0,0','E,I2C','H,20,2792,C','WAIT','R,2601,20,256,1'])assert(!C.parsePacket(p).ok);
let now=10000,samples=Array.from({length:6},(_,i)=>({raw:i%2?2664:2665,time:now-1000+i*200}));
assert([2664,2665].includes(C.stableRaw(samples,now)));assert.equal(C.stableRaw(samples,now+2000),null);
samples[0].raw=2670;assert.equal(C.stableRaw(samples,now),null);
assert.equal(C.stableRaw([0,4095,0,1,0].map((r,i)=>({raw:r,time:now-800+i*200})),now),0);
assert.equal(Object.keys(map).length,7);
let presets=0;
for(const [id,m] of Object.entries(map)){
 const e=catalog[id];assert.equal(m.sha256,e.sha256);
 const c={brand:e.brand,model:e.model,year:e.year};
 for(const p of e.presets){const f=C.references(c,{kind:'factory',id:p.id},catalog,map);assert(f.front!==null&&f.rear!==null,id+' '+p.label);presets++;console.log(id,p.label,f.front,f.rear)}
 const s={templateHash:e.sha256,values:{[m.front]:'15,5',[m.rear]:'16.5'}};
 assert.deepEqual(C.references(c,{kind:'saved',record:s},catalog,map),{front:15.5,rear:16.5,why:''});
 assert.equal(C.references(c,{kind:'saved',record:{...s,templateHash:'bad'}},catalog,map).front,null);
}
assert.equal(presets,19);
console.log('OK: geometría calibrada, rango, giro inverso/cruce 4096, diagnóstico BLE, estabilidad, 7 mapas, 19 referencias de fábrica, guardados y huellas incompatibles.');
