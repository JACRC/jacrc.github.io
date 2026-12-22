const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const elems={installButton:{},installStatus:{},menuHelp:{}},events={}; let click;
const w={addEventListener:(name,fn)=>{events[name]=fn},matchMedia:()=>({matches:false})};
elems.installButton.addEventListener=(name,fn)=>{click=fn};
let registered;const ctx={document:{getElementById:id=>elems[id],documentElement:{dataset:{}}},navigator:{serviceWorker:{register:async(...a)=>{registered=a}}},window:w,console,setTimeout:()=>{}};
vm.runInNewContext(fs.readFileSync(__dirname+'/../app/install.js','utf8'),ctx);
(async()=>{
 assert.equal(registered[0],'/height-v2/app/sw.js?v=5');
 await click();assert.match(elems.installStatus.textContent,/todavía/);
 for(const outcome of ['dismissed','accepted']){
  let prompted=false;events.beforeinstallprompt({preventDefault(){},async prompt(){prompted=true},userChoice:Promise.resolve({outcome})});
  assert.equal(elems.installButton.textContent,'Instalar aplicación');
  await click();assert(prompted);
  if(outcome==='accepted'){assert.equal(elems.installButton.textContent,'Instalación solicitada');assert(elems.installButton.disabled)}else assert.equal(elems.installButton.disabled,false);
 }
 console.log('OK: registro, evento de instalación, rechazo y aceptación; no se crea acceso directo.');
})().catch(e=>{console.error(e);process.exit(1)});
