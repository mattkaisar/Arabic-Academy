/* Independently authored Cairene word guides. No external lexicon/model data.
   aa/ee/ii/oo/uu long vowels; ʿ ayn, ʾ hamza, ḥ ṣ ḍ ṭ ẓ emphatics,
   g Egyptian ج, sh خ=kh غ=gh. Citation-style guides, not connected speech.
   Multiple guides intentionally force abstention. Exact spellings only. */
(() => {
'use strict';
const entries = new Map();
function add(forms, pron, meaning, marker=false, origin='validated'){
 for(const form of forms.split('/')) {
  if(!form||/\s/u.test(form))continue;
  const a=entries.get(form)||[];
  for(const p of pron.split('|')) if(!a.some(x=>x.pronunciation===p))
   a.push({ar:form,pronunciation:p,en:meaning,track:'egyptian',source:origin==='inferred'?'Reviewed Cairene affix table':'Cairene dictionary (editor-reviewed)',origin,marker});
  entries.set(form,a);
 }
}
// Colloquial particles, pronouns, adverbs, greetings and spelling variants.
const rows = `
أنا/انا|ana|I
إنت/انت/أنت|inta;inti|you
أنتَ|inta|you
إنتي/انتي/أنتي|inti|you (f)|1
إنتا/انتا|inta|you (m)|1
إنتو/انتو/إنتوا/انتوا|intu|you all|1
إحنا/احنا|iḥna|we|1
هو|huwwa|he
هي/هى|hiyya|she
هما/همّا|humma|they|1
ده/دا|da|this (m)|1
دي/دى|di|this (f)|1
دول|dool|these|1
كده/كدا|kida|like that|1
كمان|kamaan|also|1
بس|bass|but; only
مش|mish|not|1
مفيش/مافيش|mafiish|there is not|1
في/فى|fii|in; there is
فيه|fiih|in it; there is
أهو/اهو|ahu|here it is|1
أهي/اهي|ahi|here it is (f)|1
أهم/اهم|ahum|here they are|1
آه/اه/أه|aah|yes; oh
أيوه/ايوه/أيوة/ايوة|aywa|yes|1
لأ/لا|laʾ|no
طب|ṭab;ṭibb|well; medicine
طيب|ṭayyib|okay; well
ماشي|maashi|okay; walking|1
تمام|tamaam|fine
خلاص|khalaaṣ|enough; finished
حاضر|ḥaaḍir|okay; present
بجد|bigadd|really|1
فعلا/فعلاً|fiʿlan|really
يعني/يعنى|yaʿni|I mean
أصل/اصل|aṣl|because; origin
عشان/علشان|ʿashaan|because|1
عشانك/علشانك|ʿashaanak;ʿashaanik|for you|1
ازاي/إزاي/إزاى/ازاى|izzay|how|1
إيه/ايه|eeh|what|1
فين|feen|where|1
مين|meen|who|1
منين|mineen|from where|1
ليه/لية/ليه؟|leeh|why|1
إمتى/امتى/إمتي/امتي|imta|when|1
قد إيه|ʾadd eeh|how much
كام|kaam|how many|1
أنهي/انهي|anhi|which|1
إشمعنى/اشمعنى|ishmaʿna|why specifically|1
اللي/اللى|illi|who; which|1
لما|lamma|when
لو|law|if
عند|ʿand|at
مع|maʿa|with
غير|gheer|other; except
من|min|from
عن|ʿan|about
على|ʿala|on
علي|ʿali;ʿala|Ali; on
لحد|liḥadd|until
قبل|ʾabl;ʾibil;ʾabbil|before
بعد|baʿd;biʿid;baʿʿid|after
بين|been|between
ورا/وراء|wara|behind|1
قدام/قدّام|ʾuddaam|in front|1
فوق|fooʾ|above
تحت|taḥt|below
جنب|gamb|beside
هنا|hina|here
هناك|hinaak|there
جوه/جوا|guwwa|inside|1
بره/برا|barra|outside|1
دلوقتي/دلوقتى/دلوقت|dilwaʾti|now|1
النهارده/النهاردة/النهاردا|in-nahaarda|today|1
امبارح/إمبارح/مبارح|imbaariḥ|yesterday|1
بكرة/بكره/بكرا|bukra|tomorrow|1
لسه/لسة/لسا|lissa|still; not yet|1
حالاً/حالا|ḥaalan|right now
أهوه|ahuwwa|there it is|1
دايما/دايمًا/دايماً|daayman|always
أحيانا/احيانا|aḥyaanan|sometimes
غالبا/غالبًا/غالباً|ghaaliban|probably
تقريبا/تقريبًا|taʾriiban|approximately
يمكن|yimkin|maybe
عادة|ʿaada|usually
برضه/برضة/برضو|barḍu|also; still|1
اوي/أوي|awi|very|1
قوي/قوى|ʾawi;awi|strong; very
خالص|khaaliṣ|at all
شوية/شويه/شويّة|shuwayya|a little|1
كتير|kitiir|a lot|1
أكتر/اكتر|aktar|more|1
أقل/اقل|aʾall|less
كل|kull|every
نفس|nafs|same; self
حاجة/حاجه|ḥaaga|thing|1
حاجات|ḥaagaat|things|1
حد|ḥadd|someone
أي/اي|ayy|any
واحد|waaḥid|one; someone
واحدة/واحده|waḥda|one (f)
ناس|naas|people
معلش/معليش/معلِّش|maʿlish|never mind; sorry|1
شكرا/شكرًا|shukran|thanks
متشكر|mitshakkir|thankful|1
اسف/آسف|aasif|sorry
مبروك|mabruuk|congratulations
صباح|ṣabaaḥ|morning
مساء|masaaʾ|evening
السلام|is-salaam|peace
عليكم|ʿaleekom|on you all
الله|allaah|God
والله|wallaahi|by God
يارب|ya rabb|O Lord
يا|ya|vocative
ربنا|rabbina|our Lord
الحمد|il-ḥamd|praise
لله|lillaah|to God
أهلا/اهلا|ahlan|welcome
سهلا/سهلًا|sahlan|welcome
فل|full|jasmine
الفل|il-full|jasmine
سلام|salaam|bye; peace
مع السلامة|maʿa s-salaama|goodbye
سلامتك|salaamtak;salaamtik|get well
حبيبي|ḥabiibi|my dear (m)
حبيبتي|ḥabiibti|my dear (f)
ياعم/ياعمّ|ya ʿamm|hey man|1
ياسطى/يااسطى|ya usṭa|hey mate|1
كويس/كويسّ|kuwayyis|good|1
كويسة/كويسه|kuwayyisa|good (f)|1
كويسين|kuwayyisiin|good (plural)|1
حلو|ḥilw|nice
حلوة/حلوه|ḥilwa|nice (f)
وحش|wiḥish|bad
وحشة/وحشه|wiḥsha|bad (f)
جميل|gamiil|beautiful
جامد|gaamid|great; solid
صعب|ṣaʿb|difficult
سهل|sahl|easy
كبير|kibiir|big
صغير|ṣughayyar|small
طويل|ṭawiil|long
قصير|ʾuṣayyar|short
جديد|gidiid|new
قديم|ʾadiim|old
سريع|sariiʿ|quick
غالي|ghaali|expensive
رخيص|rak hiiṣ|cheap
نضيف/نظيف|naḍiif;niḍiif|clean
زعلان|zaʿlaan|upset|1
فرحان|farḥaan|happy
تعبان|taʿbaan|tired
جعان|gaʿaan|hungry|1
عطشان|ʿaṭshaan|thirsty
مبسوط|mabsuuṭ|happy
مشغول|mashghuul|busy
فاضي|faaḍi|free|1
بردان|bardaan|cold
سخن|sukhn|hot
مهم|muhimm|important
ضروري|ḍaruuri|necessary
غريب|ghariib|strange
عادي|ʿaadi|normal
ممكن|mumkin|possible
مستحيل|mustaḥiil|impossible
جاهز|gaahiz|ready
مفتوح|maftuuḥ|open
مقفول|maʾfuul|closed|1
رايح|raayiḥ|going|1
رايحة/رايحه|rayḥa|going (f)|1
جاي/جاى/جى/جي|gaay|coming|1
جاية/جايه|gayya|coming (f)|1
عايز|ʿaayiz|want|1
عاوز|ʿaawiz|want|1
عايزة/عايزه|ʿayza|want (f)|1
عاوزه/عاوزة|ʿawza|want (f)|1
عايزين|ʿayziin|want (plural)|1
عاوزين|ʿawziin|want (plural)|1
فاهم|faahim|understanding
فاهمة/فاهمه|fahma|understanding (f)
عارف|ʿaarif|knowing
عارفة/عارفه|ʿarfa|knowing (f)
عامل|ʿaamil|doing; maker
عاملة/عامله|ʿamla|doing (f)
نايم|naayim|sleeping
صاحي|ṣaaḥi|awake
قاعد|ʾaaʿid|sitting
واقف|waaʾif|standing
مستني/مستنى|mistanni|waiting|1
ساكن|saakin|living
داخل|daakhil|entering
خارج|khaarig|going out
راجع|raagiʿ|returning
طالع|ṭaaliʿ|going up
نازل|naazil|going down
ماسك|maasik|holding
شايف|shaayif|seeing|1
سامع|saamiʿ|hearing
فاكر|faakir|remembering
ناسي|naasi|forgetting
بتاع|bitaaʿ|of; belonging to|1
بتاعة/بتاعه|bitaaʿa|of (f)|1
بتوع|bituuʿ|of (plural)|1
كلام|kalaam|talk
الكلام|il-kalaam|the talk
شغل|shughl;shaghghal|work
الشغل|ish-shughl|work
فلوس|filuus|money|1
وقت|waʾt|time
الوقت|il-waʾt|the time
يوم|yoom|day
أيام/ايام|ayyaam|days
ساعة/ساعه|saaʿa|hour; watch
دقيقة/دقيقه|diʾiiʾa|minute
ثانية/ثانيه|sanya|second
الصبح|iṣ-ṣubḥ|morning
العصر|il-ʿaṣr|afternoon
الليل|il-leel|night
النهار|in-nahaar|daytime
بليل|bil-leel|at night|1
بيت|beet|house
البيت|il-beet|the house
أوضة/اوضة/أوضه/اوضه|ooḍa|room|1
شقة/شقه|shaʾʾa|apartment
شارع|shaariʿ|street
الشارع|ish-shaariʿ|the street
طريق|ṭariiʾ|road
الطريق|iṭ-ṭariiʾ|the road
مكان|makaan|place
عربية/عربيه|ʿarabiyya|car|1
عربيات|ʿarabiyyaat|cars
مترو|mitro|metro
أتوبيس/اتوبيس|otobiis|bus
تاكسي|taaksi|taxi
محطة/محطه|maḥaṭṭa|station
مكتب|maktab|office
المكتب|il-maktab|the office
مدير|mudiir|manager
المدير|il-mudiir|the manager
مدرسة/مدرسه|madrasa|school
جامعة/جامعه|gamʿa|university
مستشفى|mustashfa|hospital
صيدلية/صيدليه|ṣaydaliyya|pharmacy
سوق|suuʾ|market
محل|maḥall|shop
دكان|dukkaan|shop
جيم|giim|gym
الجيم|il-giim|the gym
كنيسة/كنيسه|kiniisa|church
الكنيسة|il-kiniisa|the church
أبونا/ابونا|abuuna|our father
قداس|ʾuddaas|liturgy
إنجيل/انجيل|ingiil|Gospel
صلاة/صلاه|ṣalaah|prayer
كتاب|kitaab|book
كتب|katab;kutub|wrote; books
قلم|ʾalam|pen
قراءة|ʾiraaya|reading
عربي|ʿarabi|Arabic
مصري|maṣri|Egyptian
مصر|maṣr|Egypt
القاهرة|il-ʾaahira|Cairo
صاحب|ṣaaḥib|friend
صحاب|ṣuḥaab|friends
صاحبي|ṣaḥbi|my friend
أخويا/اخويا|akhuuya|my brother|1
أختي/اختي|ukhti|my sister
ماما|maama|mom
بابا|baaba|dad
أمي/امي|ummi|my mother
أبويا/ابويا|abuya|my father|1
ولد|walad|boy
بنت|bint|girl
عيال|ʿiyaal|children|1
طفل|ṭifl|child
راجل|raagil|man|1
ست|sitt|woman
أكل/اكل|akal;akl|ate; food
اكلت/أكلت|akalt;akalit|ate (I/you/she)
عيش|ʿeesh|bread|1
مية/ميه|mayya|water|1
مياه|miyaah|water|1
شاي/شاى|shaay|tea
قهوة/قهوه|ʾahwa|coffee
سكر|sukkar|sugar
لبن|laban|milk
رز/رزّ|ruzz|rice
فول|fuul|fava beans
طعمية/طعميه|ṭaʿmiyya|falafel|1
بطاطس|baṭaaṭis|potatoes|1
طماطم|ṭamaaṭim|tomatoes
فراخ|firaakh|chicken|1
لحمة/لحمه|laḥma|meat
سمك|samak|fish
فطار|fiṭaar|breakfast|1
غدا/غداء|ghada|lunch
عشا/عشاء|ʿasha|dinner
أوضاع|awḍaaʿ|conditions
خبر|khabar|news
أخبار/اخبار|akhbaar|news
حكاية/حكايه|ḥikaaya|story
موضوع|mawḍuuʿ|topic
مشكلة/مشكله|mushkila|problem
حل|ḥall|solution
سؤال|suʾaal|question
جواب|gawaab|answer
رد|radd|reply
رسالة/رساله|risaala|message
موبايل|moobayl|phone
تليفون|tilifoon|telephone
رقم|raʾm|number
صورة/صوره|ṣuura|picture
فيديو|viidyo|video
نت|nitt|internet
بص|buṣṣ;baṣṣ|look|1
شوف|shuuf|look|1
اسمع/إسمع|ismaʿ|listen
قول|ʾuul|say
تعالى|taʿaala|come (m)|1
تعالي|taʿaali|come|1
تعال|taʿaal|come
امشي/إمشي|imshi|walk
روح|ruuḥ;rooḥ|go; soul
استنى|istanna|wait (m)|1
استني|istanni|wait|1
خد|khud|take|1
هات|haat|bring|1
سيب|siib|leave|1
افتح|iftaḥ|open
اقفل/إقفل|iʾfil|close|1
انجز/إنجز|ingiz|get it done|1
خلص|khalaṣ;khalliṣ|finished; finish
اتفضل/إتفضل|itfaḍḍal|please; go ahead|1
اتفضلي/إتفضلي|itfaḍḍali|please (f)|1
يلا/يلّا|yalla|let's go|1
هيا|hayya;hiyya|come on; she
بقى|baʾa|then; became|1
لقيت|laʾeet|I found
روحت/رحت|ruḥt|went
جيت|geet|came
شفت/شوفت|shuft|saw
قلت|ʾult;ʾaalit|said
سمعت|simiʿt;simiʿit|heard
فهمت|fihimt;fihmit|understood
عرفت|ʿirift;ʿirfit|knew
عملت|ʿamalt;ʿamalit|did
شربت|shiribt;shirbit|drank
نمت|nimt;naamit|slept
صحيت|ṣiḥiit|woke up
استنيت|istanneet|waited
اتأخرت/اتاخرت|itʾakhkhart;itʾakhkharit|was late
اتكلمت|itkallimt|spoke
وصلت|wiṣilt;wiṣlit|arrived
خلصت|khalaṣt;khaliṣit|finished
مشيت|misheet|walked
اشتغلت|ishtagh alt|worked
اشتريت|ishtareet|bought
دفعت|dafaʿt|paid
ركبت|rikibt|rode
نسيت|nisiit|forgot
افتكرت|iftakart|remembered
حبيت|ḥabbeet|liked
جبت|gibt|brought
خدت|khadt|took
بعت|baʿat;biʿt;baʿt|sent; sold
لقي|liʾi|found
واخد|waakhid|taking
بال|baal|mind
بالي|baali|my mind
مسحول|masḥuul|overwhelmed|1
مبتردش|mabitruddish|not answering|1
بتردش|bitruddish|not answering|1
بكلمك|bakallimak;bakallimik|I call you|1
باشوفك/بشوفك|bashuufak;bashuufik|I see you|1
جي/جى|gaay|coming|1
هاجي|haagi|I'll come|1
هتيجي|hatiigi|you will come|1
هتمرن|hatmarran|I will exercise|1
فارقلي|faariʾli|matters to me|1
خفيف|khafiif|light
رجل|rigl;raagil|leg; man
رجلي|rigli|my leg
بيسأل|biyisʾal|he asks|1
بيسالك/بيسألك|biyisʾalak;biyisʾalik|he asks you|1
عليك|ʿaleek;ʿaleeki|on/about you
معاك|maʿaak;maʿaaki|with you|1
عايزك|ʿayzak;ʿayzik|want you|1
عاوزك|ʿawzak;ʿawzik|want you|1
يهمك|yihimmak;yihimmik|matters to you
خدت|khadt|took
عارفش|ʿaarifsh|don't know|1
معرفش/ماعرفش/ماعرفش|maʿrafsh|I don't know|1
محبتش|maḥabbitsh|didn't like|1
مقدرش/ماقدرش|maʾdarsh|I can't|1
مروحتش/ماروحتش|maruḥtish|didn't go|1
مقلتش/ماقلتش|maʾultish|didn't say|1
مكلتش/ماكلتش|makaltish|didn't eat|1
مينفعش/ماينفعش|mayinfaʿsh|not possible|1
ملقتش/مالقيتش|malaʾeetish|didn't find|1
محتاج|miḥtaag|need|1
محتاجة/محتاجه|miḥtaaga|need (f)|1
لازم|laazim|must
ياريت/يا ريت|ya reet|I wish|1
الحق|ilḥaʾ;il-ḥaʾʾ|catch up; the truth
حق|ḥaʾʾ|right; truth
علم|ʿalam;ʿilm;ʿallim|flag; knowledge; teach
عين|ʿeen;ʿayyin|eye; appoint
ملك|malik;mil k;malak|king; property; angel
حسن|ḥasan;ḥusn|name; beauty
دور|door;dawwar|role/floor; look for
`;
for(const line of rows.trim().split('\n')){
 const [forms,p,meaning,marker]=line.split('|');
 // Citation spellings are deliberately explicit (no automatic hamza substitution).
 add(forms,p.replaceAll(';','|').replaceAll(' ',''),meaning,marker==='1');
}
// Whitelisted possessive and preposition paradigms, exact surface forms only.
// Each row contains the actual spelling suffix and reviewed pronunciation
// suffix; no application to an arbitrary stem, and ambiguity is retained.
const possessive=[['بيت','beet', ['ي:i','ك:ak;ik','ه:o','ها:ha','نا:na','كم:kom','هم:hom']],
 ['كتاب','kitaab',['ي:i','ك:ak;ik','ه:o','ها:ha','نا:na','كم:kom','هم:hom']],
 ['اسم','ism',['ي:i','ك:ak;ik','ه:o','ها:ha','نا:ina','كم:ikom','هم:ihom']],
 ['عند','ʿand',['ي:i','ك:ak;ik','ه:o','ها:aha','نا:ina','كم:ikom','هم:ihom']],
 ['شغل','shughl',['ي:i','ك:ak;ik','ه:o','ها:aha','نا:ina','كم:ikom','هم:ihom']],
 ['صوت','ṣoot',['ي:i','ك:ak;ik','ه:o','ها:ha','نا:na','كم:kom','هم:hom']],
 ['قلب','ʾalb',['ي:i','ك:ak;ik','ه:o','ها:aha','نا:ina','كم:ikom','هم:ihom']]];
for(const [stem,sound,suffixes] of possessive)for(const pair of suffixes){
 const [ending,sounds]=pair.split(':'); add(stem+ending,sounds.split(';').map(x=>sound+x).join('|'),'attached pronoun on '+stem,false,'inferred');
}
const explicit = `
معايا/معيا|maʿaaya
معاه|maʿaah
معاها|maʿaaha
معانا|maʿaana
معاكم|maʿaakom
معاهم|maʿaahom
ليا/ليّا|liyya
ليك|leek;leeki
ليه|liih;leeh
ليها|liiha
لينا|liina
ليكم|liikom
ليهم|liihom
فيا/فيّا|fiyya
فيك|fiik;fiiki
فيها|fiiha
فينا|fiina
فيكم|fiikom
فيهم|fiihom
عليا/عليّا|ʿalayya
عليه|ʿaleeh
عليها|ʿaleeha
علينا|ʿaleena
عليكم|ʿaleekom
عليهم|ʿaleehom
منك|minnak;minnik
مني|minni
منه|minno
منها|minha
مننا|minnina
منكم|minkom
منهم|minhom
عني|ʿanni
عنك|ʿannak;ʿannik
عنه|ʿanno
عنها|ʿanha
عنا|ʿannina
عنكم|ʿankom
عنهم|ʿanhom
وبس|wibass
وكمان|wikamaan
ومش|wimish
وعشان|wiʿashaan
ولكن|walaakin
وانا/وأنا|wana
وإنت/وانت|winta;winti
وإنتي/وانتي|winti
وإحنا/واحنا|wiḥna
وهو|wahuwwa
وهي|wahiyya
والبيت|wil-beet
والشغل|wish-shughl
بالبيت|bil-beet
في البيت|fil-beet
للبيت|lil-beet
بالشغل|bish-shughl
للشغل|lish-shughl
`;
for(const line of explicit.trim().split('\n')){const [f,p]=line.split('|');add(f,p.replaceAll(';','|'),'reviewed attached form',false,'inferred');}
// Explicit complete conjugated forms, not a general conjugation engine.
// Only explicitly checked singular conjugations (a-/ti-/yi-/ni- with
// the correct stem); irregular and plural stem changes are listed below.
const checked=[
 ['روح','aruuḥ','tiruuḥ','yiruuḥ','niruuḥ'],
 ['شوف','ashuuf','tishuuf','yishuuf','nishuuf'],
 ['قول','aʾuul','tiʾuul','yiʾuul','niʾuul'],
 ['نام','anaam','tinaam','yinaam','ninaam'],
 ['كتب','aktib','tiktib','yiktib','niktib'],
 ['شرب','ashrab','tishrab','yishrab','nishrab'],
 ['فهم','afham','tifham','yifham','nifham'],
 ['عمل','aʿmil','tiʿmil','yiʿmil','niʿmil'],
 ['عرف','aʿraf','tiʿraf','yiʿraf','niʿraf'],
 ['سمع','asmaʿ','tismaʿ','yismaʿ','nismaʿ'],
 ['فتح','aftaḥ','tiftaḥ','yiftaḥ','niftaḥ'],
 ['دخل','adkhul','tidkhul','yidkhul','nidkhul'],
 ['خرج','akh rug','tikh rug','yikh rug','nikh rug'],
 ['نزل','anzil','tinzil','yinzil','ninzil'],
 ['طلع','aṭlaʿ','tiṭlaʿ','yiṭlaʿ','niṭlaʿ'],
 ['رجع','argaʿ','tirgaʿ','yirgaʿ','nirgaʿ']
];
for(const [stem,...pron] of checked){
 for(const [i,prefix] of ['','ت','ي','ن'].entries()){
  // The written 1st person uses ب + stem and ه + stem (e.g. بروح/هروح).
  const p=pron[i].replaceAll(' ','');
  add('ب'+prefix+stem,'b'+p,'present verb (whitelisted stem)',true,'inferred');
  // The progressive prefix before y/n/t is bi-, not bare b.
  const a=entries.get('ب'+prefix+stem); if(i>0&&a.length===1)a[0].pronunciation='bi'+p.replace(/^(t|y|n)i(?=(?:r|sh|ʾ|n)(?:uu|aa))/, '$1');
  add('ه'+prefix+stem,'ha'+(i===0?p.slice(1):p.replace(/^(t|y|n)i(?=(?:r|sh|ʾ|n)(?:uu|aa))/, '$1')),'future verb (whitelisted stem)',true,'inferred');
 }
}
const extra=`
بتروحوا|bitruuḥu
بيروحوا|biyruuḥu
هتروحوا|hatruuḥu
هيروحوا|hayruuḥu
بتيجي|bitiigi
بيجي|biyiigi
باجي|baagi
بنجي|biniigi
هروح|haruuḥ
هيجي|hayiigi
بقولك|baʾullak;baʾullik
بيقول|biyʾuul
بصراحة|biṣaraaḥa
بسرعة|bisurʿa
بالراحة|bir-raaḥa
براحتك|biraaḥtak;biraaḥtik
بعدين|baʿdeen
وبعدين|wibaʿdeen
كلمتني|kallimitni;kallimtini
كلمني|kallimni;kallimni
اتصل|ittaṣal;ittiṣil
بيتكلم|biyitkallim
بتكلم|batkallim
هكلمك|hakallimak;hakallimik
هكلم|hakallim
بعتلي|baʿatli;baʿtilli
اشوفك/أشوفك|ashuufak;ashuufik
`;
for(const line of extra.trim().split('\n')){const [f,p]=line.split('|');add(f,p.replaceAll(';','|').replaceAll(' ',''),'reviewed colloquial form',true,'inferred');}
// A space in a pronunciation is appropriate even for one written token.
for(const word of ['ياسطى','يااسطى'])for(const x of entries.get(word)||[])x.pronunciation='ya usṭa';
for(const word of ['يارب'])for(const x of entries.get(word)||[])x.pronunciation='ya rabb';
window.AcademyEgyptian={entries};
})();
