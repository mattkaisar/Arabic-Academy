/* Storage and learning logic, independent of the interface. */
(() => {
const KEY='arabic-academy-v1';
const DAY=86400000;
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const dateKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fresh=()=>({version:1,settings:{theme:'paper',size:1,marks:true,rate:0.85,voice:'',minutes:15,pronunciation:'reveal',readerMode:'intermediate',readerPron:true,readerTranslation:false,readerGloss:true},answers:{},lessons:{},reviews:{},saved:[],read:{},writing:[],assessments:[],days:{},imports:[],pronunciationCorrections:{},notes:{},letterSelection:[],letterSets:{},confusions:{},alphabetPrefs:{category:'mixed',count:12,custom:24,shadda:false}});
const plain=s=>String(s??'').normalize('NFC').replace(/[\u0640\u200c\u200d\u200e\u200f]/g,'').trim().replace(/\s+/g,' ');
const unmark=s=>plain(s).replace(/[\u064B-\u0652\u0670]/g,'');
// Deliberately preserve hamza seats, ة vs ه, ى vs ي, and letters/word order.
const norm=(s,strict=false)=>{const x=strict?plain(s):unmark(s);return x.replace(/[.!?؟،؛,:]+$/,'').trim().toLocaleLowerCase('en');};
function check(q,value){if(['choice','listen','audioChoice'].includes(q.type))return plain(q.answer)===plain(value);return [q.answer,...(q.variants||[])].some(a=>norm(a,!!q.strict)===norm(value,!!q.strict));}
function safeState(value){
 if(!obj(value)||value.version!==1)throw new Error('This is not a version 1 Arabic Academy backup.');
 const s=fresh();
 for(const k of ['answers','lessons','reviews','read','days','notes']){if(!obj(value[k]))throw new Error('Invalid backup section: '+k);s[k]=value[k];}
 for(const k of ['saved','writing','assessments','imports']){if(!Array.isArray(value[k]))throw new Error('Invalid backup section: '+k);s[k]=value[k];}
 const finite=(v,min=0,max=1e12)=>Number.isFinite(v)&&v>=min&&v<=max;
 for(const [k,a] of Object.entries(s.answers)){if(!obj(a)||!finite(a.correct,0)||!finite(a.total,a.correct)||!Array.isArray(a.days)||!a.days.every(d=>typeof d==='string')||!finite(a.last,0,1e14)||typeof a.skill!=='string'||!['literacy','egyptian','msa'].includes(a.track))throw new Error('Invalid answer record: '+k);}
 for(const [k,a] of Object.entries(s.reviews)){if(!obj(a)||!finite(a.due,0,1e14)||!finite(a.interval,0,365)||!finite(a.reps)||!finite(a.lapses)||!Array.isArray(a.history)||!a.history.every(h=>obj(h)&&finite(h.at,0,1e14)&&['again','hard','good','easy'].includes(h.rating)))throw new Error('Invalid review: '+k);}
 for(const v of Object.values(s.lessons))if(!obj(v)||!finite(v.at,0,1e14)||!finite(v.score,0,100)||!finite(v.total)||!finite(v.correct,0,v.total))throw new Error('Invalid lesson completion.');
 for(const v of Object.values(s.read))if(!obj(v)||!finite(v.at,0,1e14))throw new Error('Invalid reading record.');
 for(const v of Object.values(s.days))if(!obj(v)||!finite(v.seconds,0,86400)||!finite(v.answers)||!finite(v.correct,0,v.answers))throw new Error('Invalid daily record.');
 if(!s.saved.every(x=>typeof x==='string')||!s.imports.every(x=>obj(x)&&typeof x.id==='string'&&typeof x.title==='string'&&typeof x.text==='string'&&x.text.length<=100000&&['literacy','msa','egyptian'].includes(x.track)))throw new Error('Invalid vocabulary or personal reading record.');
 for(const r of s.imports){for(const k of ['category','level','source','author','translation','personalNote','linguisticStatus'])if(r[k]!=null&&typeof r[k]!=='string')throw new Error('Invalid personal reading metadata.');if(r.pronunciations!=null&&(!Array.isArray(r.pronunciations)||r.pronunciations.length>2000||!r.pronunciations.every(row=>Array.isArray(row)&&row.every(x=>typeof x==='string'&&x.length<=200))))throw new Error('Invalid pronunciation rows.');if(r.gloss!=null&&(!Array.isArray(r.gloss)||r.gloss.length>500||!r.gloss.every(g=>obj(g)&&typeof g.ar==='string'&&typeof g.en==='string')))throw new Error('Invalid personal glossary.');}
 // Optional annotation records use the existing version-1 storage format.
 if(obj(value.pronunciationCorrections)){const entries=Object.entries(value.pronunciationCorrections);if(entries.length>20000)throw Error('Too many pronunciation corrections.');for(const [id,r] of entries){if(!/^pc-[a-z0-9-]+$/i.test(id)||!obj(r)||typeof r.readingId!=='string'||r.readingId.length>180||typeof r.fingerprint!=='string'||!Number.isInteger(r.i)||r.i<0||!Number.isInteger(r.j)||r.j<0||typeof r.word!=='string'||r.word.length>250||typeof r.context!=='string'||r.context.length>800||!['egyptian','msa','unresolved'].includes(r.variety)||typeof r.pron!=='string'||r.pron.length>200||typeof r.reuse!=='boolean')throw Error('Invalid pronunciation correction.');s.pronunciationCorrections[id]=r;}}
 for(const r of s.imports)if(r.readingVariety!=null&&(r.readingVariety!=='mixed'||r.track!=='literacy'))throw Error('Invalid mixed reading metadata.');
 for(const r of s.imports)if(r.comprehension!=null&&(!Array.isArray(r.comprehension)||r.comprehension.length>40||!r.comprehension.every(q=>obj(q)&&typeof q.prompt==='string'&&q.prompt.length<=500&&typeof q.answer==='string'&&q.answer.length<=500&&typeof q.explanation==='string'&&q.explanation.length<=1000&&Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=4&&q.options.every(x=>typeof x==='string'&&x.length<=500)&&new Set(q.options).size===q.options.length&&q.options.includes(q.answer))))throw new Error('Invalid personal comprehension questions.');
 if(!s.writing.every(x=>obj(x)&&typeof x.text==='string'&&typeof x.kind==='string'&&finite(x.at,0,1e14))||!s.assessments.every(x=>obj(x)&&['literacy','egyptian','msa'].includes(x.track)&&finite(x.at,0,1e14)&&finite(x.total)&&finite(x.correct,0,x.total)))throw new Error('Invalid writing or assessment history.');
 if(!Object.values(s.notes).every(x=>obj(x)&&typeof x.ar==='string'&&typeof x.en==='string'&&['literacy','egyptian','msa'].includes(x.track)))throw new Error('Invalid personal word.');
 if(obj(value.settings)){const a=value.settings;s.settings={theme:['paper','light','dark','editorial'].includes(a.theme)?a.theme:'paper',size:finite(a.size,.8,1.8)?a.size:1,marks:typeof a.marks==='boolean'?a.marks:true,rate:finite(a.rate,.5,1.3)?a.rate:.85,voice:typeof a.voice==='string'?a.voice:'',minutes:[5,15,30,60].includes(a.minutes)?a.minutes:15,pronunciation:['always','reveal','after','hidden'].includes(a.pronunciation)?a.pronunciation:'reveal',readerMode:['beginner','intermediate','advanced','custom'].includes(a.readerMode)?a.readerMode:'intermediate',readerPron:typeof a.readerPron==='boolean'?a.readerPron:true,readerTranslation:typeof a.readerTranslation==='boolean'?a.readerTranslation:false,readerGloss:typeof a.readerGloss==='boolean'?a.readerGloss:true};}
 const letterId=id=>typeof id==='string'&&/^letter-(?:[0-9]|1[0-9]|2[0-7])$/.test(id);
 const ids=a=>Array.isArray(a)?[...new Set(a.filter(letterId))]:[];
 s.letterSelection=ids(value.letterSelection);
 if(obj(value.letterSets))for(const [k,v] of Object.entries(value.letterSets))if(/^set-[a-z0-9-]+$/i.test(k)&&obj(v)&&typeof v.name==='string'&&finite(v.at,0,1e14))s.letterSets[k]={name:v.name.slice(0,80),ids:ids(v.ids),at:v.at};
 if(obj(value.confusions))for(const [k,v] of Object.entries(value.confusions))if(k.split('>').length===2&&k.split('>').every(letterId)&&finite(v,1))s.confusions[k]=v;
 if(obj(value.alphabetPrefs)){const p=value.alphabetPrefs;s.alphabetPrefs={category:['mixed','recognition','listening','words'].includes(p.category)?p.category:'mixed',count:[6,12,30,0,-1].includes(p.count)?p.count:12,custom:Number.isInteger(p.custom)&&p.custom>=1&&p.custom<=200?p.custom:24,shadda:p.shadda===true};}
 return s;
}
function load(){try{const raw=localStorage.getItem(KEY);return {state:raw?safeState(JSON.parse(raw)):fresh(),error:null};}catch(e){return {state:fresh(),error:'Saved progress could not be read. A new session is open; import a valid backup before continuing if possible.'};}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));return true;}catch(e){return false;}}
function today(s,d=new Date()){const k=dateKey(d);return s.days[k]||(s.days[k]={seconds:0,answers:0,correct:0});}
function answer(s,q,correct,track,now=Date.now()){
 const k=q.id,a=s.answers[k]||(s.answers[k]={skill:q.skill,track,correct:0,total:0,days:[],last:0,lastCorrect:false});
 a.total++;a.correct+=+correct;a.last=now;a.lastCorrect=correct;
 if(correct&&!a.days.includes(dateKey(new Date(now))))a.days.push(dateKey(new Date(now)));
 const day=today(s,new Date(now));day.answers++;day.correct+=+correct;
 // Missed questions enter the same review queue. Correct answers schedule retention checks.
 rate(s,'q:'+k,correct?'good':'again',now);
 return a;
}
function rate(s,key,rating,now=Date.now()){
 const a=s.reviews[key]||(s.reviews[key]={due:now,interval:0,reps:0,lapses:0,history:[]});
 if(rating==='again'){a.interval=0;a.reps=0;a.lapses++;a.due=now+10*60000;}
 else if(rating==='hard'){a.interval=Math.max(1,Math.round(a.interval*1.2));a.due=now+a.interval*DAY;a.reps++;}
 else {a.interval=Math.min(365,a.interval?Math.max(a.interval+1,Math.round(a.interval*(rating==='easy'?2.8:2))):(rating==='easy'?3:1));a.due=now+a.interval*DAY;a.reps++;}
 a.history.push({at:now,rating});if(a.history.length>200)a.history.shift();return a;
}
function due(s,now=Date.now()){return Object.entries(s.reviews).filter(([,a])=>a.due<=now).sort((a,b)=>a[1].due-b[1].due).map(([k])=>k);}
function saveWord(s,id,now=Date.now()){if(!s.saved.includes(id)){s.saved.push(id);s.reviews['v:'+id]||={due:now,interval:0,reps:0,lapses:0,history:[]};return true;}return false;}
function unsaveWord(s,id){s.saved=s.saved.filter(x=>x!==id);delete s.reviews['v:'+id];}
const wordStatus=(s,id)=>{const a=s.reviews['v:'+id];return !a?'New':a.reps>=4&&a.interval>=7?'Retained':a.lapses>=2?'Difficult':'Learning';};
// A skill is retained only when correct on distinct days and not currently failing.
function skillStatus(s,skill){const rows=Object.values(s.answers).filter(a=>a.skill===skill);if(!rows.length)return 'Not started';const c=rows.reduce((n,a)=>n+a.correct,0),t=rows.reduce((n,a)=>n+a.total,0);const days=new Set(rows.flatMap(a=>a.days));return days.size>=2&&c>=3&&c/t>=.8&&rows.filter(a=>a.lastCorrect).length===rows.length?'Retained':c/t<.6?'Needs review':'Learning';}
function stats(s,track){const rows=Object.values(s.answers).filter(a=>!track||a.track===track);const correct=rows.reduce((n,a)=>n+a.correct,0),total=rows.reduce((n,a)=>n+a.total,0);return {correct,total,accuracy:total?Math.round(correct/total*100):null,retained:[...new Set(rows.map(a=>a.skill))].filter(k=>skillStatus(s,k)==='Retained').length};}
function shuffle(a,random=Math.random){const out=[...a];for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
window.AcademyModel={KEY,DAY,fresh,load,save,safeState,dateKey,plain,unmark,norm,check,today,answer,rate,due,saveWord,unsaveWord,wordStatus,skillStatus,stats,shuffle};
})();
