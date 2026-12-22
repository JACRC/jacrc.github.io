'use strict';
(() => {
const C=window.HeightCore,$=id=>document.getElementById(id);
const GARAGE='jacrc:garage:setup-test:v1',GARAGE_OLD='jacrc:garage:v1',STORE='jacrc:height:v2:state:v1';
const read=(key,fallback)=>{try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v)}catch{return fallback}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const array=x=>Array.isArray(x)?x:[];
const object=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
let state=object(read(STORE,{}));state.source=object(state.source);state.targets=object(state.targets);state.calibrations=object(state.calibrations);
let catalog={},map={},libraryReady=false,libraryError='',cars=[],car=null,source=null,refs={front:null,rear:null,why:''};
let active=state.axis==='rear'?'rear':'front',view='measure',held={front:null,rear:null},goals={front:null,rear:null};
let device=null,diag=null,connection='off',lastPacket=null,lastTime=0,samples=[],draft={},floorCapture=null,installEvent=null,attempt=0;
const initial=C.calibrate(C.INITIAL.raw10,C.INITIAL.raw20,C.INITIAL.raw30);
let cal=initial,calName='Inicial del prototipo V0.2',calDevice=null;
function saveState(){return write(STORE,state)}
function labelCar(c){return c?[c.brand||'XRAY',c.model,c.year,c.surface,c.nickname].filter(Boolean).join(' · '):'Seleccionar coche'}
function listCars(){return array(read(GARAGE,read(GARAGE_OLD,[]))).filter(c=>c&&typeof c.id==='string'&&c.model&&c.year)}
function listSetups(c){return c?array(read('jacrc:test:setups:'+c.id,read('jacrc:setups:'+c.id,[]))).filter(s=>s&&typeof s.id==='string'):[]}
function sources(c){
 const e=catalog[C.carKey(c)],p=array(e?.presets);
 const f=p.map(s=>({kind:'factory',id:s.id,label:'Fábrica · '+s.label,surface:s.surface}));
 const saved=listSetups(c).map(s=>({kind:'saved',id:s.id,label:String(s.name||'Reglaje guardado'),record:s}));
 return {factory:f,saved};
}
function refFor(c,s){return C.references(c,s,catalog,map)}
function sourceID(s){return s?s.kind+':'+s.id:'none'}
function targetKey(){return car?car.id+'|'+sourceID(source):null}
function reloadGoals(){const k=targetKey(),v=k?object(state.targets[k]):{};goals={};for(const a of ['front','rear']){const stored=Object.hasOwn(v,a)?C.num(v[a]):refs[a];goals[a]=stored!==null&&stored>=C.MIN&&stored<=C.MAX?stored:null;$(a+'Goal').value=goals[a]??'';$(a+'Goal').disabled=!car}}
function storeGoals(){const k=targetKey();if(k){state.targets[k]={...goals};saveState()}}
function syncData({resetReadings=false}={}){
 const previousCar=car?.id,previousSource=sourceID(source);
 cars=listCars();car=cars.find(c=>c.id===state.carId)||cars[0]||null;if(car)state.carId=car.id;else delete state.carId;
 source=null;
 if(car){const {factory,saved}=sources(car),all=[...factory,...saved];source=all.find(s=>sourceID(s)===state.source[car.id])||null;
 if(!source&&!Object.hasOwn(state.source,car.id)){const matches=factory.filter(x=>x.surface===car.surface);if(matches.length===1){source=matches[0];state.source[car.id]=sourceID(source)}}}
 refs=refFor(car,source);
 if(resetReadings||previousCar!==car?.id||previousSource!==sourceID(source))held={front:null,rear:null};
 saveState();reloadGoals();renderContext();if(view==='garage')renderGarage();if(view==='setup')renderSetups();renderMeasurement();
}
function renderContext(){
 $('contextCar').firstChild.textContent=labelCar(car)+' ';
 $('contextSetup').firstChild.textContent=(source?source.label:libraryReady?'Seleccionar setup':libraryError?'Biblioteca no disponible':'Cargando biblioteca…')+' ';
 for(const a of ['front','rear'])$(a+'Ref').textContent=C.format(refs[a],1);
}
function choice(title,subtitle,isActive,fn){
 const b=document.createElement('button');b.type='button';b.className='list-choice'+(isActive?' active':'');
 const d=document.createElement('div'),strong=document.createElement('strong'),small=document.createElement('small'),arrow=document.createElement('span');
 strong.textContent=title;small.textContent=subtitle;arrow.className='choice-arrow';arrow.textContent=isActive?'✓':'›';
 d.append(strong,small);b.append(d,arrow);b.onclick=fn;return b;
}
function empty(text){const e=document.createElement('div');e.className='empty';e.textContent=text;return e}
function renderGarage(){
 const list=$('garageList');list.replaceChildren();
 if(!cars.length)list.append(empty('Todavía no tienes coches. Añade uno aquí o desde JACRC Setup.'));
 for(const c of cars)list.append(choice(labelCar(c),c.id===car?.id?'Coche seleccionado':'Toca para seleccionar',c.id===car?.id,()=>{state.carId=c.id;syncData({resetReadings:true});show('measure')}));
 $('addCar').disabled=!libraryReady;
}
function sourceTitle(c,s){const v=refFor(c,s),one=(a)=>v[a]===null?'—':C.format(v[a],1)+' mm';return 'Del. '+one('front')+' · Tras. '+one('rear')+(v.why?' · '+v.why:'')}
function chooseSource(s){if(!car)return;state.source[car.id]=sourceID(s);syncData({resetReadings:true});show('measure')}
function renderSetups(){
 $('setupCar').textContent=car?labelCar(car):'Selecciona primero un coche en GARAJE.';
 const f=$('factoryList'),s=$('savedList');f.replaceChildren();s.replaceChildren();
 if(!car){f.append(empty('No hay coche seleccionado.'));s.append(empty('No hay coche seleccionado.'));return}
 if(!libraryReady){f.append(empty(libraryError||'Cargando biblioteca…'));s.append(empty('La biblioteca es necesaria para verificar los campos.'));return}
 const src=sources(car),ordered=[...src.factory].sort((a,b)=>Number(b.surface===car.surface)-Number(a.surface===car.surface));
 if(!ordered.length)f.append(empty('No hay una recomendación de fábrica disponible para este modelo. No se inventan alturas.'));
 for(const a of ordered)f.append(choice(a.label,sourceTitle(car,a),sourceID(a)===sourceID(source),()=>chooseSource(a)));
 if(!src.saved.length)s.append(empty('No hay reglajes guardados para este coche.'));
 for(const a of src.saved)s.append(choice(a.label,sourceTitle(car,a)+(a.record.date?' · '+a.record.date:''),sourceID(a)===sourceID(source),()=>chooseSource(a)));
}
function show(next){
 view=next;
 for(const v of ['measure','garage','setup','cal'])$(v+'View').hidden=v!==next;
 for(const [id,v] of [['navGarage','garage'],['navSetup','setup'],['navCal','cal']]){$(id).classList.toggle('active',next===v);$(id).setAttribute('aria-current',next===v?'page':'false')}
 if(next==='garage')renderGarage();if(next==='setup')renderSetups();if(next==='cal')renderCal();
 window.scrollTo({top:0,behavior:'instant'});
}
function selectAxis(a){active=a;state.axis=a;saveState();renderMeasurement()}
function fresh(){return connection==='on'&&lastPacket?.ok&&Date.now()-lastTime<=1200}
function current(){return fresh()?C.measurement(lastPacket.raw,cal):{valid:false,reason:lastPacket&&!lastPacket.ok?lastPacket.reason:connection==='on'?'Sin datos':'Sin conexión'}}
function renderMeasurement(){
 const value=current();
 for(const a of ['front','rear']){
 const is=a===active;$(a+'Select').classList.toggle('active',is);$(a+'Select').setAttribute('aria-pressed',String(is));$(a+'Card').classList.toggle('active',is);
 const locked=held[a]!==null,live=is&&!locked&&fresh(),v=locked?held[a]:live&&value.valid?value.mm:null;
 const out=$(a+'Actual'),note=$(a+'ReadState'),delta=$(a+'Diff');
 out.classList.toggle('out',live&&!value.valid);out.textContent=live&&!value.valid?'Fuera de rango':C.format(v,2);
 note.className='read-state'+(locked?' saved':live&&value.valid?' live':'');
 note.textContent=locked?(C.isEstimated(v)?'Fijada · estimada':'● Fijada'):live?(value.valid?(value.estimated?'● Estimada':'● En directo'):'Fuera de 3–33 mm'):(is&&connection==='on'?'Esperando lectura':'Sin lectura');
 const lock=$(a+'Lock');lock.textContent=locked?'Liberar':'Fijar';lock.disabled=!locked&&!(is&&value.valid&&car);lock.classList.toggle('locked',locked);
 lock.setAttribute('aria-pressed',String(locked));lock.setAttribute('aria-label',(locked?'Liberar':'Fijar')+' altura '+(a==='front'?'delantera':'trasera'));
 if(v!==null&&goals[a]!==null){const dv=goals[a]-v;delta.className='difference '+(Math.abs(dv)<=0.05?'good':'adjust');delta.textContent=Math.abs(dv)<=.05?'En objetivo':(dv>0?'Subir ':'Bajar ')+C.format(Math.abs(dv),2)+' mm'}
 else{delta.textContent='—';delta.className='difference'}
 }
 $('measurementHint').textContent=!car?'Selecciona un coche en GARAJE.':held.front!==null&&held.rear!==null?'Ambas alturas fijadas. Pulsa Liberar para repetir una medida.':held[active]!==null?'Altura fijada. Selecciona el otro eje para medirlo.':connection!=='on'?'Conecta el medidor y selecciona el eje que vas a medir.':!fresh()?'Esperando una lectura válida del sensor.':!value.valid?'La lectura está fuera del rango de trabajo.':refs.why&&source?refs.why:'Pulsa Fijar para bloquear esta lectura.';
}
function setConnection(s,text){connection=s;$('connectionDot').className='dot '+(s==='on'?'online':s==='connecting'?'waiting':s==='error'?'error':'');$('connectionText').textContent=text;$('connectText').textContent=s==='on'?'Desconectar':s==='connecting'?'Conectando…':'Conectar';$('connect').disabled=s==='connecting';renderMeasurement();renderCal()}
function resetLive(){lastPacket=null;lastTime=0;samples=[];draft={};floorCapture=null}
function chooseCal(id){calDevice=id;const saved=state.calibrations[id];try{cal=saved?C.calibrate(saved.raw10,saved.raw20,saved.raw30):initial;calName=saved?'Personal del medidor':'Inicial del prototipo V0.2'}catch{cal=initial;calName='Inicial del prototipo V0.2'}}
function receive(event){const x=event?.target?.value??event;let packet;try{packet=C.parsePacket(new TextDecoder().decode(x))}catch{packet={ok:false,reason:'Mensaje no válido'}}lastPacket=packet;lastTime=Date.now();if(packet.ok){samples.push({raw:packet.raw,time:lastTime});samples=samples.filter(s=>lastTime-s.time<=1800).slice(-12);$('connectionText').textContent='Medidor conectado · AS5600 OK'}else{samples=[];$('connectionText').textContent='Medidor conectado · '+packet.reason}renderMeasurement();if(view==='cal')renderCal()}
function disconnect(reason='Medidor desconectado'){
 attempt++;if(diag)try{diag.removeEventListener('characteristicvaluechanged',receive)}catch{};diag=null;
 const old=device;device=null;if(old){old.removeEventListener('gattserverdisconnected',onDisconnect);if(old.gatt.connected)old.gatt.disconnect()}
 resetLive();setConnection('off',reason);
}
function onDisconnect(){disconnect('Conexión perdida · vuelve a conectar')}
async function connect(){
 if(connection==='on'){disconnect();return}
 if(!navigator.bluetooth){setConnection('error','Bluetooth no disponible. Usa Chrome en Android.');return}
 let session=++attempt;setConnection('connecting','Busca JACRC Height V2…');
 try{
 const d=await navigator.bluetooth.requestDevice({filters:[{services:[C.UUID.service]},{name:'JACRC Height V2'}],optionalServices:[C.UUID.service]});
 if(session!==attempt)return;device=d;d.addEventListener('gattserverdisconnected',onDisconnect);chooseCal(d.id);
 const g=await d.gatt.connect();const service=await g.getPrimaryService(C.UUID.service);const ch=await service.getCharacteristic(C.UUID.diag);
 if(session!==attempt){d.gatt.disconnect();return}
 diag=ch;resetLive();ch.addEventListener('characteristicvaluechanged',receive);await ch.startNotifications();
 if(session!==attempt)return;
 setConnection('on','Medidor conectado · esperando sensor');
 try{const first=await ch.readValue();if(session===attempt)receive(first)}catch{}
 }catch(e){if(session!==attempt)return;disconnect();setConnection('error',e?.name==='NotFoundError'?'No se seleccionó ningún medidor.':'No se pudo conectar. Comprueba el medidor y vuelve a intentar.')}
}
function renderCal(){
 $('calSource').textContent=calName;$('calRadius').textContent='Radio efectivo: '+C.format(cal.R,2)+' mm';
 $('calRaw').textContent=fresh()?String(lastPacket.raw):'—';
 const stable=fresh()?C.stableRaw(samples):null;
 $('calSensor').textContent=stable!==null?'Lectura estable':fresh()?'Espera a que se estabilice':lastPacket&&!lastPacket.ok?lastPacket.reason:'Sin conexión';
 for(const p of [10,20,30])$('point'+p).textContent=Object.hasOwn(draft,p)?'RAW '+draft[p]:'Sin capturar';
 for(const b of document.querySelectorAll('[data-point]'))b.disabled=stable===null;
 $('checkFloor').disabled=stable===null;
 $('saveCal').disabled=!calDevice||connection!=='on'||![10,20,30].every(p=>Number.isInteger(draft[p]));
 if(floorCapture!==null){$('floorRaw').textContent='RAW '+floorCapture;$('floorNote').textContent='Comprobación, sin cambiar calibración · diferencia respecto a 2574: '+C.diff(floorCapture,C.FLOOR)+' pasos'}else{$('floorRaw').textContent='—';$('floorNote').textContent='Referencia inicial del prototipo: RAW 2574'}
}
function capturePoint(p){const r=fresh()?C.stableRaw(samples):null;if(r===null)return;draft[p]=r;$('calNotice').textContent='Punto de '+p+' mm capturado. '+([10,20,30].every(x=>Number.isInteger(draft[x]))?'Puedes guardar la calibración.':'Continúa con la siguiente galga.');renderCal()}
function saveCalibration(){
 if(connection!=='on'||!calDevice||![10,20,30].every(p=>Number.isInteger(draft[p])))return;
 try{const next=C.calibrate(draft[10],draft[20],draft[30]);const prior=state.calibrations[calDevice];state.calibrations[calDevice]={raw10:draft[10],raw20:draft[20],raw30:draft[30],date:new Date().toISOString()};
 if(!saveState()){if(prior)state.calibrations[calDevice]=prior;else delete state.calibrations[calDevice];throw Error('No se ha podido guardar en este móvil.')}
 cal=next;calName='Personal del medidor';held={front:null,rear:null};$('calNotice').textContent='Calibración guardada. Comprueba con galgas de 5, 15 y 25 mm.';renderCal();renderMeasurement();
 }catch(e){$('calNotice').textContent=e.message}
}
function setOpts(el,values){const prev=el.value;el.replaceChildren();for(const v of values)el.add(new Option(v,v));if(values.includes(prev))el.value=prev}
function fillForm(){
 const entries=Object.values(catalog),unique=a=>[...new Set(a)].sort((a,b)=>String(a).localeCompare(String(b),'es',{numeric:true}));
 setOpts($('carBrand'),unique(entries.map(e=>e.brand)));
 const brand=$('carBrand').value;setOpts($('carModel'),unique(entries.filter(e=>e.brand===brand).map(e=>e.model)));
 setOpts($('carYear'),unique(entries.filter(e=>e.brand===brand&&e.model===$('carModel').value).map(e=>e.year)));
}
$('carBrand').onchange=fillForm;$('carModel').onchange=fillForm;
$('addCar').onclick=()=>{fillForm();$('carForm').hidden=false;$('carForm').scrollIntoView({block:'nearest'})};$('cancelCar').onclick=()=>{$('carForm').hidden=true};
$('carForm').onsubmit=e=>{e.preventDefault();const brand=$('carBrand').value,model=$('carModel').value,year=$('carYear').value,surface=$('carSurface').value,nickname=$('carNickname').value.trim();if(!catalog[[brand,model,year].join(':')])return;
 const c={id:crypto.randomUUID(),brand,model,year,surface,nickname};if(!write(GARAGE,[...listCars(),c])){alert('No se pudo guardar el coche.');return}state.carId=c.id;$('carForm').hidden=true;$('carNickname').value='';syncData({resetReadings:true});show('measure')};
for(const a of ['front','rear']){$(a+'Goal').onchange=e=>{const n=C.num(e.target.value);if(e.target.value===''){goals[a]=null;storeGoals()}else if(n===null||n<C.MIN||n>C.MAX){e.target.value=goals[a]??'';alert('Introduce una altura entre 3 y 33 mm.')}else{goals[a]=n;storeGoals()}renderMeasurement()};$(a+'Select').onclick=()=>selectAxis(a)}
for(const a of ['front','rear'])$(a+'Lock').onclick=()=>{
 if(held[a]!==null){held[a]=null;selectAxis(a);return}
 const v=current();
 if(active===a&&v.valid&&car){held[a]=v.mm;renderMeasurement()}
};
$('clearReadings').onclick=()=>{held={front:null,rear:null};renderMeasurement()};
$('connect').onclick=connect;$('contextCar').onclick=()=>show('garage');$('contextSetup').onclick=()=>show('setup');
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>show(b.dataset.view);for(const b of document.querySelectorAll('[data-main]'))b.onclick=()=>show('measure');
for(const b of document.querySelectorAll('[data-point]'))b.onclick=()=>capturePoint(Number(b.dataset.point));
$('saveCal').onclick=saveCalibration;$('resetDraft').onclick=()=>{draft={};$('calNotice').textContent='Capturas borradas. La calibración guardada no ha cambiado.';renderCal()};
$('checkFloor').onclick=()=>{const r=fresh()?C.stableRaw(samples):null;if(r!==null){floorCapture=r;renderCal()}};
window.addEventListener('storage',e=>{if(e.key===GARAGE||e.key===GARAGE_OLD||e.key?.startsWith('jacrc:test:setups:')||e.key?.startsWith('jacrc:setups:'))syncData()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncData()});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;$('install').hidden=false});$('install').onclick=async()=>{if(installEvent){const e=installEvent;installEvent=null;$('install').hidden=true;try{await e.prompt()}catch{}}};window.addEventListener('appinstalled',()=>{$('install').hidden=true;installEvent=null});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js?v=5',{scope:'./',updateViaCache:'none'}).catch(()=>{});
async function loadLibrary(){
 try{const response=await Promise.all([fetch('/setup/biblioteca/catalogo.json',{cache:'no-cache'}),fetch('ride-fields.json?v=1',{cache:'no-cache'})]);if(response.some(r=>!r.ok))throw Error('Biblioteca no disponible');[catalog,map]=await Promise.all(response.map(r=>r.json()));libraryReady=true}catch{catalog=object(read('jacrc:catalog:test:v1',{}));try{const r=await fetch('ride-fields.json?v=1');if(r.ok)map=await r.json()}catch{}libraryReady=Object.keys(catalog).length>0&&Object.keys(map).length>0;libraryError=libraryReady?'':'No se ha podido cargar la biblioteca. Comprueba la conexión.'}
 syncData();
}
syncData();loadLibrary();setInterval(()=>{if(connection==='on'){renderMeasurement();if(view==='cal')renderCal()}},350);
})();
