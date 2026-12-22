/* JACRC Height V2 — funciones puras, comunes a app y pruebas. */
(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.HeightCore=v})(globalThis,function(){
'use strict';
const UUID={service:'a9c00001-6b5b-4dd7-bfb7-7e8f4a8f9c11',diag:'a9c00002-6b5b-4dd7-bfb7-7e8f4a8f9c11'};
const MIN=3,MAX=33,TOL=0.05;
const K=2*Math.PI/4096, INITIAL={raw10:2664,raw20:2792,raw30:2928}, FLOOR=2574;
const rawOK=x=>Number.isInteger(x)&&x>=0&&x<4096;
function diff(a,b){return ((a-b+2048+4096)%4096)-2048}
function height(raw,cal){const t=diff(raw,cal.raw20)*K;return 20+cal.A*Math.sin(t)+cal.B*(Math.cos(t)-1)}
function calibrate(raw10,raw20,raw30){
 if(![raw10,raw20,raw30].every(rawOK))throw Error('Faltan capturas válidas.');
 const d1=diff(raw10,raw20),d3=diff(raw30,raw20);
 if(d1*d3>=0||Math.abs(d1)<30||Math.abs(d3)<30||Math.abs(d1)>400||Math.abs(d3)>400)throw Error('Los tres ángulos no son coherentes. Repite con las galgas correctas.');
 const t1=d1*K,t3=d3*K,s1=Math.sin(t1),s3=Math.sin(t3),c1=Math.cos(t1)-1,c3=Math.cos(t3)-1,det=s1*c3-s3*c1;
 if(Math.abs(det)<1e-6)throw Error('No se puede calcular la geometría.');
 const A=(-10*c3-10*c1)/det,B=10*(s1+s3)/det,R=Math.hypot(A,B),direction=Math.sign(d3);
 if(!Number.isFinite(R)||R<40||R>70||Math.sign(A)!==direction)throw Error('Radio efectivo no coherente con el palpador de 52 mm. Repite la calibración.');
 const cal={raw10,raw20,raw30,A,B,R,direction};
 // La función debe subir de forma continua en todo el intervalo de trabajo.
 const start=d1*direction-200,end=d3*direction+100;
 let prior=-Infinity;for(let i=start;i<=end;i++){
 const raw=(raw20+i*direction+4096)%4096,h=height(raw,cal);if(h<=prior)throw Error('El ajuste angular no es monotónico.');prior=h;
 }
 return cal;
}
function measurement(raw,cal){
 if(!rawOK(raw)||!cal)return {valid:false,reason:'Sin lectura'};
 const d=diff(raw,cal.raw20)*cal.direction;
 // Rechazar giros ajenos al arco mecánico y ramas descendentes del modelo.
 if(d<-600||d>600)return {valid:false,reason:'Fuera de rango'};
 const t=diff(raw,cal.raw20)*K,v=height(raw,cal);
 if((cal.A*Math.cos(t)-cal.B*Math.sin(t))*cal.direction<=0)return {valid:false,reason:'Fuera de rango'};
 // Media cuenta aproximada para no perder la lectura de la galga en el borde.
 if(v<MIN-TOL||v>MAX+TOL)return {valid:false,reason:'Fuera de rango'};
 return {valid:true,mm:v,estimated:isEstimated(v)};
}
function isEstimated(v){return v<4.95||v>30.05}
function parsePacket(packet){
 const t=String(packet).replace(/\0/g,'').trim();
 if(t==='E,I2C')return {ok:false,reason:'Error I²C'};
 const m=t.match(/^R,(\d{1,4}),([0-9A-Fa-f]{2}),(\d{1,3}),(\d{1,4})$/);
 if(!m)return {ok:false,reason:'Mensaje no válido'};
 const raw=Number(m[1]),status=parseInt(m[2],16),agc=Number(m[3]),magnitude=Number(m[4]);
 if(!rawOK(raw)||agc>255||magnitude>4095)return {ok:false,reason:'Datos no válidos'};
 if((status&0x38)!==0x20)return {ok:false,raw,status,reason:'Comprueba el imán'};
 return {ok:true,raw,status,agc,magnitude};
}
function stableRaw(samples,now=Date.now()){
 const vals=samples.filter(s=>now-s.time<=1600&&now>=s.time&&rawOK(s.raw));
 if(vals.length<5||now-vals[vals.length-1].time>500)return null;
 const first=vals[0].raw,ds=vals.map(x=>diff(x.raw,first)).sort((a,b)=>a-b);
 if(ds.at(-1)-ds[0]>2)return null;
 return (first+ds[Math.floor(ds.length/2)]+4096)%4096;
}
function num(v){if(typeof v!=='number'&&typeof v!=='string')return null;if(typeof v==='string'&&!/^\s*\d+(?:[.,]\d+)?\s*$/.test(v))return null;const n=Number(String(v).trim().replace(',','.'));return Number.isFinite(n)&&n>=0&&n<=100?n:null}
const carKey=c=>[c?.brand||'XRAY',c?.model,c?.year].join(':');
function references(car,source,catalog,map){
 if(!car||!source)return {front:null,rear:null,why:'Selecciona un reglaje.'};
 const k=carKey(car),fields=map?.[k],entry=catalog?.[k];
 if(!fields||!entry||fields.sha256!==entry.sha256)return {front:null,rear:null,why:'Hoja sin campos de altura verificados.'};
 let values;
 if(source.kind==='factory'){const p=entry.presets?.find(x=>x.id===source.id);if(!p)return {front:null,rear:null,why:'Configuración no disponible.'};values=p.values}
 else if(source.kind==='saved'){
 const s=source.record;
 if(!s||s.templateHash!==fields.sha256)return {front:null,rear:null,why:'Hoja guardada sin huella compatible. Ábrela y guárdala de nuevo en Setup.'};
 values=s.values;
 }else return {front:null,rear:null,why:'Sin reglaje de referencia.'};
 const front=num(values?.[fields.front]),rear=num(values?.[fields.rear]);
 return {front,rear,why:front===null||rear===null?'Alguna altura no está indicada en la hoja.':''};
}
const format=(v,d=2)=>Number.isFinite(v)?v.toLocaleString('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:false}):'—';
return {UUID,INITIAL,FLOOR,MIN,MAX,diff,calibrate,height,measurement,isEstimated,parsePacket,stableRaw,num,carKey,references,format};
});
