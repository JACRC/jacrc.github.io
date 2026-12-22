const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const C=require('../app/core.js'),catalog=JSON.parse(fs.readFileSync(__dirname+'/../../setup/biblioteca/catalogo.json')),mapping=JSON.parse(fs.readFileSync(__dirname+'/../app/ride-fields.json'));
const car={id:'car1',brand:'XRAY',model:'XB4',year:'2025',surface:'Carpet',nickname:'Mi XB4'};
const saved={id:'set1',name:'Circuito',templateHash:mapping['XRAY:XB4:2025'].sha256,values:{'572R':'15.5','577R':'16.5'}};
const storage=new Map([['jacrc:garage:setup-test:v1',JSON.stringify([car])],['jacrc:test:setups:car1',JSON.stringify([saved])]]);
class El {
 constructor(tag='div'){this.tag=tag;this.children=[];this.firstChild={textContent:''};this.textContent='';this.value='';this.dataset={};this.hidden=false;this.disabled=false;this.className='';this.classList={toggle:()=>{}}}
 append(...a){this.children.push(...a);if(this.tag==='select'&&(!this.value||this.children.length===1))this.value=a[0]?.value??''}
 add(a){this.append(a)}
 replaceChildren(...a){this.children=a;if(this.tag==='select')this.value=a[0]?.value??''}
 setAttribute(k,v){this[k]=v}scrollIntoView(){}
}
const html=fs.readFileSync(__dirname+'/../app/index.html','utf8'),ids={};for(const m of html.matchAll(/<([a-z]+)[^>]*\bid="([^"]+)"/g))ids[m[2]]=new El(m[1]);
const pointButtons=[10,20,30].map(p=>Object.assign(new El('button'),{dataset:{point:String(p)}}));
const viewButtons=['garage','setup','cal'].map(v=>Object.assign(new El('button'),{dataset:{view:v}}));
const dataSubs=new Map();
let raw=2792,clock=10000,notification=null;
function dataview(s){const a=new TextEncoder().encode(s);return new DataView(a.buffer)}
const ch={addEventListener:(k,fn)=>{notification=fn},removeEventListener:()=>{},startNotifications:async()=>{},readValue:async()=>dataview('R,'+raw+',20,100,2048')};
const gatt={connected:true,connect:async()=>gatt,getPrimaryService:async()=>({getCharacteristic:async()=>ch}),disconnect:()=>{gatt.connected=false}};
const device={id:'dev1',gatt,addEventListener:()=>{},removeEventListener:()=>{}};
const context={console,HeightCore:{...C,stableRaw:(samples)=>C.stableRaw(samples,clock)},TextDecoder,TextEncoder,Option:class{constructor(t,v){this.textContent=t;this.value=v}},Date:class extends Date{static now(){return clock}},document:{getElementById:id=>ids[id],createElement:t=>new El(t),querySelectorAll:s=>s==='[data-point]'?pointButtons:s==='[data-view]'?viewButtons:[],addEventListener:()=>{}},navigator:{bluetooth:{requestDevice:async()=>device}},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},fetch:async url=>({ok:true,json:async()=>url.includes('catalogo')?catalog:mapping}),setInterval:()=>0,scrollTo:()=>{},addEventListener:()=>{},alert:m=>{throw Error(m)},crypto:{randomUUID:()=> 'new-id'}};
context.window=context;vm.createContext(context);vm.runInContext(fs.readFileSync(__dirname+'/../app/app.js','utf8'),context);
(async()=>{
 await new Promise(r=>setImmediate(r));assert.equal(ids.frontRef.textContent,'13,0');assert.equal(ids.rearRef.textContent,'13,0');assert.equal(ids.frontGoal.value,13);
 await ids.connect.onclick();assert.equal(ids.frontActual.textContent,'20,00');
 ids.frontGoal.value='21';ids.frontGoal.onchange({target:ids.frontGoal});assert.match(ids.frontDiff.textContent,/Subir 1,00/);
 assert.equal(ids.frontLock.disabled,false);assert.equal(ids.rearLock.disabled,true);ids.frontLock.onclick();assert.equal(ids.frontLock.textContent,'Liberar');
 function push(r){clock+=200;notification({target:{value:dataview('R,'+r+',20,100,2048')}})}
 push(2859);assert.equal(ids.frontActual.textContent,'20,00');ids.rearSelect.onclick();assert.equal(ids.rearActual.textContent,'25,03');assert.equal(ids.frontActual.textContent,'20,00');
 push(2929);assert.equal(ids.rearActual.textContent,'30,07');push(2972);assert.equal(ids.rearActual.textContent,'33,03');ids.rearLock.onclick();assert.equal(ids.rearLock.textContent,'Liberar');push(3030);assert.equal(ids.rearActual.textContent,'33,03');assert.equal(ids.frontActual.textContent,'20,00');ids.frontSelect.onclick();assert.equal(ids.frontActual.textContent,'20,00');ids.rearLock.onclick();assert.equal(ids.rearActual.textContent,'Fuera de rango');assert.equal(ids.frontActual.textContent,'20,00');assert.equal(ids.rearLock.disabled,true);ids.frontLock.onclick();push(2664);assert.equal(ids.frontActual.textContent,'10,00');ids.frontLock.onclick();ids.clearReadings.onclick();assert.equal(ids.frontLock.textContent,'Fijar');
 viewButtons[1].onclick();assert.equal(ids.savedList.children.length,1);ids.savedList.children[0].onclick();assert.equal(ids.frontRef.textContent,'15,5');assert.equal(ids.rearRef.textContent,'16,5');
 viewButtons[2].onclick();for(const [i,r] of [2664,2792,2928].entries()){for(let j=0;j<10;j++)push(r);assert.equal(pointButtons[i].disabled,false);pointButtons[i].onclick()}
 assert.equal(ids.saveCal.disabled,false);ids.saveCal.onclick();
 let stored=JSON.parse(storage.get('jacrc:height:v2:state:v1'));assert.equal(stored.calibrations.dev1.raw20,2792);
 assert.equal(JSON.parse(storage.get('jacrc:test:setups:car1'))[0].values['572R'],'15.5');
 assert.equal(JSON.parse(storage.get('jacrc:garage:setup-test:v1')).length,1);
 console.log('OK: garaje real, fábrica, objetivo, Bluetooth ficticio de prueba, fijar un eje, seleccionar el otro, fuera de rango, setup guardado, calibración persistente; no se modifican los setups.');
})().catch(err=>{console.error(err);process.exit(1)});
