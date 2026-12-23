/* Authored pronunciation guides, NOT machine-guessed readings of unvocalized text.
   Common Cairene forms for Egyptian; careful MSA citation form (pause for isolated nouns).
   aa/ee/oo = long vowels; ʿ = ع; ʾ = hamza; ḥ = ح; ṣ/ḍ/ṭ/ẓ = emphatic.
   These are teaching approximations, not professionally reviewed recordings. */
(() => {
'use strict';
const C=window.AcademyContent,B=window.AcademyAlphabet,X=window.AcademyPronunciationExpanded||{};
const literal=[
'baab','bayt','kitaab','qalam','maaʾ','shams','samak','nuur','yad','ʿayn','raʾs','ʾakh','ʾukht','ʾumm','ʾab','madrasah',
'izzay','imta','feen','leeh','dilwaʾti','in-naharda','imbariḥ','bukra','lissa','maʿlesh','wala yihimmak','ʿashaan','ʿashaan kida','tamaam','mish farʾa','ʿala mahlak','fis-sikka','lamma tifḍa','bitaaʿ','aho','ʿala ʾadd il-eed','kabbir dimaaghak','illi faat maat','fil-ʾaakhir','saaʿitha','min wighit naẓari','mish bil-basaaṭa di','khalleena','mabdaʾiyyan','miḥtaageen','ayy gidiid','ʿala ḥasab','mafeesh maaniʿ','ya salaam',
'ayna','mataa','limaadhaa','kayfa','al-aan','ghadan','ams','uriidu','dhahaba','ʿamila','qaraʾa','kataba','suʾaal','jawaab','waaḍiḥ','ṣaʿb','sahl','muʿallim','taqriir','bayaan','aʿlana','afaada','awḍaḥa','nafaa','maṣdar','natiijah','awwaliyy','daliil','iḥtimaal','mustaqill','maʿa dhaalika','binaaʾan ʿalaa','muqaaranah','taḥliil','mawqif','munaaqashah','taṭwiir','baḥth','taqniyyah','ṭaaqah','biiʾah','al-injiil','al-kitaab al-muqaddas','mazmuur','ṣalaah','tawbah','niʿmah','raḥmah','qiyaamah','rajaaʾ','iimaan','kaniisah','qidd iis'.replace(' ',''),'laahuut','maḥabbah'];
const clean=s=>String(s??'').normalize('NFC').replace(/^[\s،؛؟.,:!?«»"'()]+|[\s،؛؟.,:!?«»"'()]+$/g,'');
const bare=s=>clean(s).replace(/[\u064b-\u0652\u0670]/g,'');
const variety=t=>t==='mixed'||t==='unresolved'?null:t==='egyptian'?'egyptian':'msa';
const key=(ar,t)=>variety(t)+'|'+clean(ar);
const glossary=new Map();const vocab={};
for(const v of C.vocab){const idx=Number(v.id.match(/v(\d+)$/)?.[1]);if(literal[idx]){vocab[v.id]=literal[idx];glossary.set(key(v.ar,v.track),literal[idx]);}}
const words={msa:[['بَاب','baab'],['بَيْت','bayt'],['تُوت','tuut'],['ثَوْب','thawb'],['جَمَل','jamal'],['حُبّ','ḥubb'],['خُبْز','khubz'],['دَار','daar'],['ذَهَب','dhahab'],['زَيْت','zayt'],['صَوْت','ṣawt'],['ضَوْء','ḍawʾ'],['طِين','ṭiin'],['ظِلّ','ẓill'],['غُرْفَة','ghurfah'],['فَم','fam'],['لَيْل','layl'],['حَبْل','ḥabl'],['بِنْت','bint'],['بَنَات','banaat'],['نَبَتَ','nabata'],['نَبَات','nabaat'],['تِين','tiin'],['بَيْن','bayn'],['تَابَ','taaba'],['تَاب','taab'],['نَاي','naay'],['تِبْن','tibn'],['نَاب','naab'],['بَاتَ','baata'],['بُنّ','bunn'],['بَيَان','bayaan'],['كِتَاب','kitaab'],['مَكْتَب','maktab'],['دَفْتَر','daftar'],['دَرْس','dars'],['نَجْم','najm'],['قَمَر','qamar'],['مَطَر','maṭar'],['بَحْر','baḥr'],['نَهْر','nahr'],['كَتَبَ','kataba'],['كَتَب','katab'],['شَرِبَ','shariba'],['شَرِب','sharib']],egyptian:[['بَابَا','baaba'],['مَامَا','maama'],['تَمَام','tamaam'],['عَيْش','ʿeesh'],['تُوم','toom'],['بَطَاطِس','baṭaaṭis'],['رَاس','raas'],['سِتّ','sitt'],['كُوبْرِي','kubri'],['فُلُوس','filoos'],['شُغْل','shoghl'],['فِين','feen'],['مِين','meen'],['بَسّ','bass'],['كَمَان','kamaan'],['خَلَاص','khalaaṣ'],['دِلْوَقْتِي','dilwaʾti'],['حِلْو','ḥelw'],['وِحِش','wiḥish'],['رَاح','raaḥ'],['جَاب','gaab'],['شَاف','shaaf'],['قَعَد','ʾaʿad'],['قَفَل','ʾafal']]};
for(const [t,rows] of Object.entries(words))for(const [ar,p] of rows)glossary.set(key(ar,t),p);
// Passage pronunciations must align with each original token. Missing or changed text receives no alignment.
const passages={
 'read-home':[['haadhaa','bayt.'],['al-baytu','kabiir.'],['fii','al-bayti','baabun','wa-kitaab.'],['al-kitaabu','ʿalaa','al-maktab.']],
 'read-class':[['haadhaa','qalamun','wa-haadhaa','kitaab.'],['anaa','aqraʾu','al-kitaab.'],['ad-darsu','sahl.'],['aktubu','kalimatan','fii','ad-daftar.']],
 'eg-read-message':[['izzayyak','ya','Miina?'],['ana','fi','s-sikka,','bass','iṭ-ṭariiʾ','zaḥma','shwayya.'],['mumkin','tibʿatli','il-ʿinwaan','taani?'],['maʿlesh','law','itʾakhkhart','ʿaleek.'],['awwil','ma','awṣal','hakallimak.']]
};
// Preserve punctuation and the original tokens; never infer pronunciation of unseen text.
function sentences(text){return String(text).trim().match(/[^.!؟?\n]+[.!؟?]?|[.!؟?]+/gu)?.map(x=>x.trim()).filter(Boolean)||[];}
function alignment(r){const s=sentences(r.text),orig=C.readings.find(x=>x.id===r.id),p=orig?passages[r.id]:r.pronunciations;if(!Array.isArray(p)||(orig&&orig.text!==r.text)||p.length!==s.length)return null;const rows=s.map((x,i)=>{const tokens=x.split(/\s+/);return Array.isArray(p[i])&&tokens.length===p[i].length&&p[i].every(x=>typeof x==='string'&&x.length<=200)?tokens.map((ar,j)=>({ar,pron:p[i][j]})):null;});return rows.every(Boolean)?rows:null;}
// Additional exact headword guides. Shared spellings are taught in formal citation
// pronunciation here, never assumed to sound the same in Egyptian Arabic.
const headwords=X.headwords||{};
for(const w of B.lexicon){if(headwords[w.id])glossary.set(key(w.ar,w.variety==='egyptian'?'egyptian':'msa'),headwords[w.id]);}
glossary.set(key('هِلَال','msa'),'hilaal');
for(const [id,rows] of Object.entries(X.passages||{}))passages[id]=rows;
const examplePron=(id,i,side=0)=>{const row=X.examples?.[id]?.[i];return row?.split('|')[side]||'';};
const vocabExample=v=>X.vocabExamples?.[Number(v.id?.match(/^(?:literacy|egyptian|msa)-v(\d+)$/)?.[1])]||'';
const exampleIndex=new Map();
for(const l of C.lessons)l.examples.forEach((x,i)=>{for(let j=0;j<(x.length===3?2:1);j++){const p=examplePron(l.id,i,j);if(!p)continue;const k=key(x[j],x.length===3?(j===0?'egyptian':'msa'):l.track);if(!exampleIndex.has(k))exampleIndex.set(k,new Set());exampleIndex.get(k).add(p);}});
const lookup=(ar,t)=>{const k=key(ar,t),examples=exampleIndex.get(k);return glossary.get(k)||(examples?.size===1?[...examples][0]:'');};
// Known curriculum dictionary only: return possible readings rather than invent
// vowels, meanings or dialect equivalents for unknown arbitrary text.
const dict=new Map();
const normalizeWord=s=>clean(s).replace(/[\u064b-\u0652\u0670\u0640]/g,'').replace(/ٱ/g,'ا');
function addDictionary(v){const k=variety(v.track)+'|'+normalizeWord(v.ar);if(!dict.has(k))dict.set(k,[]);const a=dict.get(k);if(!a.some(x=>x.en===v.en&&x.pronunciation===v.pronunciation))a.push(v);}
for(const v of C.vocab)addDictionary({ar:v.ar,en:v.en,track:v.track,root:v.root||'',eg:v.eg||v.msa||'',pronunciation:vocab[v.id]||'',source:'Academy vocabulary'});
for(const w of B.lexicon){const t=w.variety==='egyptian'?'egyptian':'msa';addDictionary({ar:w.ar,en:w.en,track:t,pronunciation:headwords[w.id]||'',source:'Alphabet word library'});}
// Keep the previous authored guides intact. Expanded guides are only available
// in Egyptian mode and never introduce formal case endings.
const oldCandidates=(word,t)=>{const v=variety(t);if(!v)return [];const all=dict.get(v+'|'+normalizeWord(word))||[],exact=all.filter(x=>clean(x.ar)===clean(word));return exact.length?exact:all;};
const egKey=s=>String(s??'').normalize('NFC').replace(/^[^\p{Letter}\p{Mark}]+|[^\p{Letter}\p{Mark}]+$/gu,'').replace(/\u0640/g,'');
const egEntries=word=>window.AcademyEgyptian?.entries.get(egKey(word))||[];
const formalGuide=new Map([['هذا','haadhaa'],['هذه','haadhihi'],['ذلك','dhaalika'],['تلك','tilka'],['الذي','alladhii'],['التي','allatii'],['الذين','alladhiina'],['نحن','naḥnu'],['أنتم','antum'],['إنني','innanii'],['ليس','laysa'],['لم','lam'],['لن','lan'],['سوف','sawfa'],['أين','ayna'],['ماذا','maadhaa'],['كيف','kayfa'],['لماذا','limaadhaa'],['متى','mataa']]);
function candidates(word,t){
 if(t==='mixed'||t==='unresolved')return [];
 if(t!=='egyptian'){const old=oldCandidates(word,t),p=formalGuide.get(egKey(word));return old.length?old:p?[{ar:egKey(word),pronunciation:p,en:'Formal grammatical word',track:'msa',origin:'dictionary',source:'Curated MSA function words'}]:[];}
 const a=egEntries(word);if(a.length)return a;
 // If explicit vowel marks are present, do not silently discard them.
 const old=oldCandidates(word,t);return /[\u064b-\u0652\u0670]/u.test(egKey(word))?old.filter(x=>clean(x.ar)===clean(word)):old;
}
function suggested(word,t){const rows=candidates(word,t),guides=[...new Set(rows.map(x=>x.pronunciation).filter(Boolean))];return guides.length===1?guides[0]:'';}
const formalMarkers=new Set(['هذا','هذه','ذلك','تلك','الذي','التي','الذين','نحن','أنتم','إنني','ليس','لم','لن','سوف','أين','ماذا','كيف','لماذا','متى','غداً','غدا']);
function detect(word){const k=egKey(word),a=egEntries(word);if(a.length&&a.every(x=>x.marker)&&!formalMarkers.has(k))return 'egyptian';if(formalMarkers.has(k)&&formalGuide.has(k)&&!a.some(x=>x.marker))return 'msa';return 'unresolved';}
function annotation(word,t){const rows=candidates(word,t),pron=suggested(word,t);return {pron,candidates:rows,origin:!pron?'unknown':rows.some(x=>x.origin==='validated')?'validated':rows.some(x=>x.origin==='inferred')?'inferred':'dictionary'};}
window.AcademyPronunciation={lookup,vocab,alignment,sentences,clean,bare,variety,headwords,examplePron,vocabExample,candidates,suggested,annotation,detect,egKey,normalizeWord,notation:'aa / ee / oo or ii / uu = long vowels; ḥ = ح, ʾ = hamza, ʿ = ع; dotted consonants are emphatic. MSA headwords are usually given in pause form; Egyptian guides reflect common Cairene speech. Dictionary matches are possibilities, not context-aware readings.'};
})();
