/* Small, portable study packages. No network extraction, automated translation, or OCR. */
(() => {
'use strict';
const categories=['Personal texts','Everyday conversations','Egyptian Arabic','News and current affairs','Bible and church','Theology','History','Literature','Science and technology','Social media'];
const levels=['Unspecified','Starter','Beginner','Intermediate','Advanced'];
const str=(v,max,label)=>{if(v==null)return '';if(typeof v!=='string'||v.length>max)throw Error(label+' must be text of at most '+max+' characters.');return v;};
function validate(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Expected a reading object.');
 const title=str(input.title,120,'Title').trim(),text=str(input.text,100000,'Arabic text'),selected=input.readingVariety==='mixed'?'mixed':input.track||'msa',track=selected==='mixed'?'literacy':selected;
 if(!title||!text.trim()||!/[\u0621-\u064a]/.test(text))throw Error('Enter a title and Arabic text.');
 if(!['literacy','msa','egyptian'].includes(track))throw Error('Choose a valid Arabic variety.');
 const category=input.category||'Personal texts',level=input.level||'Unspecified';if(!categories.includes(category)||!levels.includes(level))throw Error('Choose a supported category and level.');
 const result={title,text,track,...(selected==='mixed'?{readingVariety:'mixed'}:{}),category,level,source:str(input.source,500,'Source'),author:str(input.author,150,'Author'),translation:str(input.translation,100000,'Translation'),personalNote:str(input.personalNote,10000,'Notes'),linguisticStatus:input.linguisticStatus==='reviewed-by-me'?'reviewed-by-me':'unreviewed'};
 if(input.pronunciations!=null){const p=input.pronunciations,s=window.AcademyPronunciation.sentences(text);if(!Array.isArray(p)||p.length!==s.length||p.length>2000)throw Error('Pronunciation rows must match the number of sentences.');result.pronunciations=p.map((row,i)=>{const words=s[i].split(/\s+/);if(!Array.isArray(row)||row.length!==words.length)throw Error('Pronunciation row '+(i+1)+' needs '+words.length+' entries.');return row.map(v=>str(v,200,'Word pronunciation'));});}
 if(input.gloss!=null){if(!Array.isArray(input.gloss)||input.gloss.length>500)throw Error('Glossary must contain no more than 500 entries.');result.gloss=input.gloss.map(g=>{if(!g||typeof g!=='object')throw Error('Invalid glossary item.');const ar=str(g.ar,250,'Gloss word'),en=str(g.en,1000,'Gloss meaning');if(!ar.trim()||!en.trim())throw Error('Provide Arabic and English for each glossary item.');return {ar,en,pronunciation:str(g.pronunciation,200,'Word pronunciation'),root:str(g.root,100,'Root'),eg:str(g.eg,250,'Other Arabic equivalent'),note:str(g.note,1000,'Grammar note')};});}
 if(input.comprehension!=null){if(!Array.isArray(input.comprehension)||input.comprehension.length>40)throw Error('Comprehension must have at most 40 questions.');result.comprehension=input.comprehension.map((q,i)=>{if(!q||typeof q!=='object')throw Error('Invalid comprehension question.');const prompt=str(q.prompt,500,'Question').trim(),answer=str(q.answer,500,'Answer').trim(),explanation=str(q.explanation,1000,'Explanation').trim();if(!Array.isArray(q.options)||q.options.length<2||q.options.length>4)throw Error('Question '+(i+1)+' needs 2–4 options.');const options=q.options.map(x=>str(x,500,'Option').trim());if(!prompt||!answer||!explanation||options.some(x=>!x)||new Set(options).size!==options.length||!options.includes(answer))throw Error('Question '+(i+1)+' needs an explanation, distinct options, and an exact answer among them.');return {prompt,answer,options,explanation};});}
 if(JSON.stringify(result).length>500000)throw Error('Study package exceeds the size limit. Split it into smaller readings.');return result;
}
function exportPackage(r){return {format:'arabic-academy-reading-v1',...validate(r)};}
const P=window.AcademyPronunciation;
const tokens=text=>P.sentences(text).map(s=>s.split(/\s+/));
function glossMatches(row,i,gloss){const word=P.normalizeWord(row[i]);if(!word)return [];return (gloss||[]).map((g,j)=>{const a=P.normalizeWord(g.ar).split(/\s+/);if(a.length===1){if(word===a[0])return {index:j,kind:'exact form'};if(word==='ال'+a[0])return {index:j,kind:'related glossary form (definite article)'};return null;}for(let start=Math.max(0,i-a.length+1);start<=i&&start+a.length<=row.length;start++)if(a.every((w,k)=>P.normalizeWord(row[start+k])===w))return {index:j,kind:'phrase'};return null;}).filter(Boolean);}
const readingVariety=r=>r.readingVariety==='mixed'||r.track==='mixed'?'mixed':r.track;
const baseVariety=r=>readingVariety(r)==='egyptian'?'egyptian':readingVariety(r)==='mixed'?'mixed':'msa';
const fingerprint=r=>hash(r.text)+'-'+r.text.length;
const contextKey=(row,j)=>JSON.stringify([P.egKey(row[j-1]||''),P.egKey(row[j]),P.egKey(row[j+1]||'')]);
const correctionId=(r,i,j)=>'pc-'+hash(r.id+'|'+fingerprint(r)+'|'+i+'|'+j)+'-'+i+'-'+j;
function makeCorrection(r,i,j,fields){
 const row=tokens(r.text)[i];if(!row?.[j]||!/[\u0621-\u064a]/u.test(row[j]))throw Error('Select an Arabic word.');
 const variety=fields.variety;if(!['egyptian','msa','unresolved'].includes(variety)||baseVariety(r)!=='mixed'&&variety!==baseVariety(r))throw Error('Choose the reading variety (or Mixed Arabic when editing the text).');
 const pron=str(fields.pronunciation,200,'Pronunciation').trim();if(P.egKey(row[j]).length>250||contextKey(row,j).length>800)throw Error('This token/context is too long to save safely.');
 if(variety==='unresolved'&&pron)throw Error('Choose Egyptian or MSA before saving a pronunciation.');
 return {id:correctionId(r,i,j),record:{readingId:r.id,fingerprint:fingerprint(r),i,j,word:P.egKey(row[j]),context:contextKey(row,j),variety,pron,reuse:!!pron&&!!fields.reuse&&!!(row[j-1]||row[j+1])}};
}
function studyRows(r,start=0,count=Infinity,corrections={}){
 const rows=tokens(r.text),aligned=P.alignment(r),authored=window.AcademyContent.readings.some(x=>x.id===r.id&&x.text===r.text),base=baseVariety(r),fp=fingerprint(r);
 const reusable=new Map();
 for(const rec of Object.values(corrections||{}))if(rec.reuse&&rec.pron){const k=rec.variety+'|'+rec.context;if(!reusable.has(k))reusable.set(k,new Set());reusable.get(k).add(rec.pron);}
 return rows.slice(start,start+count).map((row,k)=>row.map((ar,j)=>{
  const i=start+k,ctx=contextKey(row,j),found=corrections[correctionId(r,i,j)],rec=found&&found.readingId===r.id&&found.fingerprint===fp&&found.i===i&&found.j===j&&found.context===ctx&&found.word===P.egKey(ar)&&(base==='mixed'||found.variety===base)?found:null,
  t=rec?.variety||(base==='mixed'?P.detect(ar):base), supplied=aligned?.[i]?.[j]?.pron||'', matches=glossMatches(row,j,r.gloss),single=matches.filter(m=>m.kind==='exact form'), gp=single.length===1?r.gloss[single[0].index].pronunciation||'':'',a=P.annotation(ar,t),saved=reusable.get(t+'|'+ctx),isWord=/[\u0621-\u064a]/u.test(ar);
  // Mixed packages have no per-token variety attribution. Keep their original
  // rows in storage/export, but do not auto-apply them to any mixed word.
  const suppliedSafe=base!=='mixed'&&t===base;
  let pron='',origin='unknown';
  if(!isWord)origin='punctuation';
  else if(rec?.pron){pron=rec.pron;origin='corrected';}
  else if(t==='unresolved'){}
  else if(suppliedSafe&&supplied){pron=supplied;origin=authored?'authored':'supplied';}
  else if(saved?.size===1){pron=[...saved][0];origin='reused';}
  else if(saved?.size>1){origin='conflict';}
  else if(suppliedSafe&&gp){pron=gp;origin='glossary';}
  else {pron=a.pron;origin=a.origin;}
  return {ar,pron,origin,matches,candidates:a.candidates,variety:t,manualVariety:!!rec,correction:rec||null};
 }));
}
// Editing an occurrence never changes the Arabic text or the other pronunciations.
function editWord(r,i,j,fields){const rows=tokens(r.text);if(!rows[i]?.[j])throw Error('This word is no longer in the reading.');const ar=P.clean(rows[i][j]);if(!/[\u0621-\u064a]/u.test(ar))throw Error('Select an Arabic word.');const current=P.alignment(r);const pronunciations=rows.map((row,k)=>row.map((_,n)=>current?.[k]?.[n]?.pron||''));if(!fields.keepPronunciation)pronunciations[i][j]=str(fields.pronunciation,200,'Pronunciation').trim();const gloss=(r.gloss||[]).slice();const en=str(fields.en,1000,'Meaning').trim();if(en){const item={ar,en,pronunciation:pronunciations[i][j],root:str(fields.root,100,'Root'),eg:str(fields.eg,250,'Other variety'),note:str(fields.note,1000,'Word note')};let idx=gloss.findIndex(g=>P.clean(g.ar)===ar&&g.en.trim().toLowerCase()===en.toLowerCase());if(idx<0&&Number.isInteger(fields.glossIndex)&&gloss[fields.glossIndex]&&P.normalizeWord(gloss[fields.glossIndex].ar)===P.normalizeWord(ar))idx=fields.glossIndex;if(fields.keepPronunciation)item.pronunciation=idx>=0?gloss[idx].pronunciation||'':'';if(idx>=0)gloss[idx]=item;else gloss.push(item);}
return validate({...r,...(!fields.keepPronunciation||r.pronunciations?{pronunciations}:{}),gloss,linguisticStatus:'unreviewed'});}
// Stable content-derived IDs: edited questions get a new ID; existing progress remains.
function hash(s){let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
function practice(r){if(r.linguisticStatus!=='reviewed-by-me')return [];const base='personal-reading-'+r.id+'-',out=[],seen=new Set(),rowStrings=tokens(r.text).map(row=>' '+row.map(P.normalizeWord).join(' ')+' '),gloss=(r.gloss||[]).filter(g=>{const k=P.normalizeWord(g.ar);return g.en.trim()&&k&&rowStrings.some(row=>row.includes(' '+k+' ')||row.includes(' ال'+k+' '));});const byWord=new Map();for(const g of gloss){const k=P.normalizeWord(g.ar);if(!byWord.has(k))byWord.set(k,[]);byWord.get(k).push(g);}
const add=q=>{const id=base+hash(JSON.stringify(q));if(!seen.has(id)){seen.add(id);out.push({...q,id,skill:base+hash(q.prompt+' '+(q.display||'')),type:'choice',media:q.display||'',explain:q.explanation,track:r.track,source:r.id});}};
// Vocabulary tasks use reviewed meanings, not automatically guessed translations.
const meanings=[...new Set(gloss.map(g=>g.en.trim()))];for(const list of byWord.values()){const answers=[...new Set(list.map(g=>g.en.trim()))];if(answers.length!==1||meanings.length<2)continue;const g=list[0],answer=answers[0];add({prompt:'What does this word mean in your reviewed reading glossary?',display:g.ar,answer,options:[answer,...meanings.filter(x=>x!==answer).slice(0,3)],explanation:g.ar+' — '+answer+'. '+(g.note||'Review the word in its original reading.').trim()});if(out.length>=30)break;}
for(const q of r.comprehension||[])add(q);return out;}
function studyRequest(r){const data=validate(r);const rows=tokens(data.text);if(rows.length>2000||data.text.length>15000)throw Error('For assisted annotation, use a shorter passage (up to 15,000 characters).');return 'Help me study the Arabic text below as a heritage Egyptian Arabic speaker learning to read. Return only a valid JSON object in the Arabic Academy format shown below. Keep title, text, track and metadata EXACTLY unchanged. Do not fabricate translation, pronunciation, Qur’an/Bible citations or grammar. Use common Cairene pronunciation for egyptian, careful formal Arabic for msa or literacy. For mixed, leave ambiguous words blank; word-level dialect and pronunciation should be confirmed in the Reader. Use aa/ii/uu, ʿ for ayn, ʾ for hamza, ḥ/ṣ/ḍ/ṭ/ẓ; leave uncertain pronunciation entries blank. For pronunciations, use exactly one array per supplied sentence and one string per whitespace token; preserve order. Provide a faithful English translation, a small useful glossary of actual words/phrases, and 3–6 passage-supported comprehension questions with distinct options, one exact answer, and explanation. Do not mark the package reviewed. A learner must check the output.\n\nSentence tokens (original order):\n'+JSON.stringify(rows)+'\n\nJSON template:\n'+JSON.stringify({format:'arabic-academy-reading-v1',...data,linguisticStatus:'unreviewed',pronunciations:rows.map(row=>row.map(()=>'')),gloss:[{ar:'',en:'',pronunciation:'',root:'',eg:'',note:''}],comprehension:[{prompt:'',answer:'',options:[],explanation:''}]},null,2);}
window.AcademyReadingStudio={categories,levels,validate,exportPackage,tokens,studyRows,editWord,practice,studyRequest,readingVariety,baseVariety,makeCorrection,correctionId};
})();
