/* Optional, local-first Supabase synchronization. No SDK or paid dependency. */
(() => {
'use strict';
const M=window.AcademyModel,KEY='arabic-academy-sync-v1',CONFIG=KEY+'-config',TOKEN=KEY+'-session';
// Browser-public connection details; all learning-data access still requires
// an authenticated session and the database's own row-level security policy.
// Never put a secret/service-role key or a password here.
const DEFAULT_CONFIG={url:'https://auvhyyceiebjdysvxyuf.supabase.co',key:'sb_publishable_zQjiwbveZh89KFeTBq8v6w_2ua2Y51e'};
const clone=x=>JSON.parse(JSON.stringify(x)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const uid=()=>globalThis.crypto?.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback;}catch{return fallback;}};
const write=(key,v)=>{localStorage.setItem(key,JSON.stringify(v));};
const maps=['lessons','read','notes','letterSets','settings','alphabetPrefs','pronunciationCorrections'];
const arrays=['writing','assessments','imports'];
const arrayKey=(k,v)=>k==='imports'?v.id:JSON.stringify(v);
const union=(a,b)=>[...new Set([...a,...b])];
const maxDate=(a,b)=>!a||Number(b.at)>=Number(a.at)?clone(b):a;
function mergeLegacy(...states){
 const s=M.fresh();
 for(const raw of states){const b=M.safeState(raw);
  for(const [k,v] of Object.entries(b.answers)){const a=s.answers[k];if(!a){s.answers[k]=clone(v);continue;}const correct=Math.max(a.correct,v.correct),wrong=Math.max(a.total-a.correct,v.total-v.correct);s.answers[k]={...(a.last>v.last?a:v),correct,total:correct+wrong,days:union(a.days,v.days)};}
  for(const [k,v] of Object.entries(b.days)){const a=s.days[k]||{seconds:0,answers:0,correct:0};const correct=Math.max(a.correct,v.correct);s.days[k]={seconds:Math.max(a.seconds,v.seconds),correct,answers:correct+Math.max(a.answers-a.correct,v.answers-v.correct)};}
  for(const [k,v] of Object.entries(b.reviews)){const a=s.reviews[k];if(!a||((v.history.at(-1)?.at||v.due)>=(a.history.at(-1)?.at||a.due)))s.reviews[k]=clone(v);}
  for(const k of ['lessons','read','letterSets'])for(const [id,v] of Object.entries(b[k]))s[k][id]=maxDate(s[k][id],v);
  Object.assign(s.notes,clone(b.notes));Object.assign(s.pronunciationCorrections,clone(b.pronunciationCorrections));
  // A fresh device contributes defaults, not intentional preference changes.
  // Later explicit changes (including resetting a preference to its default)
  // are still applied as ordered patch events.
  const defaults=M.fresh();
  for(const k of ['settings','alphabetPrefs'])for(const [id,v] of Object.entries(b[k]))if(!eq(v,defaults[k][id])||eq(s[k][id],defaults[k][id]))s[k][id]=clone(v);
  s.saved=union(s.saved,b.saved);s.letterSelection=union(s.letterSelection,b.letterSelection);
  for(const k of arrays){const d=new Map(s[k].map(v=>[arrayKey(k,v),v]));for(const v of b[k])if(!d.has(arrayKey(k,v)))d.set(arrayKey(k,v),clone(v));s[k]=[...d.values()];}
  for(const [k,v] of Object.entries(b.confusions))s.confusions[k]=Math.max(s.confusions[k]||0,v);
 }
 return s;
}
function diff(a,b){
 const p={};
 for(const k of maps){const d={};for(const id of union(Object.keys(a[k]),Object.keys(b[k])))if(!eq(a[k][id],b[k][id]))d[id]=Object.hasOwn(b[k],id)?clone(b[k][id]):null;if(Object.keys(d).length)p[k]=d;}
 for(const k of arrays){const m=new Map(a[k].map(v=>[arrayKey(k,v),v])),n=new Map(b[k].map(v=>[arrayKey(k,v),v]));const add=[...n].filter(([id,v])=>!eq(m.get(id),v)).map(([,v])=>v),remove=[...m.keys()].filter(id=>!n.has(id));if(add.length||remove.length)p[k]={add,remove};}
 for(const k of ['saved'])if(!eq(a[k],b[k]))p[k]={add:b[k].filter(x=>!a[k].includes(x)),remove:a[k].filter(x=>!b[k].includes(x))};
 if(!eq(a.letterSelection,b.letterSelection))p.letterSelection=b.letterSelection;
 const answers={};for(const [id,v] of Object.entries(b.answers)){const old=a.answers[id]||{total:0,correct:0,days:[]},c=Math.max(0,v.correct-old.correct),w=Math.max(0,v.total-v.correct-(old.total-old.correct));if(c||w)answers[id]={...v,correct:c,total:c+w,days:v.days.filter(d=>!old.days.includes(d))};}if(Object.keys(answers).length)p.answers=answers;
 const days={};for(const [id,v] of Object.entries(b.days)){const old=a.days[id]||{seconds:0,answers:0,correct:0},c=Math.max(0,v.correct-old.correct),w=Math.max(0,v.answers-v.correct-(old.answers-old.correct)),seconds=Math.max(0,v.seconds-old.seconds);if(seconds||c||w)days[id]={seconds,correct:c,answers:c+w};}if(Object.keys(days).length)p.days=days;
 const confusions={};for(const [id,v] of Object.entries(b.confusions))if(v>(a.confusions[id]||0))confusions[id]=v-(a.confusions[id]||0);if(Object.keys(confusions).length)p.confusions=confusions;
 const reviews={};for(const id of union(Object.keys(a.reviews),Object.keys(b.reviews))){const v=b.reviews[id],old=a.reviews[id];if(eq(v,old))continue;if(!v){reviews[id]=null;continue;}const counts=new Map();for(const h of old?.history||[]){const k=JSON.stringify(h);counts.set(k,(counts.get(k)||0)+1);}const add=v.history.filter(h=>{const k=JSON.stringify(h),n=counts.get(k)||0;if(n){counts.set(k,n-1);return false;}return true;});reviews[id]={add,initial:old?null:{...v,history:[]}};}if(Object.keys(reviews).length)p.reviews=reviews;
 return p;
}
function apply(s,p){
 for(const k of maps)for(const [id,v] of Object.entries(p[k]||{})){if(v===null)delete s[k][id];else s[k][id]=clone(v);}
 for(const k of arrays)if(p[k]){const d=new Map(s[k].map(v=>[arrayKey(k,v),v]));for(const id of p[k].remove)d.delete(id);for(const v of p[k].add)d.set(arrayKey(k,v),clone(v));s[k]=[...d.values()];}
 if(p.saved)s.saved=union(s.saved.filter(x=>!p.saved.remove.includes(x)),p.saved.add);
 if(p.letterSelection)s.letterSelection=clone(p.letterSelection);
 for(const [id,v] of Object.entries(p.answers||{})){const a=s.answers[id]||{correct:0,total:0,days:[],last:0};s.answers[id]={...(a.last>v.last?a:v),correct:a.correct+v.correct,total:a.total+v.total,days:union(a.days,v.days)};}
 for(const [id,v] of Object.entries(p.days||{})){const a=s.days[id]||{seconds:0,answers:0,correct:0};s.days[id]={seconds:Math.min(86400,a.seconds+v.seconds),answers:a.answers+v.answers,correct:a.correct+v.correct};}
 for(const [id,v] of Object.entries(p.confusions||{}))s.confusions[id]=(s.confusions[id]||0)+v;
 for(const [id,v] of Object.entries(p.reviews||{})){if(v===null){delete s.reviews[id];continue;}if(!s.reviews[id]&&v.initial&&!v.add.length)s.reviews[id]=clone(v.initial);for(const h of v.add)M.rate(s,id,h.rating,h.at);}
 return s;
}
const cmp=(a,b)=>a.clock-b.clock||a.id.localeCompare(b.id);
function validEvent(id,v){return v&&v.id===id&&/^[a-f0-9-]{16,64}$/i.test(id)&&Number.isSafeInteger(v.clock)&&v.clock>0&&['baseline','patch'].includes(v.kind)&&v.data&&typeof v.data==='object'&&!Array.isArray(v.data);}
function materialize(events){for(const [id,v] of Object.entries(events))if(!validEvent(id,v))throw new Error('Invalid sync event in journal.');const sorted=Object.values(events).sort(cmp);const s=mergeLegacy(...sorted.filter(x=>x.kind==='baseline').map(x=>x.data));for(const x of sorted)if(x.kind==='patch')apply(s,x.data);return M.safeState(s);}
function validateConfig(url,key){let u;try{u=new URL(url);}catch{throw new Error('Enter your Supabase project URL.');}if(u.protocol!=='https:'||!/^([a-z0-9-]+)\.supabase\.co$/.test(u.hostname)||u.pathname!=='/'||u.search||u.hash||u.username||u.password||u.port)throw new Error('Use the HTTPS project URL ending in .supabase.co.');let valid=/^sb_publishable_[a-z0-9_-]+$/i.test(key);if(!valid)try{const p=JSON.parse(atob(key.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));valid=p.role==='anon';}catch{}if(!valid)throw new Error('Use only the publishable or legacy anon key, never a secret/service-role key.');return {url:u.origin,key};}
function makeClient(onUpdate,onStatus){
 let journal=read(KEY,null),config=read(CONFIG,null),session=read(TOKEN,null),last=null,busy=false,timer,status='Local only',error='',otherTab=false;
 function notify(s,err=''){status=s;error=err;onStatus?.();}
 const info=()=>({status,error,connected:!!session,owner:journal?.owner||null,pending:journal?Object.keys(journal.events).filter(id=>!journal.sent[id]).length:0,lastSync:journal?.lastSync||0,url:config?.url||DEFAULT_CONFIG.url,key:config?.key||DEFAULT_CONFIG.key,email:session?.user?.email||''});
 function saveJournal(){if(otherTab)throw new Error('Another Academy tab changed the sync journal. Close other tabs and reload this one.');write(KEY,journal);}
 function append(kind,data){const ev={id:uid(),clock:++journal.clock,at:Date.now(),kind,data:clone(data)};journal.events[ev.id]=ev;return ev;}
 function capture(s){if(!journal)return true;if(otherTab)throw new Error('Multiple Academy tabs are changing progress. Close the other tabs and reload.');const p=last?diff(last,s):{};if(Object.keys(p).length){append('patch',p);journal.projected=clone(s);saveJournal();}last=clone(s);if(session){clearTimeout(timer);timer=setTimeout(flush,1200);}return true;}
 async function request(path,{method='GET',body,auth=true}={}){const headers={apikey:config.key,'Content-Type':'application/json'};if(auth&&session)headers.Authorization='Bearer '+session.access_token;const r=await fetch(config.url+path,{method,headers,...(body?{body:JSON.stringify(body)}:{})});const raw=await r.text();let data;try{data=JSON.parse(raw);}catch{data=raw;}if(!r.ok){const err=new Error(data?.message||data?.msg||data?.error_description||'Request failed ('+r.status+')');err.status=r.status;throw err;}return data;}
 async function refresh(){if(!session)throw new Error('Sign in to synchronize.');if(session.expires_at>Date.now()/1000+60)return;const data=await request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:session.refresh_token},auth:false});session={...data,expires_at:Date.now()/1000+data.expires_in};write(TOKEN,session);}
 async function signIn(url,key,email,password,s){if(busy)throw new Error('Wait for current sync to finish.');const cfg=validateConfig(url.trim(),key.trim());const prev=config;config=cfg;notify('Connecting');try{const data=await request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password},auth:false});if(!data?.user?.id)throw new Error('No authenticated user returned.');const owner=cfg.url+'|'+data.user.id;if(journal&&journal.owner!==owner)throw new Error('This browser profile is already bound to another account/project. Export your data first; use a separate browser profile.');if(!journal){write(KEY+'-pre-sync',s);journal={owner,clock:0,cursor:0,events:{},sent:{},lastSync:0,projected:clone(s)};append('baseline',M.safeState(s));saveJournal();}last=clone(s);session={...data,expires_at:Date.now()/1000+data.expires_in};write(CONFIG,config);write(TOKEN,session);return await flush();}catch(e){config=prev;notify('Local only',e.message);throw e;}}
 async function flush(){if(busy||!session||!journal||otherTab)return false;busy=true;notify('Syncing');try{await refresh();const pending=Object.values(journal.events).filter(v=>!journal.sent[v.id]);for(let i=0;i<pending.length;i+=20){const chunk=pending.slice(i,i+20);await request('/rest/v1/rpc/academy_submit_events',{method:'POST',body:{batch:chunk}});for(const ev of chunk)journal.sent[ev.id]=true;saveJournal();}
  let rows;do{rows=await request('/rest/v1/academy_events?select=seq,event_id,payload&seq=gt.'+journal.cursor+'&order=seq.asc&limit=100');if(!Array.isArray(rows))throw new Error('Unexpected synchronization response.');for(const r of rows){const ev=r.payload;if(!ev||ev.id!==r.event_id||!['baseline','patch'].includes(ev.kind)||!Number.isSafeInteger(ev.clock))throw new Error('Invalid server event.');journal.events[ev.id]=ev;journal.sent[ev.id]=true;journal.clock=Math.max(journal.clock,ev.clock);journal.cursor=Math.max(journal.cursor,Number(r.seq));}}while(rows.length===100);
  const merged=materialize(journal.events);journal.lastSync=Date.now();journal.projected=clone(merged);saveJournal();last=clone(merged);onUpdate(merged);notify('Synced');return true;
 }catch(e){if(e.status===401||e.status===403){session=null;localStorage.removeItem(TOKEN);notify('Sign in again',e.message);}else notify('Offline / pending',e.message);return false;}finally{busy=false;}}
 function initialize(s){last=clone(s);if(journal){try{const projected=materialize(journal.events);const p=diff(M.safeState(journal.projected||projected),s);if(Object.keys(p).length){append('patch',p);}const merged=materialize(journal.events);journal.projected=clone(merged);saveJournal();last=clone(merged);onUpdate(merged);}catch(e){notify('Sync paused',e.message);session=null;}}if(session)setTimeout(flush,300);else if(status!=='Sync paused')notify(journal?'Signed out · local only':'Local only');}
 function logout(){session=null;clearTimeout(timer);localStorage.removeItem(TOKEN);notify('Signed out · local only');}
 function exportData(s){return {...clone(s),...(journal?{syncBackup:{owner:journal.owner,events:clone(journal.events)}}:{})};}
 function importData(raw,s){const incoming=M.safeState(raw);if(journal){if(raw.syncBackup?.owner===journal.owner&&raw.syncBackup.events&&typeof raw.syncBackup.events==='object'){const candidate={...journal.events,...raw.syncBackup.events};const merged=materialize(candidate);journal.events=candidate;journal.clock=Math.max(journal.clock,...Object.values(candidate).map(x=>x.clock));journal.projected=clone(merged);saveJournal();last=clone(merged);return merged;}append('baseline',incoming);const merged=materialize(journal.events);journal.projected=clone(merged);saveJournal();last=clone(merged);return merged;}return mergeLegacy(s,incoming);}
 if(typeof window.addEventListener==='function'){window.addEventListener('online',flush);window.addEventListener('storage',ev=>{if(ev.key===KEY&&journal){otherTab=true;notify('Sync paused','Close other Academy tabs and reload before continuing.');}});setInterval(()=>{if(session)flush();},60000);}
 return {info,capture,initialize,signIn,flush,logout,exportData,importData};
}
window.AcademySync={mergeLegacy,diff,apply,materialize,validateConfig,makeClient};
})();
