const assert=require('node:assert/strict'),fs=require('fs');global.window=global;
for(const f of ['content','model','alphabet','sync','pronunciation-expanded','egyptian-dictionary','pronunciation','reading-studio'])require('../'+f);
const P=AcademyPronunciation,D=AcademyReadingStudio,M=AcademyModel,S=AcademySync,E=AcademyEgyptian.entries;
assert.ok(E.size>=700);assert.ok([...E.values()].flat().every(x=>x.en&&x.pronunciation&&x.track==='egyptian'));
assert.equal(P.suggested('الذي','egyptian'),'');assert.equal(P.suggested('هذا','egyptian'),'');assert.equal(P.suggested('هذا','msa'),'haadhaa');
for(const w of ['كتب','علم','عندك','كتابك','إنت','ليه'])assert.equal(P.suggested(w,'egyptian'),'',w);
for(const w of ['مستضهرطكم','بخربشكمش','فمزمزرين','قَلَمُ','مُهَنْدِسٌ'])assert.equal(P.suggested(w,'egyptian'),'',w);
assert.equal(P.suggested('مفيش','egyptian'),'mafiish');assert.equal(P.suggested('مافيش','egyptian'),'mafiish');
assert.equal(P.suggested('بروح','egyptian'),'baruuḥ');assert.equal(P.annotation('بروح','egyptian').origin,'inferred');
assert.equal(P.suggested('بيتي','egyptian'),'beeti');assert.equal(P.annotation('بيتي','egyptian').origin,'inferred');
const make=(id,text,track='egyptian')=>({...D.validate({title:id,text,track}),id});
const mixed=make('mixed-a','هذا كتاب. أنا مش عايز أروح البيت.','mixed');
assert.equal(mixed.track,'literacy');assert.equal(mixed.readingVariety,'mixed');assert.equal(D.exportPackage(mixed).readingVariety,'mixed');
const mr=D.studyRows(mixed);assert.equal(mr[0][0].variety,'msa');assert.equal(mr[0][0].pron,'haadhaa');assert.equal(mr[0][1].variety,'unresolved');assert.equal(mr[0][1].pron,'');assert.equal(mr[1][1].variety,'egyptian');assert.equal(mr[1][2].pron,'ʿaayiz');
let x=D.makeCorrection(mixed,0,1,{variety:'msa',pronunciation:'kitaab',reuse:true});let state=M.fresh();state.imports.push(mixed);state.pronunciationCorrections[x.id]=x.record;
assert.equal(D.studyRows(mixed,0,1,state.pronunciationCorrections)[0][1].pron,'kitaab');
assert.equal(D.studyRows(mixed,0,1,state.pronunciationCorrections)[0][1].origin,'corrected');
const other=make('mixed-b','هذا كتاب.','mixed'); // unresolved variety is intentional until chosen
assert.equal(D.studyRows(other,0,1,state.pronunciationCorrections)[0][1].pron,'');
let typeOnly=D.makeCorrection(other,0,1,{variety:'msa',pronunciation:'',reuse:false});state.pronunciationCorrections[typeOnly.id]=typeOnly.record;
assert.equal(D.studyRows(other,0,1,state.pronunciationCorrections)[0][1].origin,'reused');
const text=make('eg-a','هو كتب رسالة. عندك فكرة؟');let k=D.makeCorrection(text,0,1,{variety:'egyptian',pronunciation:'katab',reuse:true});
state.pronunciationCorrections[k.id]=k.record;
let otherEG=make('eg-b','هو كتب رسالة. دي كتب جديدة.');
assert.equal(D.studyRows(otherEG,0,2,state.pronunciationCorrections)[0][1].pron,'katab');
assert.equal(D.studyRows(otherEG,0,2,state.pronunciationCorrections)[1][1].pron,'');
let conflict=D.makeCorrection(make('eg-c','هو كتب رسالة.'),0,1,{variety:'egyptian',pronunciation:'kutub',reuse:true});state.pronunciationCorrections[conflict.id]=conflict.record;
assert.equal(D.studyRows(otherEG,0,1,state.pronunciationCorrections)[0][1].origin,'conflict');
assert.equal(D.studyRows(text,0,1,state.pronunciationCorrections)[0][1].pron,'katab');
assert.equal(D.studyRows({...text,text:'هي كتب رسالة.'},0,1,state.pronunciationCorrections)[0][1].pron,'');
assert.throws(()=>D.makeCorrection(text,0,1,{variety:'msa',pronunciation:'kataba'}));
const old=M.fresh();delete old.pronunciationCorrections;M.answer(old,{id:'legacy',skill:'legacy'},true,'literacy',Date.now());old.imports.push(make('old','أنا في البيت.'));
let updated=M.safeState(old);assert.equal(updated.answers.legacy.total,1);assert.deepEqual(updated.pronunciationCorrections,{});
let merged=S.mergeLegacy(old,state,M.fresh());assert.equal(merged.answers.legacy.total,1);assert.equal(Object.keys(merged.pronunciationCorrections).length,4);assert.equal(merged.imports.length,2);
assert.deepEqual(M.safeState(JSON.parse(JSON.stringify(merged))).pronunciationCorrections,merged.pronunciationCorrections);
let patch=S.diff(M.safeState(old),merged);let copy=S.apply(M.safeState(old),patch);assert.deepEqual(copy.pronunciationCorrections,merged.pronunciationCorrections);
const stable=structuredClone(merged);delete copy.pronunciationCorrections[k.id];S.apply(stable,S.diff(merged,copy));assert.equal(stable.pronunciationCorrections[k.id],undefined);
assert.throws(()=>M.safeState({...merged,pronunciationCorrections:{'pc-bogus':{word:'test'}}}));
console.log('PASS  Egyptian dictionary, abstention, bounded morphology, pure dialect separation, mixed import, occurrence isolation, context reuse/conflict, correction deletion, backup and simulated sync patch.');
// Evaluation: short source-attested snippets plus authored stress tests. Gold
// readings manually specified independently of the lookup function; common
// citation pronunciations accepted. Some excerpts informed development;
// social posts below were checked after initial dictionary was written.
// No speaker recording, professional review, or population-level accuracy claim.
const samples=[
 {kind:'Dialogue (development-informed)',source:'https://cleolingo.com/egyptian-arabic-conversation-22/',text:'ايه الكلام النهاردة، رايح الجيم امتى؟',gold:['eeh','il-kalaam','in-nahaarda','raayiḥ','il-giim','imta']},
 {kind:'Dialogue (development-informed)',source:'https://cleolingo.com/egyptian-arabic-conversation-22/',text:'غالبا على 4 العصر كده، هتيجي؟',gold:['ghaaliban','ʿala',null,'il-ʿaṣr','kida','hatiigi']},
 {kind:'Dialogue (development-informed)',source:'https://cleolingo.com/egyptian-arabic-conversation-12/',text:'ياسطى انت مبتردش عليا ليه؟؟ بكلمك من الصبح',gold:['ya usṭa','inta','mabitruddish','ʿalayya','leeh',null,'bakallimak','min','iṣ-ṣubḥ']},
 {kind:'Dialogue (development-informed)',source:'https://cleolingo.com/egyptian-arabic-conversation-18/',text:'انا في الطريق اهو داخل على المكتب',gold:['ana','fii','iṭ-ṭariiʾ','ahu','daakhil','ʿala','il-maktab']},
 {kind:'Dialogue (development-informed)',source:'https://cleolingo.com/egyptian-arabic-conversation-18/',text:'طب خلاص انجز علشان هو عايزك ضروري',gold:['ṭab','khalaaṣ','ingiz','ʿashaan','huwwa','ʿayzak','ḍaruuri']},
 {kind:'Public social post (limited holdout)',source:'https://www.reddit.com/r/EgyptianExpats/comments/1lbwlsy/',text:'حد يعرف لو في حد راجع من السعودية على مصر قريب؟',gold:['ḥadd','yiʿraf','law','fii','ḥadd','raagiʿ','min','is-saʿuudiyya','ʿala','maṣr','ʾariib']},
 {kind:'Public social post (limited holdout)',source:'https://www.reddit.com/r/askegypt/comments/1stlw1p/',text:'لكن الفكرة ان مصر بمقارنة بدول تانية فعلا متدنية في حجات كتير',gold:['laakin','il-fikra','inn','maṣr','bimuʾaarna','biduwal','tanya','fiʿlan','mitdanniya','fii','ḥagaat','kitiir']},
 {kind:'Authored stress test',source:'Original',text:'انا بروح الشغل وبعدين هروح البيت. بتكتب جواب وبيكتب رسالة.',gold:['ana','baruuḥ','ish-shughl','wibaʿdeen','haruuḥ','il-beet','bitiktib','gawaab','wibiyiktib','risaala']},
 {kind:'Authored stress test',source:'Original',text:'عندنا كتابي وبيتي وعندك كتابك. أنا ماعرفش فين كتابه.',gold:['ʿandina','kitaabi','wibeeti','wiʿandak','kitaabak','ana','maʿrafsh','feen','kitaabo']},
 {kind:'Authored stress test',source:'Original',text:'هو كتب كتاب. دي كتب. علم مصر جميل.',gold:['huwwa','katab','kitaab','di','kutub','ʿalam','maṣr','gamiil']},
 {kind:'Authored stress test',source:'Original',text:'إنتي عايزة شوية مية؟ ايوه معلش لسه مستنية.',gold:['inti','ʿayza','shuwayya','mayya','aywa','maʿlish','lissa','mistanniyya']},
 {kind:'Authored stress test',source:'Original',text:'بتيجي امتى؟ هتروحوا فين؟ عندها فلوس ومعانا وقت.',gold:['bitiigi','imta','hatruuḥu','feen','ʿandaha','filuus','wimaʿaana','waʾt']}
];
const by={},reports=[];for(const s of samples){
 const r=make('eval',s.text);const words=D.studyRows(r).flat();assert.equal(words.length,s.gold.length,s.text+' '+JSON.stringify(words.map(w=>w.ar)));
 const stats=by[s.kind]||={total:0,recognized:0,auto:0,correct:0,wrong:0,ambiguous:0,unknown:0};const detail=[];
 words.forEach((w,i)=>{const expected=s.gold[i];if(expected===null)return;stats.total++;if(w.candidates.length)stats.recognized++;
 const status=w.pron?(w.pron===expected?'correct':'needs correction'):w.candidates.length?'ambiguous':'unsupported';
 if(w.pron){stats.auto++;if(status==='correct')stats.correct++;else stats.wrong++;}else if(w.candidates.length)stats.ambiguous++;else stats.unknown++;
 detail.push({word:w.ar,expected,actual:w.pron||null,status,origin:w.origin});});
 reports.push({kind:s.kind,source:s.source,text:s.text,detail});
}
fs.writeFileSync(require('path').join(__dirname,'../EGYPTIAN-EVALUATION.json'),JSON.stringify({dictionarySurfaceForms:E.size,groups:by,samples:reports},null,2),'utf8');
console.log(JSON.stringify(by,null,2));for(const s of reports)console.log(s.kind,s.detail.filter(d=>d.status==='needs correction').map(d=>d.word+': '+d.actual+' vs '+d.expected).join('; '));
