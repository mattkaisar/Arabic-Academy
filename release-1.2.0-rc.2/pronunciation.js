/* Authored pronunciation guides, NOT machine-guessed readings of unvocalized text.
   Common Cairene forms for Egyptian; careful MSA citation form (pause for isolated nouns).
   aa/ee/oo = long vowels; ʿ = ع; ʾ = hamza; ḥ = ح; ṣ/ḍ/ṭ/ẓ = emphatic.
   These are teaching approximations, not professionally reviewed recordings. */
(() => {
'use strict';
const C=window.AcademyContent;
const literal=[
'baab','bayt','kitaab','qalam','maaʾ','shams','samak','nuur','yad','ʿayn','raʾs','ʾakh','ʾukht','ʾumm','ʾab','madrasah',
'izzay','imta','feen','leeh','dilwaʾti','in-naharda','imbariḥ','bukra','lissa','maʿlesh','wala yihimmak','ʿashaan','ʿashaan kida','tamaam','mish farʾa','ʿala mahlak','fis-sikka','lamma tifḍa','bitaaʿ','aho','ʿala ʾadd il-eed','kabbir dimaaghak','illi faat maat','fil-ʾaakhir','saaʿitha','min wighit naẓari','mish bil-basaaṭa di','khalleena','mabdaʾiyyan','miḥtaageen','ayy gidiid','ʿala ḥasab','mafeesh maaniʿ','ya salaam',
'ayna','mataa','limaadhaa','kayfa','al-aan','ghadan','ams','uriidu','dhahaba','ʿamila','qaraʾa','kataba','suʾaal','jawaab','waaḍiḥ','ṣaʿb','sahl','muʿallim','taqriir','bayaan','aʿlana','afaada','awḍaḥa','nafaa','maṣdar','natiijah','awwaliyy','daliil','iḥtimaal','mustaqill','maʿa dhaalika','binaaʾan ʿalaa','muqaaranah','taḥliil','mawqif','munaaqashah','taṭwiir','baḥth','taqniyyah','ṭaaqah','biiʾah','al-injiil','al-kitaab al-muqaddas','mazmuur','ṣalaah','tawbah','niʿmah','raḥmah','qiyaamah','rajaaʾ','iimaan','kaniisah','qidd iis'.replace(' ',''),'laahuut','maḥabbah'];
const clean=s=>String(s??'').normalize('NFC').replace(/^[\s،؛؟.!«»"'()]+|[\s،؛؟.!«»"'()]+$/g,'');
const bare=s=>clean(s).replace(/[\u064b-\u0652\u0670]/g,'');
const variety=t=>t==='egyptian'?'egyptian':'msa';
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
const lookup=(ar,t)=>glossary.get(key(ar,t))||'';
window.AcademyPronunciation={lookup,vocab,alignment,sentences,clean,bare,variety,notation:'aa / ee / oo or ii / uu = long vowels; ʿ = ع, ʾ = hamza, ḥ = ح; dotted consonants are emphatic. MSA words are usually given in pause form; Egyptian guides reflect common Cairene speech.'};
})();
