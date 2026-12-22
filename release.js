/* Release metadata and non-disruptive PWA updates. No learning state is touched. */
(() => {
'use strict';
const VERSION='1.2.0-rc.2', CACHE='arabic-academy-core-'+VERSION, RELEASE='Contemporary Arabic Academic';
const changeLog=['Finalized navy, ivory and gold academic design across all four themes.', 'Visible release information and user-controlled installed-app updates.', 'Versioned offline resources; existing progress, account and sync protocol retained.','Authored Latin pronunciation for 105 core vocabulary items and selected alphabet headwords.','First three interlinear readings, reader assistance modes, sentence navigation and device-voice replay, and more specific word-assembly prompts.','Reading Studio supports text and validated study packages, editable metadata and learner-supplied aligned pronunciation.'];
let registration=null, checking=false, error='', reloadRequested=false, cached=false, ready=false, onChange=()=>{};
const info=()=>({version:VERSION,release:RELEASE,date:'2026-12-22',changeLog:[...changeLog],waiting:!!registration?.waiting,checking,error,cached,ready});
const announce=()=>onChange(info());
async function inspect(){
 try{const names=await caches.keys();cached=names.includes(CACHE)&&!!(await caches.match(new URL('./index.html',document.baseURI),{cacheName:CACHE}));}catch{cached=false;}
 ready=!!navigator.serviceWorker?.controller;announce();
}
async function init(callback){onChange=callback||onChange;if(!navigator.serviceWorker||location.protocol==='file:'){announce();return;}
 try{const sw=navigator.serviceWorker;sw.addEventListener('controllerchange',()=>{if(reloadRequested){location.reload();return;}inspect();});registration=await sw.register('./sw.js',{updateViaCache:'none'});
  const observe=()=>{const worker=registration.installing;worker?.addEventListener('statechange',()=>{inspect();});};registration.addEventListener('updatefound',observe);observe();await inspect();
  if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!checking)check();});
 }catch(err){error='Offline/update setup unavailable: '+err.message;announce();}
}
async function check(){if(!registration||checking)return;checking=true;error='';announce();try{await registration.update();}catch(err){error='Could not check for an update. Reconnect and try again.';}finally{checking=false;await inspect();}}
function apply(){if(!registration?.waiting)return false;reloadRequested=true;registration.waiting.postMessage({type:'ACADEMY_ACTIVATE'});return true;}
window.AcademyRelease={info,init,check,apply};
})();
