/* Small, portable study packages. No network extraction, automated translation, or OCR. */
(() => {
'use strict';
const categories=['Personal texts','Everyday conversations','Egyptian Arabic','News and current affairs','Bible and church','Theology','History','Literature','Science and technology','Social media'];
const levels=['Unspecified','Starter','Beginner','Intermediate','Advanced'];
const str=(v,max,label)=>{if(v==null)return '';if(typeof v!=='string'||v.length>max)throw Error(label+' must be text of at most '+max+' characters.');return v;};
function validate(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Expected a reading object.');
 const title=str(input.title,120,'Title').trim(),text=str(input.text,100000,'Arabic text'),track=input.track||'msa';
 if(!title||!text.trim()||!/[\u0600-\u06FF]/.test(text))throw Error('Enter a title and Arabic text.');
 if(!['literacy','msa','egyptian'].includes(track))throw Error('Choose a valid Arabic variety.');
 const category=input.category||'Personal texts',level=input.level||'Unspecified';if(!categories.includes(category)||!levels.includes(level))throw Error('Choose a supported category and level.');
 const result={title,text,track,category,level,source:str(input.source,500,'Source'),author:str(input.author,150,'Author'),translation:str(input.translation,100000,'Translation'),personalNote:str(input.personalNote,10000,'Notes'),linguisticStatus:input.linguisticStatus==='reviewed-by-me'?'reviewed-by-me':'unreviewed'};
 if(input.pronunciations!=null){const p=input.pronunciations,s=window.AcademyPronunciation.sentences(text);if(!Array.isArray(p)||p.length!==s.length||p.length>2000)throw Error('Pronunciation rows must match the number of sentences.');result.pronunciations=p.map((row,i)=>{const words=s[i].split(/\s+/);if(!Array.isArray(row)||row.length!==words.length)throw Error('Pronunciation row '+(i+1)+' needs '+words.length+' entries.');return row.map(v=>str(v,200,'Word pronunciation'));});}
 if(input.gloss!=null){if(!Array.isArray(input.gloss)||input.gloss.length>500)throw Error('Glossary must contain no more than 500 entries.');result.gloss=input.gloss.map(g=>{if(!g||typeof g!=='object')throw Error('Invalid glossary item.');const ar=str(g.ar,250,'Gloss word'),en=str(g.en,1000,'Gloss meaning');if(!ar.trim()||!en.trim())throw Error('Provide Arabic and English for each glossary item.');return {ar,en,pronunciation:str(g.pronunciation,200,'Word pronunciation'),root:str(g.root,100,'Root'),eg:str(g.eg,250,'Other Arabic equivalent'),note:str(g.note,1000,'Grammar note')};});}
 if(JSON.stringify(result).length>500000)throw Error('Study package exceeds the size limit. Split it into smaller readings.');return result;
}
function exportPackage(r){return {format:'arabic-academy-reading-v1',...validate(r)};}
window.AcademyReadingStudio={categories,levels,validate,exportPackage};
})();
