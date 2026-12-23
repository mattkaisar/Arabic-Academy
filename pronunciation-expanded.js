/* Authored teaching readings. Latin double vowels, ʿ (ayn), ʾ (hamza),
   ḥ/ṣ/ḍ/ṭ/ẓ distinguish consonants; Egyptian entries reflect common Cairene speech.
   Formal headwords use citation/pause forms; contextual passages include selected
   grammatical endings. These are instructional approximations, not expert validation. */
(() => {
'use strict';
const C=window.AcademyContent,B=window.AcademyAlphabet;
const heads=`باب|baab
بيت|bayt
بنت|bint
نبات|nabaat
تين|tiin
بيان|bayaan
توت|tuut
بن|bunn
تبن|tabn
بنات|banaat
ناب|naab
بات|baat
نبت|nabat
بين|bayn
تاب|taab
ناي|naay
كتاب|kitaab
كاتب|kaatib
كتب|kutub
مكتب|maktab
قلم|qalam
دفتر|daftar
درس|dars
فصل|faṣl
بحر|baḥr
نهر|nahr
جبل|jabal
شمس|shams
قمر|qamar
نجم|najm
ليل|layl
نهار|nahaar
صبح|ṣubḥ
يوم|yawm
وقت|waqt
شهر|shahr
نور|nuur
ظل|ẓill
ظلام|ẓalaam
ريح|riiḥ
مطر|maṭar
ثلج|thalj
برد|bard
حر|ḥarr
ورد|ward
ورق|waraq
شجر|shajar
زرع|zarʿ
تفاح|tuffaaḥ
موز|mawz
عنب|ʿinab
بلح|balaḥ
خبز|khubz
لبن|laban
حليب|ḥaliib
جبن|jubn
عسل|ʿasal
سكر|sukkar
ملح|milḥ
زيت|zayt
خل|khall
سمك|samak
لحم|laḥm
فول|fuul
عدس|ʿadas
بصل|baṣal
ثوم|thuum
خيار|khiyaar
جزر|jazar
طماطم|ṭamaaṭim
عصير|ʿaṣiir
شاي|shaay
كوب|kuub
طبق|ṭabaq
سكين|sikkiin
يد|yad
عين|ʿayn
فم|fam
سن|sinn
ذراع|dhiraaʿ
رجل|rijl
قلب|qalb
دم|dam
وجه|wajh
شعر|shaʿr
جلد|jild
بطن|baṭn
ظهر|ẓahr
ولد|walad
طفل|ṭifl
جد|jadd
عم|ʿamm
خال|khaal
صاحب|ṣaaḥib
صديق|ṣadiiq
جار|jaar
ناس|naas
شخص|shakhṣ
حب|ḥubb
فرح|faraḥ
حزن|ḥuzn
سلام|salaam
شكر|shukr
صبر|ṣabr
حق|ḥaqq
رب|rabb
روح|ruuḥ
ملاك|malaak
كلام|kalaam
عربي|ʿarabiyy
بلد|balad
مصر|miṣr
شارع|shaariʿ
طريق|ṭariiq
جسر|jisr
قطار|qiṭaar
مترو|mitruu
سوق|suuq
محل|maḥall
مال|maal
سعر|siʿr
عمل|ʿamal
معلم|muʿallim
طالب|ṭaalib
مهندس|muhandis
طبيب|ṭabiib
دكتور|duktuur
هنا|hunaa
هناك|hunaak
من|min
مع|maʿa
في|fii
حالا|ḥaalan
بعد|baʿd
قبل|qabl
كل|kull
بعض|baʿḍ
كبير|kabiir
صغير|ṣaghiir
جميل|jamiil
جديد|jadiid
قديم|qadiim
قريب|qariib
بعيد|baʿiid
طويل|ṭawiil
قصير|qaṣiir
سهل|sahl
صعب|ṣaʿb
نظيف|naẓiif
سريع|sariiʿ
سمع|samiʿ
فهم|fahim
عرف|ʿaraf
دخل|dakhal
خرج|kharaj
نام|naam
قام|qaam
جلس|jalas
لعب|laʿib
طلب|ṭalab
قال|qaal
رد|radd
وصل|waṣal
فتح|fataḥ
حمل|ḥamal
حفظ|ḥafiẓ
نجح|najaḥ
تعلم|taʿallam
سافر|saafar
رجع|rajaʿ
سكن|sakan
شرب|sharib
طبخ|ṭabakh
غسل|ghasal
رسم|rasam
شكل|shakl
لون|lawn
حرف|ḥarf
رقم|raqm
بحث|baḥth
علم|ʿilm
فكر|fikr
حاسوب|ḥaasuub
حساب|ḥisaab
لماذا|limaadhaa
كيف|kayfa
غدا|ghadan
ذهب|dhahaba
جواب|jawaab
واضح|waaḍiḥ
تقرير|taqriir
مصدر|maṣdar
دليل|daliil
احتمال|iḥtimaal
مستقل|mustaqill
تحليل|taḥliil
موقف|mawqif
تطوير|taṭwiir
مزمور|mazmuur
قديس|qiddiis
لاهوت|laahuut`;
const egHeads=`بابا|baaba
ماما|maama
تمام|tamaam
عيش|ʿeesh
توم|toom
بطاطس|baṭaaṭis
راس|raas
ست|sitt
كوبري|kubri
فلوس|filuus
شغل|shoghl
فين|feen
مين|meen
بس|bass
كمان|kamaan
خلاص|khalaaṣ
دلوقتي|dilwaʾti
حلو|ḥelw
وحش|wiḥish
راح|raaḥ
جاب|gaab
شاف|shaaf
قعد|ʾaʿad
قفل|ʾafal
مشي|mishi
ليه|leeh
النهارده|in-naharda
لسه|lissa
معلش|maʿlesh
عشان|ʿashaan
بتاع|bitaaʿ
ساعتها|saaʿitha
خلينا|khalleena
محتاجين|miḥtaagiin`;
const parse=s=>Object.fromEntries(s.split('\n').map(x=>x.split('|')));
const h=parse(heads),eg=parse(egHeads),headwords={};
for(const w of B.lexicon){const p=(w.variety==='egyptian'?eg:h)[B.bare(w.ar)];if(p)headwords[w.id]=p;}
// One row per sentence and one item per whitespace token. Exact text and counts checked by tests.
const rawPassages={
 'eg-read-story':`kont faaker inn il-igtimaaʿ yoom il-khamiis laakin ṭiliʿ yoom il-arbaʿ
awwil ma ʿireft ittiṣalt biṣaaḥbi wisharaḥt lu illi ḥaṣal
ʾaal li wala yihimmak lissa fii waʾt
fi l-aakhir liḥiʾt il-igtimaaʿ witʿallimt inni laazim atʾakkid min il-mawaaʿiid ʾabliha biyoom`,
 'eg-read-work':`boṣṣ ana shaayif inn il-fikra kuwayyisa bass laazim naakhod baalna min it-taklifa wil-waʾt
min naaḥya il-mashruuʿ mumkin yiwaffar ʿaleena maghuud baʿdeen wimin naaḥya tanya tanfiizu dilwaʾti hayiḥtaag naas aktar
khalleena nittifiʾ mabdaʾiyyan ʿala khoṭṭa ṣughayyara winigarrabha ʾabl ma niʾarrar niwassaʿ ish-shoghl`,
 'msa-read-day':`yastayqiẓu Miinaa mubakkiraa
yadhhabu ilaa al-maktabati wa-yaqraʾu kitaabaa
baʿda dhaalika yaktubu mulakhkhaṣan qaṣiiraa
fii al-masaaʾi yataḥaddathu maʿa ṣadiiqihi ʿammaa qaraʾah`,
 'msa-read-news':`aʿlana majlisu al-madiinati fii bayaanin tadriibiyyin ʿan khuṭṭatin litaḥsiini khidmati al-ḥaafilaat
wa-awḍaḥa al-bayaanu anna al-khuṭṭata satujarrabu awwalan fii ʿadadin maḥduudin min al-aḥyaaʾ
wa-lam yuḥaddid al-majlisu mawʿidan nihaaʾiyyan littawassuʿ idh sataʿtamidu al-khuṭuwaatu at-taaliyatu ʿalaa nataaʾiji at-tajribah`,
 'msa-read-science':`ʿindamaa yuṣammimu al-muhandisu jihaazan jadiidan yaḥtaaju ilaa ikhtibaari adaaʾihi fii ẓuruufin mukhtalifah
qad yanjaḥu an-namuudhaju al-awwaliyyu fii al-mukhtabar laakinnahu yuwaajihu mushkilaatin ʿinda istikhdaamihi ʿamaliyyan
lidhaalika tusajjalu an-nataaʾiju wa-turaajaʿu al-iftiraaḍaat thumma yuʿaddalu at-taṣmiimu binaaʾan ʿalaa al-mulaaḥaẓaat`,
 'msa-read-history':`laa takfii riwaayatun waaḥidatun lifahmi ḥadathin taariikhiyyin muʿaqqad
faqad yaṣifu shaahidaani al-ḥadatha nafsahu min zaawiyatayni mukhtalifatayni wa-qad yaʿtamidu kullun minhumaa ʿalaa maʿluumaatin maḥduudah
wa-min hunaa taʾtii ahammiyyatu muqaaranati al-maṣaadir wa-l-intibaahu ilaa zamaani kitaabatihaa wa-l-gharaḍu minhaa
wa-laa yaʿnii ikhtilaafu ar-riwaayaati biḍ-ḍaruurati anna iḥdaahaa baaṭilatun bil-kaamil`,
 'msa-read-church':`yastamiʿu al-muṣalluuna ilaa qiraaʾati al-injiili fii al-kaniisah
wa-qad yuwaajihu al-qaariʾu al-jadiidu kalimaatin laa yastakhdimuhaa fii al-ḥadiithi al-yawmiyy
yastaṭiiʿu an yaqraʾa an-naṣṣa marratan ukhraa fii al-bayt wa-an yudawwina al-kalimaati al-mutakarrirah thumma yabḥatha ʿan maʿnaahaa fii siyaaqihaa
wa-yusaaʿiduhu dhaalika ʿalaa fahmi al-qiraaʾati tadriijiyyaa`,
 'msa-read-literature':`ḥiina infataḥa al-baabu ʿalaa ḍawʾi aṣ-ṣabaaḥ khuyyila ilayhi anna al-madiinata qad taʿallamat aṣ-ṣamta laylatan waaḥidatan ʿalaa al-aqall
lam yakun fii ash-shaariʿi siwaa khuṭuwaatin mutabaaʿidah wa-ṣawtu baaʾiʿin yunaadii min baʿiid
wa-maʿa dhaalika kaana yashʿuru bi-anna waraaʾa haadhaa al-huduuʾi ḥayaatan kaamilatan tantaẓiru an tastayqiẓ`,
 'msa-read-theology':`ḥiina yaqraʾu al-marʾu naṣṣan laahuutiyyan qad yajidu anna lil-kalimati al-waaḥidati maʿnan lughawiyyan ʿaamman wa-istiʿmaalan iṣṭilaaḥiyyan khaaṣṣaa
wa-laa budda min at-tamyiizi baynahumaa li-anna fahma al-mufradati khaarija siyaaqihaa qad yuʾaddii ilaa fahmin ghayri daqiiqin lil-fikrah
wa-min al-mufiidi ar-rujuuʿu ilaa sharḥin mawthuuqin wa-laa siyyamaa ʿindamaa yattaṣilu an-naṣṣu bimafhuumin dhii taariikhin ṭawiilin min an-niqaash`,
 'bible-john-1':`fii al-badʾi kaana al-kalimatu wa-l-kalimatu kaana ʿinda allaahi wa-kaana al-kalimatu allaah
haadhaa kaana fii al-badʾi ʿinda allaah`,
 'bible-psalm-23':`ar-rabbu raaʿiyya falaa yuʿwizunii shayʾ
fii maraaʿin khuḍrin yurbiḍunii
ilaa miyaahi ar-raaḥati yuuridunii`,
 'bible-matthew-5':`antum nuuru al-ʿaalam
laa yumkinu an tukhfaa madiinatun mawḍuuʿatun ʿalaa jabal`
};
const passages=Object.fromEntries(Object.entries(rawPassages).map(([k,v])=>[k,v.split('\n').map(s=>s.split(' '))]));
// Each item corresponds to an existing lesson example, not an inferred reading.
const examples={
joins:['baab','kitaab','madrasah','nuur'],
numbers:['ṣifr','waaḥid','ithnaan','thalaathah','arbaʿah','khamsah','sittah','sabʿah','thamaaniyah','tisʿah'],
keyboard:['baaʾ yaaʾ taaʾ','bayt','ayna al-bayt'],
'short-vowels':['ba','bi','bu','kataba','kutub'],
'long-vowels':['baab','kabiir','nuur','samak'],
'sukun-shadda':['bayt','ḥubb','muʿallim','maktab'],
tanween:['kitaabun','kitaabin','kitaaban','madrasatan'],
spelling:['ab','ilaa','suʾaal','madrasah','ʿalaa','aamana'],
'first-reading':['bayt','maaʾ','kitaab','akl','baab','shams'],
'eg-script':['izzayyak|kayfa ḥaaluk','ana ʿaayiz aruuḥ il-beet|uriidu an adh-haba ilaa al-bayt','dilwaʾti|al-aan','bukra|ghadan','mayya|maaʾ'],
'eg-questions':['inta raayiḥ feen|ilaa ayna anta dhaahib','ḥaṣal eeh|maadhaa ḥadath','maʿlesh itʾakhkhart ʿaleek|aasif taʾakhkhartu ʿalayk','maashi nitkallim baʿdeen|ḥasanan sanataḥaddathu laaḥiqaa'],
'eg-verbs':['baruuḥ ish-shoghl kull yoom|adh-habu ilaa al-ʿamali kulla yawm','mish faahim|laa afham','ma roḥtish imbariḥ|lam adh-hab ams','hakallimak bukra|sa-attaṣilu bika ghadaa'],
'eg-messages':['mumkin tibʿatli il-ʿinwaan lamma tifḍa|hal yumkinuka an tursila ilayya al-ʿunwaana ʿindamaa tatafarragh','tamaam shukran giddan|ḥasanan shukran jaziilan','ana fi s-sikka|anaa fii aṭ-ṭariiq','khalleena niʾaggilha libukra|linuʾajjilhaa ilaa al-ghad'],
'eg-idioms':['ʿala ʾadd il-eed|fii ḥuduudi al-imkaanaat','kabbir dimaaghak|laa tushghil baalak','eed waaḥda ma tsaʾʾafsh|laa yastaṭiiʿu al-fardu waḥdahu injaaza kulla shayʾ','illi faat maat|daʿ maa maḍaa yamḍii','ya khabar abyaḍ|yaa lad-dahshah'],
'eg-story':['il-awwil iftakart inn il-miiʿaad is-saaʿa tisʿa|fii al-bidaayati ẓanantu anna al-mawʿida fii at-taasiʿah','baʿdeen iktashaft inni ghalṭaan|thumma iktashaftu annanii mukhṭiʾ','ʿashaan kida ittiṣalt biihum|lidhaalika ittaṣaltu bihim','fi l-aakhir il-mawḍuuʿ itḥall|fii an-nihaayati ḥullati al-mushkilah'],
'eg-discussion':['min wighit naẓari il-ḥall da ʿamali|min wijhati naẓarii haadhaa al-ḥallu ʿamaliyy','faahim ʾaṣdak bass fii nuʾṭa tanya|afhamu qaṣdaka laakinna hunaaka nuqṭatan ukhraa','il-mawḍuuʿ mish bil-basaaṭa di|al-amru laysa bihaadhihi al-basaaṭah','khalleena niboṣṣ lil-mawḍuuʿ min naaḥya tanya|linanẓur ilaa al-mawḍuuʿi min zaawiyatin ukhraa'],
'eg-work':['khalleeni atʾakkid min it-tafaaṣiil il-awwil|daʿnii ataḥaqqaq min at-tafaaṣiili awwalaa','ittafaʾna ʿala l-miiʿaad da mabdaʾiyyan|ittafaqnaa mabdaʾiyyan ʿalaa haadhaa al-mawʿid','fii mushkila miḥtaaga ḥall|hunaaka mushkilatun taḥtaaju ilaa ḥall','haballaghak bi-ayy gidiid|sa-uballighuka bi-ayyi mustajaddaat'],
'eg-register':['ya salaam|yaa lar-rawʿah','da kalaam kibiir|haadhaa qawlun muhimm','mumkin niwaḍḍaḥ in-nuʾṭa di|hal yumkinunaa tawḍiiḥu haadhihi an-nuqṭah'],
'msa-bridge':['ʿaayiz|uriidu','feen|ayna','leeh|limaadhaa','dilwaʾti|al-aan','in-naharda|al-yawm','raaḥ|dhahaba'],
'msa-pronouns':['ayna al-kitaab','man huwa','naḥnu hunaa','mataa yabdaʾu ad-dars'],
'msa-nominal':['al-baytu kabiir','al-baytu al-kabiir','al-madiinatu jamiilah','al-madiinatu al-jamiilah'],
'msa-gender':['ṭaalibun jadiidun','ṭaalibatun jadiidatun','kitaabaani jadiidaani','kutubun jadiidatun'],
'msa-prepositions':['fii al-bayti','ilaa al-madrasati','baabu al-bayti','kitaabu ṭaalibin'],
'msa-verbs':['kataba aṭ-ṭaalib','katabtu risaalah','taktubu aṭ-ṭaalibah','naktubu kulla yawm'],
'msa-negation':['laa aktubu al-aan','lam aktub ams','lan aktuba ghadaa'],
'msa-roots':['kataba','kaatib','maktuub','maktab','maktabah'],
'msa-forms':['ʿalima','ʿallama','shaaraka','aʿlana','taʿallama','ijtamaʿa','istakhdama'],
'msa-cases':['qaraʾa aṭ-ṭaalibu al-kitaab','fii al-kitaabi ṣuurah','inna aṭ-ṭaaliba mujtahid'],
'msa-relative':['qaraʾtu al-kitaaba alladhii ishtaraytuh','haadhihi al-maqaalatu allatii qaraʾtuhaa','idhaa waṣalnaa ittaṣalnaa bik','in tadrus tanjaḥ'],
'msa-passive':['kataba al-muwaẓẓafu at-taqriir','kutiba at-taqriir','yuktabu at-taqriir'],
'msa-news':['afaada at-taqriiru bi-anna an-nataaʾija awwaliyyah','wifqan lil-bayaan sayuʿlanu al-qaraaru laaḥiqaa','lam yuʾakkid al-masʾuulu al-khabar'],
'msa-academic':['qad tus-himu al-qiraaʾatu al-muntaẓimatu fii tanmiyati al-mufradaat','maʿa dhaalika laa takfii al-qiraaʾatu waḥdahaa','binaaʾan ʿalaa haadhihi al-mulaaḥaẓaati naqtariḥu ijraaʾa diraasatin iḍaafiyyah'],
'msa-church':['qaraʾa al-qaariʾu al-injiila biṣawtin waaḍiḥ','taʾammal fii maʿnaa ar-raḥmah','taḥaddathnaa ʿan at-tawbati wa-r-rajaaʾ','taḥtafilu al-kaniisatu bil-qiyaamah'],
'msa-text-analysis':['ʿalaa ar-raghmi min ṣuʿuubati an-naṣṣi yastaṭiiʿu al-qaariʾu fahma fikratihi al-ʿaammati idhaa tatabbaʿa ar-rawaabiṭa bayna jumalih','wa-laa yaʿnii dhaalika anna kulla kalimatin yajibu an tufhama qabla muwaaṣalati al-qiraaʾah'],
'orth-hamza':['suʾaal','biʾr','masʾalah','shaaṭiʾ','shayʾ'],
'orth-fluency':['kataba aṭ-ṭaalibu risaalah','haadhihi kutubun jadiidah','kutiba at-taqriiru ams'],
'eg-condition':['law ʿandi waʾt kont roḥt maʿaak|law kaana ʿindii waqtun ladhahabtu maʿak','lamma tooṣal kallimni|ʿindamaa taṣil ittaṣil bii','hanikhrog illa law id-dunya maṭarit|sanakhruju illaa idhaa haṭala al-maṭar','kont mumkin akhallaṣ badri|kaana bi-imkaanii an antahiya mubakkiraa'],
'eg-nuance':['biṣaraaḥa ana mish muʾtaniʿ tamaaman|biṣaraaḥah lastu muqtaniʿan tamaamaa','ghaaliban haniḥtaag waʾt aktar|ʿalaa al-arjaḥ sanaḥtaaju ilaa waqtin iḍaafiyy','mumkin nittifiʾ ʿala ḥall wasaṭ|hal yumkinunaa al-ittifaaqu ʿalaa ḥallin wasaṭ','ʿala fikra fii nuʾṭa niseenaaha|bil-munaasabati hunaaka nuqṭatun nasiinaahaa'],
'eg-media':['yaʿni il-mawḍuuʿ mish zayy ma n-naas faakra|ay inna al-amra laysa kamaa yaẓunnu an-naas','aṣlina makunnaash ʿaarfiin it-tafaaṣiil|li-annanaa lam nakun naʿrifu at-tafaaṣiil','il-muhimm khalleena nirgaʿ lin-nuʾṭa l-asaasiyya|ʿalaa ayyi ḥaal linaʿud ilaa an-nuqṭati al-asaasiyyah','huwwa da baʾa illi kont batkallim ʿannu|haadhaa huwa maa kuntu ataḥaddathu ʿanh'],
'msa-demonstratives':['haadhaa kitaab','haadhihi sayyaarah','haaʾulaaʾi ṭullaab','thalaathatu kutub','thalaathu sayyaaraat'],
'msa-imperative':['uktub ismaka','iftaḥ al-kitaab','laa tataʾakhkhar','hal yumkinuka an tashraḥa al-fikrah'],
'msa-weak':['qaala / yaquulu / qultu','baaʿa / yabiiʿu / biʿtu','daʿaa / yadʿuu / daʿawtu','ramaa / yarmii / ramaytu'],
'msa-moods':['huwa yaktubu','yuriidu an yaktuba','lam yaktub','lan yaktubuu'],
'msa-participles':['kaatib','maktuub','kitaabah','muʿallim','muʿallam'],
'msa-cohesion':['izdaadat taklifatu al-mashruuʿi lidhaalika uʿiida an-naẓaru fii al-khuṭṭah','lam yakun al-hadafu ilghaaʾa al-mashruuʿi bal taʿdiila ṭariiqati tanfiidhih','qad tataghayyaru aẓ-ẓuruufu wa-haadhaa maa yanbaghii akhdhuhu fii al-iʿtibaar'],
'msa-style':['wa-qad tushiiru an-nataaʾiju al-awwaliyyatu ilaa taḥassuni al-adaaʾ','laa yakfii haadhaa al-mithaalu li-ithbaati anna aṭ-ṭariiqata tanjaḥu fii jamiiʿi al-ḥaalaat','yataṭallabu at-taḥaqququ min al-faraḍiyyati jamʿa bayaanaatin iḍaafiyyatin wa-taḥliilahaa']
};
// Ordered by the original permanent vocabulary ID suffix. Not generated from unvowelled text.
const vocabExamples=`haadhaa baab
haadhaa bayt
haadhaa kitaab
haadhaa qalam
ashrabu al-maaʾ
ash-shamsu mushriqah
uḥibbu as-samak
fii al-ghurfati nuur
haadhihi yad
haadhihi ʿayn
haadhaa raʾs
haadhaa akhii
haadhihi ukhtii
haadhihi ummii
haadhaa abii
adh-habu ilaa al-madrasah
izzay ʿireft
imta hatigi
inta feen
leeh itʾakhkhart
ana mashghuul dilwaʾti
haniruuḥ in-naharda
shuftak imbariḥ
nitkallim bukra
lissa makhallaṣtish
maʿlesh ḥaṣal kheir
wala yihimmak basiiṭa
geet ʿashaan ashuufak
kont taʿbaan ʿashaan kida nimt
tamaam nittifiʾ ʿala kida
mish farʾa maʿaaya
ʿala mahlak mafeesh istiʿgaal
ana fi s-sikka
kallimni lamma tifḍa
il-kitaab bitaaʿ meen
il-kitaab aho
haniʿmil ḥaaga ʿala ʾadd il-eed
kabbir dimaaghak min il-kalaam da
khalaaṣ illi faat maat
fi l-aakhir wiṣilna
saaʿitha fihimt
min wighit naẓari da afḍal ḥall
il-mawḍuuʿ mish bil-basaaṭa di
khalleena nifakkar taani
ittafaʾna mabdaʾiyyan
miḥtaagiin waʾt aktar
haʾuullak law fii ayy gidiid
ʿala ḥasab iẓ-ẓuruuf
mafeesh maaniʿ niʾaggil
ya salaam
ayna taʿmal
mataa taṣil
limaadhaa taʾakhkhart
kayfa ḥaaluk
aqraʾu al-aan
sanaltaqii ghadaa
waṣala ams
uriidu an aqraʾ
dhahaba ilaa al-bayt
ʿamila fii al-madrasah
qaraʾa al-kitaab
kataba risaalah
ʿindii suʾaal
haadhaa jawaabun waaḍiḥ
ash-sharḥu waaḍiḥ
an-naṣṣu ṣaʿb
ad-darsu sahl
al-muʿallimu yashraḥ
qaraʾtu at-taqriir
ṣadara bayaan
aʿlana al-fariiqu an-natiijah
afaada at-taqriiru bidhaalik
awḍaḥa al-baaḥithu mawqifah
nafaa al-masʾuulu al-khabar
taḥaqqaq min al-maṣdar
ẓaharat natiijatun jadiidah
haadhaa taqdiirun awwaliyy
naḥtaaju ilaa daliil
haadhaa iḥtimaalun waarid
haadhaa raʾyun mustaqill
maʿa dhaalika istamarra al-ʿamal
binaaʾan ʿalaa an-nataaʾiji nuraajiʿu al-khuṭṭah
ajraynaa muqaaranah
haadhaa taḥliilun lin-naṣṣ
sharaḥa mawqifah
badaʾat al-munaaqashah
nasʿaa ilaa taṭwiiri at-taʿliim
nashara baḥthaa
ustukhdimat taqniyyatun jadiidah
nabḥathu ʿan maṣaadiri aṭ-ṭaaqah
nuḥaafiẓu ʿalaa al-biiʾah
qaraʾa al-injiil
qaraʾa fii al-kitaabi al-muqaddas
qaraʾa mazmuuraa
waqtu aṣ-ṣalaah
taḥaddatha ʿan at-tawbah
taʾammal fii maʿnaa an-niʿmah
ṭalaba ar-raḥmah
taḥtafilu al-kaniisatu bil-qiyaamah
ar-rajaaʾu mawḍuuʿu at-taʾammul
taḥaddatha ʿan al-iimaan
dhahaba ilaa al-kaniisah
qaraʾa siirata qiddiis
darasa al-laahuut
taḥaddatha ʿan al-maḥabbah`.split('\n');
window.AcademyPronunciationExpanded={headwords,passages,examples,vocabExamples};
})();
