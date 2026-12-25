// ============================================================================
//  עולם השפה העברית · שבוע השפה העברית · בית הספר הממלכתי לתקשורת „אשלים”, אופקים
//  WebXR (Meta Quest / משקפי VR) + מסך מחשב וטלפון
//  יוצר האפליקציה: אשר נחמני · רפרנט חשיבה מחשובית ורובוטיקה · מדריך תקשוב מחוז דרום · מורה בבית הספר „אשלים” אופקים
//  כל המודלים נבנים בקוד; הצלילים נוצרים בדפדפן (Web Audio). אין דרישת רשת חוץ.
// ============================================================================
import * as THREE from 'three';

const $ = (s) => document.querySelector(s);
const Q = new URLSearchParams(location.search);
const TEST = Q.has('test');
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const EYE = 1.58;

const state = { mode: 'loading', cur: -1, badges: 0, stars: 0, certified: false, sound: true, name: '', time: 0, fireworks: 0, started: false };


// ---------------------------------------------------------------- vocalization
const NIK_WORDS = {"את":"אֶת","השפה":"הַשָּׂפָה","העברית":"הָעִבְרִית","בן":"בֶּן","יהודה":"יְהוּדָה","על":"עַל","אשלים":"אֲשָׁלִים","עולם":"עוֹלָם","בית":"בַּיִת","אופקים":"אֳפָקִים","של":"שֶׁל","הספר":"הַסֵּפֶר","אליעזר":"אֱלִיעֶזֶר","האותיות":"הָאוֹתִיּוֹת","הדפוס":"הַדְּפוּס","תחנה":"תַּחֲנָה","התחנה":"הַתַּחֲנָה","הניבים":"הַנִּיבִים","ההפכים":"הַהֲפָכִים","חידש":"חִדֵּשׁ","סדנת":"סַדְנַת","מילה":"מִלָּה","התעודה":"הַתְּעוּדָה","הבאה":"הַבָּאָה","הממלכתי":"הַמַּמְלַכְתִּי","לתקשורת":"לְתִקְשׁוֹרֶת","גן":"גַּן","או":"אוֹ","אלוף":"אַלּוּף","שבוע":"שָׁבוּעַ","יוצר":"יוֹצֵר","האפליקציה":"הָאַפְּלִיקַצְיָה","אשר":"אָשֵׁר","נחמני":"נַחְמָנִי","בבית":"בְּבֵית","אותות":"אוֹתוֹת","גשר":"גֶּשֶׁר","במשקפי":"בְּמִשְׁקְפֵי","הצבי":"הַצְּבִי","השלימו":"הַשְׁלִימוּ","מה":"מָה","תעודת":"תְּעוּדַת","מתוך":"מִתּוֹךְ","מדומה":"מְדֻמָּה","כל":"כָּל","המילים":"הַמִּלִּים","במסך":"בַּמָּסָךְ","איזו":"אֵיזוֹ","ונקלטה":"וְנִקְלְטָה","בשפה":"בַּשָּׂפָה","הניב":"הַנִּיב","ההפך":"הַהֵפֶךְ","במת":"בָּמַת","הכוכב":"הַכּוֹכָב","האות":"הָאוֹת","לא":"לֹא","תחנות":"תַּחֲנוֹת","לשבוע":"לִשְׁבוּעַ","אות":"אוֹת","המילה":"הַמִּלָּה","מכוונים":"מְכַוְּנִים","עיתון":"עִתּוֹן","מילים":"מִלִּים","מכשיר":"מַכְשִׁיר","לוחצים":"לוֹחֲצִים","משקפי":"מִשְׁקְפֵי","ניבים":"נִיבִים","גלידה":"גְּלִידָה","משקפת":"מִשְׁקֶפֶת","הוא":"הוּא","סוף":"סוֹף","ממתינה":"מַמְתִּינָה","הושלמה":"הֻשְׁלְמָה","נסו":"נַסּוּ","שוב":"שׁוּב","האתר":"הָאֲתָר","מוכן":"מוּכָן","כניסה":"כְּנִיסָה","רפרנט":"רֶפֶרֶנְט","חשיבה":"חֲשִׁיבָה","מחשובית":"מַחְשׁוֹבִית","ורובוטיקה":"וְרוֹבּוֹטִיקָה","מדריך":"מַדְרִיךְ","תקשוב":"תִּקְשׁוּב","מחוז":"מָחוֹז","דרום":"דָּרוֹם","מורה":"מוֹרֶה","מילון":"מִלּוֹן","ברוכים":"בְּרוּכִים","הבאים":"הַבָּאִים","וביטויים":"וּבִטּוּיִם","אחרי":"אַחֲרֵי","הדק":"הַדֶּק","גוררים":"גּוֹרְרִים","הרצפה":"הָרִצְפָּה","שחידש":"שֶׁחִדֵּשׁ","גם":"גַּם","מן":"מִן","עם":"עִם","ראשו":"רֹאשׁוֹ","לפי":"לְפִי","הסדר":"הַסֵּדֶר","שלך":"שֶׁלְּךָ","השלמת":"הִשְׁלַמְתְּ","וגשר":"וְגֶשֶׁר","כעולם":"כְּעוֹלָם","מציאות":"מְצִיאוּת","כדי":"כְּדֵי","להיכנס":"לְהִכָּנֵס","עכשיו":"עַכְשָׁו","למציאות":"לִמְצִיאוּת","פתחו":"פִּתְחוּ","כפתור":"כַּפְתּוֹר","במצב":"בְּמַצָּב","תלת":"תְּלַת","ממד":"מֵמַד","אבגדה":"אַבְגָּדָה","בדפדפן":"בַּדַּפְדְּפָן","ארבע":"אַרְבַּע","חמישה":"חֲמִשָּׁה","העולם":"הָעוֹלָם","משלימים":"מַשְׁלִימִים","בונים":"בּוֹנִים","אחר":"אַחֵר","מוצאים":"מוֹצְאִים","ההפוכה":"הַהֲפוּכָה","בעולם":"בָּעוֹלָם","מחכה":"מְחַכָּה","הבמה":"הַבָּמָה","לקרן":"לַקֶּרֶן","לחיצה":"לְחִיצָה","אבחמץ":"אַבְחָמֵץ","קינוח":"קִנּוּחַ","קפוא":"קָפוּא","ומתוק":"וּמָתוֹק","הוציא":"הוֹצִיא","לאור":"לָאוֹר","משלו":"מִשֶּׁלּוֹ","בעברית":"בְּעִבְרִית","רכבת":"רַכֶּבֶת","חליקה":"חֲלִיקָה","השורש":"הַשֹּׁרֶשׁ","מגבת":"מַגֶּבֶת","בו":"בּוֹ","שמקרב":"שֶׁמְּקָרֵב","למרחק":"לְמֶרְחָק","הכובע":"הַכּוֹבַע","הודה":"הוֹדָה","הקרח":"הַקֶּרַח","התחילו":"הִתְחִילוּ","יצא":"יָצָא","התרגש":"הִתְרַגֵּשׁ","מאוד":"מְאֹד","הפיל":"הִפִּיל","הבין":"הֵבִין","השור":"הַשּׁוֹר","הבעיה":"הַבְּעָיָה","טמן":"טָמַן","התעלם":"הִתְעַלֵּם","בחול":"בַּחוֹל","בונה":"בּוֹנָה","חידוש":"חִדּוּשׁ","זה":"זֶה","מגהץ":"מַגְהֵץ","קמטים":"קִמְטִים","קטן":"קָטָן","ניב":"נִיב","עברית":"עִבְרִית","הפך":"הֵפֶךְ","בין":"בֵּין","שאלה":"שְׁאֵלָה","נכון":"נָכוֹן","נורא":"נוֹרָא","התשובה":"הַתְּשׁוּבָה","הנכונה":"הַנְּכוֹנָה","רמז":"רֶמֶז","זאת":"זֹאת","מימין":"מִיָּמִין","לשמאל":"לִשְׂמֹאל","בחרו":"בַּחֲרוּ","שלכם":"שֶׁלָּכֶם","לקבלת":"לִקְבָלַת","המשלמת":"הַמַּשְׁלִימָה","אחרונות":"אַחֲרוֹנוֹת","השאלה":"הַשְּׁאֵלָה","ליד":"לְיַד","הראשונה":"הָרִאשׁוֹנָה","הבא":"הַבָּא","הקודמת":"הַקּוֹדֶמֶת","חוזרים":"חוֹזְרִים","הכיכר":"הַכִּכָּר","המרכזית":"הַמֶּרְכָּזִית","המדליה":"הַמֶּדַלְיָה","מופיעה":"מוֹפִיעָה","הסתכלו":"הִסְתַּכְּלוּ","קדימה":"קָדִימָה","עדיין":"עֲדַיִן","שנותרו":"שֶׁנּוֹתְרוּ","הושלמו":"הֻשְׁלְמוּ","תלמיד":"תַּלְמִיד","התלמיד":"הַתַּלִּיד","התלמידה":"הַתַּלְמִידָה","תאריך":"תַּאֲרִיךְ","מוענקת":"מֻעֲנֶקֶת","מוענק":"מֻעֲנָק","עוד":"עוֹד","הממתינה":"הַמַּמְתִּינָה","נקרא":"נִקְרָא","לזה":"לָזֶה","איך":"אֵיךְ","כאן":"כַּאן","יש":"יֵשׁ","שלום":"שָׁלוֹם","חבר":"חָבֵר","אהבה":"אַהֲבָה","ספר":"סֵפֶר","ארץ":"אֶרֶץ","שמש":"שֶׁמֶשׁ","מים":"מַיִם","עין":"עַיִן","לחם":"לֶחֶם","ילד":"יֶלֶד","כלב":"כֶּלֶב","שולחן":"שֻׁלְחָן","כיסא":"כִּסֵּא","חלון":"חַלּוֹן","תפוח":"תַּפּוּחַ","פרח":"פֶּרַח","ירח":"יָרֵחַ","כוכב":"כּוֹכָב","מתנה":"מַתָּנָה","ילדים":"יְלָדִים","ספרים":"סְפָרִים","בתים":"בָּתִּים","פרחים":"פְרָחִים","כוכבים":"כּוֹכָבִים","שחקני":"שַׂחְקָנֵי","אשחק":"אֲשַׂחֵק","אחרת":"אַחֶרֶת","אולי":"אוּלַי","בכלל":"בִּכְלָל","אברון":"אַבְרוֹן","אוספים":"אוֹסְפִים","אור":"אוֹר","אותיות":"אוֹתִיּוֹת","אותם":"אוֹתָם","אחד":"אֶחָד","אחז":"אָחַז","אחזה":"אָחֲזָה","אחת":"אַחַת","איטי":"אִטִּי","אין":"אֵין","אירעה":"אֵירְעָה","אכל":"אָכַל","אל":"אֶל","אמת":"אֱמֶת","אספת":"אָסַפְתָּ","ארבעה":"אַרְבָּעָה","בבגדים":"בַּבְּגָדִים","בבמה":"בַּבָּמָה","בגן":"בַּגָּן","בד":"בַּד","בדורה":"בְּדוֹרָה","בוחר":"בּוֹחֵר","בוחרים":"בּוֹחֲרִים","בחירה":"בְּחִירָה","בטוב":"בַּטּוֹב","בטעותו":"בִּטְעוּתוֹ","בטעינת":"בִּטְעִינַת","בכיכר":"בַּכִּכָּר","בכל":"בְּכָל","בכרטיס":"בַּכַּרְטִיס","בלי":"בְּלִי","במה":"בָּמָה","במציאות":"בַּמְּצִיאוּת","בןיהודה":"בֶּןיְהוּדָה","בניב":"בְּנִיב","בקוד":"בַּקּוֹד","בקרניו":"בְּקַרְנָיו","בראש":"בָּרֹאשׁ","בשיחה":"בַּשִּׂיחָה","גדול":"גָּדוֹל","דברים":"דְּבָרִים","דו":"דּוּ","דרישת":"דְּרִישַׁת","האותות":"הָאוֹתוֹת","האיטלקית":"הָאִיטַלְקִית","האסימון":"הָאִסִּימוֹן","האפשרויות":"הָאֶפְשָׁרוּיוֹת","הבד":"הַבַּד","הגן":"הַגָּן","הוקרה":"הוֹקָרָה","החסרה":"הַחֲסֵרָה","היא":"הִיא","הכבוד":"הַכָּבוֹד","הליכה":"הֲלִיכָה","המבוכה":"הַמְּבוּכָה","המודלים":"הַמּוֹדֶלִים","הנכון":"הַנָּכוֹן","הנע":"הַנָּע","הסירו":"הָסִירוּ","העץ":"הָעֵץ","הפוכה":"הֲפוּכָה","הפכים":"הֲפָכִים","הפנסים":"הַפַּנָּסִים","הצלחנו":"הִצְלַחְנוּ","הצלילים":"הַצְּלִילִים","הרחצה":"הָרְחָצָה","התחנות":"הַתַּחֲנוֹת","התחתון":"הַתַּחְתּוֹן","התלויים":"הַתְּלוּיִים","התמודדה":"הִתְמוֹדְדָה","התשובות":"הַתְּשׁוּבוֹת","ואוספים":"וְאוֹסְפִים","ואיך":"וְאֵיךְ","ובוחרים":"וּבוֹחֲרִים","והגשר":"וְהַגֶּשֶׁר","והדק":"וְהַדַּק","וטלפון":"וְטֵלֵפוֹן","ויסטיק":"וִיסְטִיק","ולהתחיל":"וּלְהַתְחִיל","ופירושן":"וּפֵרוּשָׁן","זהובים":"זְהוּבִים","חו":"חוּ","חוץ":"חוּץ","חוקר":"חוֹקֵר","חושך":"חוֹשֶׁךְ","חמשת":"חֲמֵשֶׁת","חצים":"חִצִּים","טוב":"טוֹב","טוען":"טוֹעֵן","יו":"יוּ","יום":"יוֹם","יופיע":"יוֹפִיעַ","ימו":"יָמוֹ","ימין":"יָמִין","יען":"יָעֵן","יר":"יָר","ישר":"יָשָׁר","יתו":"יִתּוֹ","כזה":"כָּזֶה","כיכר":"כִּכָּר","כלי":"כְּלִי","כמו":"כְּמוֹ","כתבעת":"כְּתַבְעַת","לדבר":"לְדַבֵּר","לדוגמה":"לְדֻגְמָה","להליכה":"לַהֲלִיכָה","להסיר":"לְהָסִיר","להסתכל":"לְהִסְתַּכֵּל","לוגו":"לוֹגוֹ","לחצו":"לַחֲצוּ","לילה":"לַיְלָה","לכיכר":"לַכִּכָּר","לכל":"לְכָל","לכם":"לָכֶם","ללכת":"לָלֶכֶת","למידה":"לְמִידָה","למקום":"לַמָּקוֹם","לעיניים":"לָעֵינַיִם","לראייה":"לִרְאִיָּה","לרצפה":"לָרִצְפָּה","לשבור":"לִשְׁבֹּר","לשם":"לְשָׁם","לתעודה":"לַתְּעוּדָה","מאזן":"מַאֲזָן","מבוכה":"מְבוּכָה","מבין":"מֵבִין","מגדרו":"מִגְדָּרוֹ","מגלה":"מְגַלֶּה","מגלים":"מְגַלִּים","מדלק":"מַדְלֵק","מהיר":"מָהִיר","מוסתרים":"מֻסְתָּרִים","מוצגת":"מוּצֶגֶת","מזל":"מַזָּל","מחיה":"מְחַיֶּה","מחכות":"מְחַכּוֹת","מחשב":"מַחְשֵׁב","מטיילים":"מְטַיְּלִים","מכבש":"מַכְבֵּשׁ","ממה":"מִמָּה","מסך":"מָסָךְ","מסע":"מַסָּע","מסתתרים":"מִסְתַּתְּרִים","מעל":"מֵעַל","מפת":"מַפַּת","מצאו":"מִצְאוּ","מצאת":"מָצָאתָ","מקבלים":"מְקַבְּלִים","מקולית":"מְקוֹלִית","משחקים":"מִשְׂחָקִים","משקפיים":"מִשְׁקָפַיִם","נבנים":"נִבְנִים","נועה":"נוֹעָה","נוצרים":"נוֹצָרִים","ניגש":"נִגַּשׁ","נכונה":"נְכוֹנָה","נמנמה":"נִמְנְמָה","סביב":"סָבִיב","סוףסוף":"סוֹףסוֹף","סיבוב":"סִיבוּב","סיפור":"סִפּוּר","עד":"עַד","עזרה":"עֶזְרָה","עמונות":"עַמּוֹנוֹת","ענפי":"עַנְפֵי","עצוב":"עָצוּב","פוגשות":"פּוֹגְשׁוֹת","פי":"פִּי","פסים":"פַּסִּים","צו":"צַו","צליל":"צְלִיל","קוראים":"קוֹרְאִים","קיבלת":"קִבַּלְתָּ","קיבלתם":"קִבַּלְתֶּם","קפיצה":"קְפִיצָה","קרן":"קֶרֶן","רו":"רוּ","רחוק":"רָחוֹק","רחוקים":"רְחוֹקִים","רשת":"רֶשֶׁת","שאליעזר":"שָׁאַל־אֱלִיעֶזֶר","שגיאה":"שְׁגִיאָה","שהוא":"שֶׁהוּא","שח":"שָׂח","שטעה":"שֶׁטָּעָה","שלוש":"שָׁלוֹשׁ","שליד":"שֶׁלְּיַד","שם":"שָׁם","שמח":"שָׂמֵחַ","שמחליק":"שֶׁמַּחְלִיק","שמך":"שִׁמְךָ","שממול":"שֶׁמִּמּוּל","שמנגבים":"שֶׁמְּנַגְּבִים","שמסיר":"שֶׁמֵּסִיר","שמסתיר":"שֶׁמַּסְתִּיר","שממרכז":"שֶׁמְּרַכֵּז","שמשמאל":"שֶׁמִּשְּׂמֹאל","שקורה":"שֶׁקּוֹרֶה","שקיבלתם":"שֶׁקִּבַּלְתֶּם","שקר":"שֶׁקֶר","תו":"תָּו","תחבורה":"תַּחְבּוּרָה","תלינו":"תָּלִינוּ","תעודה":"תְּעוּדָה","תשובה":"תְּשׁוּבָה","תשפ":"תַּשַׁף"};
function autoNikud(text){
  if (text == null) return text; let t = String(text);
  if (!/[\u05D0-\u05EA]/.test(t)) return text;
  t = t.replace(/אלוף\/ת/g, 'אַלּוּף/ת').replace(/תלמיד\/ת/g, 'תַּלְמִיד/ת').replace(/חוקר\/ת/g, 'חוֹקֵר/ת').replace(/מאזן\/ת/g, 'מַאֲזֵן/ת');
  t = t.replace(/([\u05D0-\u05EA][\u05D0-\u05EA\u0591-\u05C7]*)/g, (w) => /[\u0591-\u05C7]/.test(w) ? w : (NIK_WORDS[w] || w));
  return t;
}
function nikudDom(root){
  try {
    const el = root || document.body; if (!el) return;
    if (typeof NodeFilter !== 'undefined' && document.createTreeWalker) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
      while ((n = walker.nextNode())) { const p = n.parentNode; if (p && /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(p.nodeName)) continue; const v = autoNikud(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
    }
    el.querySelectorAll && el.querySelectorAll('[placeholder]').forEach(e => { const v = autoNikud(e.getAttribute('placeholder')); if (v !== e.getAttribute('placeholder')) e.setAttribute('placeholder', v); });
  } catch (e) {}
}
try { if (typeof CanvasRenderingContext2D !== 'undefined') { const _ft = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function(text, x, y, maxWidth) { return maxWidth === undefined ? _ft.call(this, autoNikud(text), x, y) : _ft.call(this, autoNikud(text), x, y, maxWidth); }; } } catch (e) {}
try { const obs = new MutationObserver(() => nikudDom(document.body)); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}

// ---------------------------------------------------------------- renderer / scene
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, TEST ? 1 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
renderer.xr.setFoveation(1);
$('#stage').appendChild(renderer.domElement);
renderer.domElement.style.touchAction = 'none';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0a26);
scene.fog = new THREE.Fog(0x2a1e58, 36, 150);
const camera = new THREE.PerspectiveCamera(innerWidth < innerHeight ? 86 : 70, innerWidth / innerHeight, 0.05, 800);
camera.rotation.order = 'YXZ';
camera.position.set(0, EYE, 0);
const rig = new THREE.Group();
rig.add(camera);
scene.add(rig);

const hemi = new THREE.HemisphereLight(0xc9beff, 0x9a6644, 1.15);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffc98a, 1.55);
sun.position.set(-26, 20, -34);
scene.add(sun);
const fill = new THREE.DirectionalLight(0x7ea0ff, 0.35);
fill.position.set(22, 12, 30);
scene.add(fill);

// ---------------------------------------------------------------- geometry & material shortcuts
const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 20),
  cyl8: new THREE.CylinderGeometry(1, 1, 1, 8),
  sph: new THREE.SphereGeometry(1, 18, 12),
  ico: new THREE.IcosahedronGeometry(1, 1),
  cone: new THREE.ConeGeometry(1, 1, 16),
  plane: new THREE.PlaneGeometry(1, 1),
  disc: new THREE.CircleGeometry(1, 48),
  ring: new THREE.RingGeometry(0.78, 1, 48),
};
const mc = new Map();
function lam(color, o) { const k = 'L' + color + JSON.stringify(o || {}); if (!mc.has(k)) mc.set(k, new THREE.MeshLambertMaterial(Object.assign({ color }, o || {}))); return mc.get(k); }
function bas(color, o) { const k = 'B' + color + JSON.stringify(o || {}); if (!mc.has(k)) mc.set(k, new THREE.MeshBasicMaterial(Object.assign({ color }, o || {}))); return mc.get(k); }
function mesh(parent, geo, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz);
  parent.add(m); return m;
}

// ---------------------------------------------------------------- dynamic state
const clickables = [];            // meshes that answer to pointing
function clickable(m, fn) { m.userData.onClick = fn; clickables.push(m); return m; }
function vis(o) { for (let n = o; n; n = n.parent) if (!n.visible) return false; return true; }
const world = new THREE.Group();
scene.add(world);

// ============================================================================
//  CANVAS TEXT HELPERS + BOARDS + BUTTONS
// ============================================================================
function rr(g, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
function ctex(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return { canvas: c, ctx: g, tex: t };
}
function fitFont(g, text, maxW, start, weight = 700) {
  let s = start; g.font = weight + ' ' + s + 'px Rubik, Arial';
  while (g.measureText(text).width > maxW && s > 16) { s -= 3; g.font = weight + ' ' + s + 'px Rubik, Arial'; }
  return s;
}
function wrapLines(g, text, maxW) {
  const words = String(text).split(' '); const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (!cur || g.measureText(t).width <= maxW) cur = t; else { lines.push(cur); cur = w; } }
  if (cur) lines.push(cur); return lines;
}
// paragraph: y = top of first line, returns bottom y
function para(g, text, cx, y, maxW, size, lh, color, weight = 700, align = 'center') {
  g.font = weight + ' ' + size + 'px Rubik, Arial'; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle';
  const lines = wrapLines(g, text, maxW);
  for (let i = 0; i < lines.length; i++) g.fillText(lines[i], cx, y + lh * i + lh / 2);
  return y + lines.length * lh;
}
function starPath(g, cx, cy, rOut, rIn, n = 5, rot = -Math.PI / 2) {
  g.beginPath();
  for (let i = 0; i < n * 2; i++) { const r = i % 2 ? rIn : rOut; const a = rot + i * Math.PI / n; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
  g.closePath();
}
function drawStar(g, cx, cy, r, col) { starPath(g, cx, cy, r, r * 0.45, 5); g.fillStyle = col; g.fill(); }
function drawMedal(g, cx, cy, r, col = '#ffd166', dark = '#b57f12') {
  // ribbons
  g.fillStyle = '#e0457b'; g.beginPath(); g.moveTo(cx - r * .55, cy - r * 1.55); g.lineTo(cx - r * .15, cy - r * .6); g.lineTo(cx - r * .5, cy - r * .35); g.closePath(); g.fill();
  g.fillStyle = '#4fc3f7'; g.beginPath(); g.moveTo(cx + r * .55, cy - r * 1.55); g.lineTo(cx + r * .15, cy - r * .6); g.lineTo(cx + r * .5, cy - r * .35); g.closePath(); g.fill();
  g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fillStyle = dark; g.fill();
  g.beginPath(); g.arc(cx, cy, r * .86, 0, TAU); g.fillStyle = col; g.fill();
  drawStar(g, cx, cy, r * .52, '#fff8e1');
}
function checkMark(g, cx, cy, s, col = '#fff') { g.save(); g.strokeStyle = col; g.lineWidth = s * .22; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(cx - s * .45, cy + s * .02); g.lineTo(cx - s * .1, cy + s * .38); g.lineTo(cx + s * .5, cy - s * .34); g.stroke(); g.restore(); }

class Board {
  constructor(w, h, pw, ph) {
    const o = ctex(pw, ph);
    this.canvas = o.canvas; this.ctx = o.ctx; this.tex = o.tex; this.pw = pw; this.ph = ph; this.w = w; this.h = h;
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, toneMapped: false });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.mat);
    this.mesh.userData.board = this;
  }
  paint(fn) {
    const g = this.ctx, w = this.pw, h = this.ph;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
    g.direction = 'rtl'; g.textBaseline = 'middle'; g.textAlign = 'right'; g.lineJoin = 'round';
    fn(g, w, h);
    g.restore(); this.tex.needsUpdate = true;
  }
}
function panelBG(g, w, h, accent, fill = 'rgba(17,11,48,.95)') {
  rr(g, 5, 5, w - 10, h - 10, 34); g.fillStyle = fill; g.fill();
  g.lineWidth = 7; g.strokeStyle = accent; g.stroke();
  rr(g, 18, 18, w - 36, h - 36, 24); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.16)'; g.stroke();
}

// ---- option button (0.56 × 0.215 m) ----
class OptButton {
  constructor(parent, x, y, z, accent) {
    this.accent = accent; this.label = ''; this.state = 'idle'; this.hover = false;
    const o = ctex(520, 200); this.canvas = o.canvas; this.ctx = o.ctx; this.tex = o.tex;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.215), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, toneMapped: false }));
    this.mesh.position.set(x, y, z); this.mesh.userData.btn = this; this.mesh.visible = false;
    parent.add(this.mesh); clickables.push(this.mesh);
  }
  set(label, state = 'idle') { this.label = label; this.state = state; this.hover = false; this.paint(); }
  setState(state) { this.state = state; this.paint(); }
  paint() {
    const g = this.ctx, w = 520, h = 200; g.clearRect(0, 0, w, h); g.direction = 'rtl'; g.textBaseline = 'middle';
    let fill = '#fff8e8', border = this.accent, text = '#221448';
    if (this.state === 'hover' || (this.state === 'idle' && this.hover)) { fill = '#ffe9ad'; border = '#ffd166'; }
    if (this.state === 'correct') { fill = '#1f9d55'; border = '#0e6b39'; text = '#ffffff'; }
    if (this.state === 'wrong') { fill = '#d64545'; border = '#9c2020'; text = '#ffffff'; }
    if (this.state === 'off') { fill = 'rgba(255,255,255,.10)'; border = 'rgba(255,255,255,.22)'; text = 'rgba(255,255,255,.42)'; }
    rr(g, 8, 10, w - 16, h - 22, 46); g.fillStyle = 'rgba(0,0,0,.35)'; g.fill();
    rr(g, 8, 6, w - 16, h - 22, 46); g.fillStyle = fill; g.fill();
    g.lineWidth = 9; g.strokeStyle = border; g.stroke();
    g.fillStyle = text; g.textAlign = 'center';
    fitFont(g, this.label, w - 70, 96, 700);
    g.fillText(this.label, w / 2, h / 2 - 5);
    this.tex.needsUpdate = true;
  }
}

// ---- letter tile (0.31 × 0.31 m) ----
class TileButton {
  constructor(parent, x, y, z, accent) {
    this.accent = accent; this.letter = ''; this.state = 'idle'; this.hover = false;
    const o = ctex(256, 256); this.ctx = o.ctx; this.tex = o.tex;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.31), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, toneMapped: false }));
    this.mesh.position.set(x, y, z); this.mesh.userData.btn = this; this.mesh.visible = false;
    parent.add(this.mesh); clickables.push(this.mesh);
  }
  set(letter, state = 'idle') { this.letter = letter; this.state = state; this.hover = false; this.paint(); }
  setState(state) { this.state = state; this.paint(); }
  paint() {
    const g = this.ctx, w = 256, h = 256; g.clearRect(0, 0, w, h); g.direction = 'rtl'; g.textBaseline = 'middle';
    let fill = '#fff6df', border = this.accent, text = '#2a1b5e';
    if (this.state === 'hover' || (this.state === 'idle' && this.hover)) { fill = '#ffe08a'; border = '#ffd166'; }
    if (this.state === 'used') { fill = 'rgba(255,255,255,.05)'; border = 'rgba(255,255,255,.16)'; text = 'rgba(255,255,255,.20)'; }
    if (this.state === 'ok') { fill = '#1f9d55'; border = '#0e6b39'; text = '#ffffff'; }
    rr(g, 10, 14, w - 20, h - 26, 40); g.fillStyle = 'rgba(0,0,0,.35)'; g.fill();
    rr(g, 10, 8, w - 20, h - 26, 40); g.fillStyle = fill; g.fill();
    g.lineWidth = 11; g.strokeStyle = border; g.stroke();
    g.fillStyle = text; g.textAlign = 'center'; g.font = '700 168px Rubik, Arial';
    g.fillText(this.letter, w / 2, h / 2 - 8);
    this.tex.needsUpdate = true;
  }
}

// ---- small static sign maker ----
function makeSign(title, sub, accent, num) {
  const b = new Board(3.9, 0.72, 1300, 240);
  b.paint((g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#1a1047'); gr.addColorStop(1, '#2b1a66');
    rr(g, 6, 6, w - 12, h - 12, 40); g.fillStyle = gr; g.fill();
    g.lineWidth = 7; g.strokeStyle = accent; g.stroke();
    // number medallion on the right
    if (num) {
      g.beginPath(); g.arc(w - 122, h / 2, 72, 0, TAU); g.fillStyle = accent; g.fill();
      g.fillStyle = '#1a1047'; g.font = '700 96px Rubik, Arial'; g.textAlign = 'center'; g.fillText(String(num), w - 122, h / 2 + 4);
    }
    g.fillStyle = '#ffffff'; g.textAlign = 'right';
    fitFont(g, title, w - (num ? 300 : 120), 104, 700); g.fillText(title, w - (num ? 232 : 60), num ? 96 : 104);
    g.fillStyle = accent; g.textAlign = 'center'; g.font = '700 40px Rubik, Arial';
    g.fillText(sub, w / 2 + (num ? 60 : 0), 190);
  });
  b.mesh.material.depthWrite = false;
  return b;
}

// ============================================================================
//  SOUND — everything is synthesised in the browser
// ============================================================================
let AC = null, master = null, ambStarted = false;
function initAudio() {
  if (AC) { if (AC.state === 'suspended') AC.resume().catch(() => {}); return; }
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    master = AC.createGain(); master.gain.value = state.sound ? 0.9 : 0;
    master.connect(AC.destination);
    startAmbient();
    if (AC.state === 'suspended') AC.resume().catch(() => {});
  } catch (e) { AC = null; }
}
function startAmbient() {
  if (!AC || ambStarted) return; ambStarted = true;
  const pad = AC.createGain(); pad.gain.value = 0.055; pad.connect(master);
  const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 0.4; lp.connect(pad);
  [110, 164.81, 220, 329.63].forEach((f, i) => {
    const o = AC.createOscillator(); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = f;
    const g = AC.createGain(); g.gain.value = 0.26 - i * 0.04;
    o.connect(g).connect(lp); o.start();
    const lfo = AC.createOscillator(); lfo.frequency.value = 0.05 + i * 0.017; const lg = AC.createGain(); lg.gain.value = 0.09;
    lfo.connect(lg).connect(g.gain); lfo.start();
  });
  // soft night breeze
  const len = AC.sampleRate * 3, buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.35;
  const src = AC.createBufferSource(); src.buffer = buf; src.loop = true;
  const nlp = AC.createBiquadFilter(); nlp.type = 'lowpass'; nlp.frequency.value = 380;
  const ng = AC.createGain(); ng.gain.value = 0.12;
  src.connect(nlp).connect(ng).connect(master); src.start();
}
function tone(freq, dur = 0.15, type = 'sine', vol = 0.2, delay = 0, f2 = null) {
  if (!AC) return;
  const t0 = AC.currentTime + Math.max(0, delay);
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.014);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(master); o.start(t0); o.stop(t0 + dur + 0.06);
}
function sfxClick() { tone(720, 0.06, 'sine', 0.10); }
function sfxCorrect() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.34, 'triangle', 0.15, i * 0.075)); }
function sfxWrong() { tone(210, 0.16, 'sawtooth', 0.07, 0, 150); tone(140, 0.24, 'sine', 0.12, 0.1, 105); }
function sfxBadge() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.42, 'triangle', 0.16, i * 0.1)); tone(1568, 0.9, 'sine', 0.06, 0.55); }
function sfxCollect() { tone(1318.5, 0.12, 'sine', 0.13); tone(1760, 0.18, 'sine', 0.11, 0.07); }
function sfxFanfare() {
  const seq = [[523.25, 0], [659.25, .12], [783.99, .24], [1046.5, .36], [783.99, .58], [1046.5, .7], [1318.5, .84], [1568, 1.0]];
  seq.forEach(([f, d]) => tone(f, 0.5, 'triangle', 0.16, d));
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(f => tone(f, 1.8, 'sine', 0.055, 1.25));
  tone(130.81, 1.8, 'triangle', 0.07, 1.25);
}
function setSound(on) { state.sound = on; if (master) master.gain.value = on ? 0.9 : 0; const b = $('#bSound'); if (b) b.textContent = on ? '🔊' : '🔈'; }

// ============================================================================
//  SKY · MOON · STARS · GROUND
// ============================================================================
function buildSky() {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { cTop: { value: new THREE.Color(0x060a2c) }, cMid: { value: new THREE.Color(0x3a1f7a) }, cHor: { value: new THREE.Color(0xff9a5c) }, sunDir: { value: new THREE.Vector3(-0.45, 0.03, -0.89).normalize() } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying vec3 vP; uniform vec3 cTop; uniform vec3 cMid; uniform vec3 cHor; uniform vec3 sunDir;' +
      'void main(){ vec3 d = normalize(vP); float h = d.y;' +
      ' vec3 col = mix(cHor, cMid, smoothstep(0.0, 0.20, h));' +
      ' col = mix(col, cTop, smoothstep(0.12, 0.62, h));' +
      ' float s = max(dot(d, normalize(sunDir)), 0.0);' +
      ' col += vec3(1.0, 0.50, 0.25) * pow(s, 16.0) * 0.42;' +
      ' col += vec3(1.0, 0.86, 0.6) * pow(s, 180.0) * 0.45;' +
      ' if (h < 0.0) col = mix(cHor * 0.5, vec3(0.07, 0.05, 0.13), smoothstep(0.0, -0.25, h));' +
      ' gl_FragColor = vec4(col, 1.0); }'
  }));
  scene.add(sky);

  // stars
  const N = 900, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const y = 0.02 + Math.random() * 0.98, a = Math.random() * TAU, r = Math.sqrt(1 - y * y);
    pos[i * 3] = Math.cos(a) * r * 400; pos[i * 3 + 1] = y * 400; pos[i * 3 + 2] = Math.sin(a) * r * 400;
  }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.85, depthWrite: false, fog: false })));

  // moon
  const mo = ctex(256, 256), mg = mo.ctx;
  const gr = mg.createRadialGradient(128, 128, 10, 128, 128, 126);
  gr.addColorStop(0, 'rgba(255,248,220,1)'); gr.addColorStop(0.34, 'rgba(255,240,200,.95)'); gr.addColorStop(0.42, 'rgba(255,230,170,.45)'); gr.addColorStop(1, 'rgba(255,220,150,0)');
  mg.fillStyle = gr; mg.fillRect(0, 0, 256, 256);
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: mo.tex, transparent: true, depthWrite: false, fog: false }));
  moon.position.set(140, 155, -280); moon.scale.set(58, 58, 1); scene.add(moon);
}

function buildGround() {
  // sand — big circle with soft speckle texture
  const so = ctex(256, 256), sg = so.ctx;
  sg.fillStyle = '#a37a56'; sg.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { const v = (Math.random() * 30 - 15) | 0; sg.fillStyle = 'rgba(' + (163 + v) + ',' + (122 + v) + ',' + (86 + v) + ',.5)'; sg.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); }
  so.tex.wrapS = so.tex.wrapT = THREE.RepeatWrapping; so.tex.repeat.set(28, 28);
  mesh(world, G.disc, new THREE.MeshLambertMaterial({ map: so.tex }), 0, -0.05, 0, 260, 260, 1, 0, -Math.PI / 2);

  // plaza mosaic
  const po = ctex(1024, 1024), g = po.ctx, cx = 512, cy = 512, R = 512;
  g.fillStyle = '#d9c191'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, i * TAU / 12, (i + 1) * TAU / 12); g.closePath(); g.fillStyle = i % 2 ? 'rgba(110,70,30,.055)' : 'rgba(255,255,255,.05)'; g.fill(); }
  [0.22, 0.30, 0.46, 0.62, 0.78].forEach(f => { g.beginPath(); g.arc(cx, cy, R * f, 0, TAU); g.strokeStyle = 'rgba(122,84,42,.32)'; g.lineWidth = 4; g.stroke(); });
  for (let i = 0; i < 24; i++) { const a = i * TAU / 24; g.beginPath(); g.moveTo(cx + Math.cos(a) * R * .22, cy + Math.sin(a) * R * .22); g.lineTo(cx + Math.cos(a) * R * .90, cy + Math.sin(a) * R * .90); g.strokeStyle = 'rgba(122,84,42,.18)'; g.lineWidth = 3; g.stroke(); }
  // outer night-blue border with gold diamonds
  g.beginPath(); g.arc(cx, cy, R * .995, 0, TAU); g.arc(cx, cy, R * .915, 0, TAU, true); g.fillStyle = '#241353'; g.fill();
  [0.915, 0.995].forEach(f => { g.beginPath(); g.arc(cx, cy, R * f, 0, TAU); g.strokeStyle = '#d9a93a'; g.lineWidth = 5; g.stroke(); });
  for (let i = 0; i < 36; i++) {
    const a = i * TAU / 36, x = cx + Math.cos(a) * R * .955, y = cy + Math.sin(a) * R * .955;
    g.save(); g.translate(x, y); g.rotate(a + Math.PI / 4); g.fillStyle = i % 2 ? '#ffd166' : '#8ce7ff'; g.fillRect(-9, -9, 18, 18); g.restore();
  }
  // centre medallion
  g.beginPath(); g.arc(cx, cy, R * .215, 0, TAU); g.fillStyle = '#2a1b5e'; g.fill();
  g.beginPath(); g.arc(cx, cy, R * .215, 0, TAU); g.strokeStyle = '#d9a93a'; g.lineWidth = 20; g.stroke();
  starPath(g, cx, cy, R * .165, R * .066, 8, 0); g.fillStyle = '#ffd166'; g.fill();
  g.beginPath(); g.arc(cx, cy, R * .07, 0, TAU); g.fillStyle = '#2a1b5e'; g.fill();
  g.beginPath(); g.arc(cx, cy, R * .07, 0, TAU); g.strokeStyle = '#ffd166'; g.lineWidth = 8; g.stroke();
  // speckle
  for (let i = 0; i < 1400; i++) { g.fillStyle = 'rgba(90,60,25,.06)'; g.fillRect(Math.random() * 1024, Math.random() * 1024, 3, 3); }
  const plazaTex = po.tex; plazaTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  mesh(world, G.disc, new THREE.MeshLambertMaterial({ map: plazaTex }), 0, 0, 0, 14, 14, 1, 0, -Math.PI / 2);

  // distant dunes
  const dunes = [[-78, 30, 62, 13, 30, 0x2f2358], [72, 44, 54, 10, 26, 0x281d4c], [-55, -72, 52, 12, 28, 0x332660], [64, -66, 60, 11, 30, 0x2b2054], [0, -110, 90, 16, 34, 0x261c4a], [-115, -10, 55, 14, 30, 0x2e2356], [118, 0, 60, 12, 28, 0x2a1f50], [12, 105, 80, 14, 34, 0x281e52]];
  dunes.forEach(([x, z, sx, sy, sz, c]) => mesh(world, G.ico, lam(c), x, -1.5, z, sx, sy, sz, Math.random() * 3));
}

// ============================================================================
//  NATURE · LANTERNS · MONUMENT · GATE · GUIDE
// ============================================================================
const glowCache = new Map();
function glowSprite(parent, x, y, z, s = 1.2, rgb = '255,214,140') {
  let tex = glowCache.get(rgb);
  if (!tex) {
    const o = ctex(128, 128), g = o.ctx, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(' + rgb + ',1)'); gr.addColorStop(0.3, 'rgba(' + rgb + ',.55)'); gr.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); tex = o.tex; glowCache.set(rgb, tex);
  }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  sp.position.set(x, y, z); sp.scale.set(s, s, 1); parent.add(sp); return sp;
}
function tree(x, z, s = 1, blossom = false) {
  const t = new THREE.Group(); t.position.set(x, 0, z); t.rotation.y = Math.random() * TAU; world.add(t);
  mesh(t, G.cyl8, lam(0x6b452c), 0, 1.0 * s, 0, 0.17 * s, 2.0 * s, 0.17 * s);
  mesh(t, G.cyl8, lam(0x5d3b25), 0.22 * s, 1.7 * s, 0.05 * s, 0.09 * s, 1.2 * s, 0.09 * s, 0, 0, -0.5);
  const cols = blossom ? [0xe58fb5, 0xd97aa5, 0xf2a9c6] : [0x2f613f, 0x27543a, 0x38704a];
  const blobs = [[0, 2.5, 0, 1.0], [.65, 2.25, .15, .72], [-.6, 2.3, -.1, .76], [.15, 2.1, -.55, .7], [-.2, 2.2, .6, .72], [.1, 2.95, .05, .66], [-.45, 2.85, .3, .5]];
  blobs.forEach(([bx, by, bz, bs], i) => mesh(t, G.ico, lam(cols[i % cols.length], { flatShading: true }), bx * s, by * s, bz * s, bs * s, bs * 0.8 * s, bs * s, i));
  return t;
}
function palm(x, z, s = 1) {
  const p = new THREE.Group(); p.position.set(x, 0, z); world.add(p);
  mesh(p, G.cyl8, lam(0x7a5634), 0, 2.1 * s, 0, 0.18 * s, 4.2 * s, 0.18 * s);
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * TAU;
    mesh(p, G.ico, lam(i % 2 ? 0x2c6b45 : 0x357a50, { flatShading: true }), Math.cos(a) * 0.95 * s, (4.05 - (i % 2) * 0.12) * s, Math.sin(a) * 0.95 * s, 0.20 * s, 0.06 * s, 1.0 * s, Math.PI / 2 - a, 0.32);
  }
  mesh(p, G.sph, lam(0x5a3b22), 0, 4.0 * s, 0, 0.28 * s, 0.24 * s, 0.28 * s);
  return p;
}
const flowerCols = [0xff7eb6, 0xffd166, 0x8ce7ff, 0xb79bff, 0xffa94d];
function bush(x, z, s = 1) {
  mesh(world, G.ico, lam(0x2f613f, { flatShading: true }), x, 0.26 * s, z, 0.5 * s, 0.38 * s, 0.5 * s, Math.random() * 3);
  mesh(world, G.ico, lam(0x3d7a52, { flatShading: true }), x + 0.38 * s, 0.22 * s, z + 0.12 * s, 0.36 * s, 0.3 * s, 0.36 * s, Math.random() * 3);
  for (let i = 0; i < 3; i++) mesh(world, G.sph, bas(flowerCols[((i + (x * 7 | 0)) % flowerCols.length + flowerCols.length) % flowerCols.length]), x + (Math.random() - .5) * 0.8 * s, 0.42 * s + Math.random() * .12, z + (Math.random() - .5) * 0.8 * s, 0.06 * s, 0.06 * s, 0.06 * s);
}
function lampPost(x, z, h = 2.6, rgb = '255,214,140', col = 0xffe2a8) {
  const g = new THREE.Group(); g.position.set(x, 0, z); world.add(g);
  mesh(g, G.cyl8, lam(0x2a2140), 0, h / 2, 0, 0.06, h, 0.06);
  mesh(g, G.cyl8, lam(0x2a2140), 0, h - 0.05, 0, 0.2, 0.05, 0.2);
  mesh(g, G.cyl8, lam(0x2a2140), 0, 0.05, 0, 0.18, 0.1, 0.18);
  mesh(g, G.sph, bas(col), 0, h + 0.1, 0, 0.13, 0.13, 0.13);
  glowSprite(g, 0, h + 0.1, 0, 1.6, rgb);
  mesh(g, G.cone, lam(0xd4a017), 0, h + 0.27, 0, 0.15, 0.15, 0.15);
}
function buildNature() {
  // avenue trees & blossom garden trees
  [[-2.6, -11.6, 1.12, 0], [2.6, -11.6, 1.0, 0], [-11.0, -2.4, 1.02, 0], [-11.5, 3.4, 0.88, 1], [11.0, -2.4, 1.05, 0], [11.5, 3.4, 0.95, 1], [-9.4, 8.7, 0.92, 0], [9.4, 8.7, 0.98, 1], [-2.4, 13.5, 0.95, 0], [2.4, 13.5, 0.95, 0]].forEach(t => tree(t[0], t[1], t[2], !!t[3]));
  // far silhouette trees for depth
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.26, r = 19 + (i % 3) * 2.6; tree(Math.sin(a) * r, Math.cos(a) * r, 1.5 + (i % 3) * 0.25, i % 4 === 0); }
  palm(-4.6, 12.2, 1.05); palm(4.6, 12.2, 1.05);
  [[-11.9, -6.3, 1.0], [11.9, -6.3, 1.0], [-12.4, 0.3, .8], [12.4, 0.3, .8], [-8.6, 9.6, .9], [8.6, 9.6, .9], [-6.8, -11.0, .85], [6.8, -11.0, .85], [-3.6, -12.6, .8], [3.6, -12.6, .8], [-13.0, 4.9, .9], [13.0, 4.9, .9], [-13.1, -3.2, .9], [13.1, -3.2, .9]].forEach(b => bush(b[0], b[1], b[2]));
  [[-8.8, -8.8], [8.8, -8.8], [-12.5, -1.0], [12.5, -1.0], [-12.7, 6.7], [12.7, 6.7]].forEach(p => lampPost(p[0], p[1]));
  lampPost(-2.1, 12.35 - 0.02, 2.7, '255,224,150'); lampPost(2.1, 12.35 - 0.02, 2.7, '255,224,150');
}

// fireflies
const FF = { n: 150, pts: null, base: [] };
function buildFireflies() {
  const pos = new Float32Array(FF.n * 3);
  for (let i = 0; i < FF.n; i++) {
    const a = Math.random() * TAU, r = 1.5 + Math.random() * 11.2;
    FF.base.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, y: 0.5 + Math.random() * 3.4, ph: Math.random() * TAU, sp: 0.3 + Math.random() * 0.5 });
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  FF.pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffe9a8, size: 0.085, sizeAttenuation: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
  world.add(FF.pts);
}
function updateFireflies(t) {
  const arr = FF.pts.geometry.attributes.position.array;
  for (let i = 0; i < FF.n; i++) {
    const b = FF.base[i];
    arr[i * 3] = b.x + Math.sin(t * b.sp + b.ph) * 0.6;
    arr[i * 3 + 1] = b.y + Math.sin(t * 0.7 + b.ph * 2) * 0.35;
    arr[i * 3 + 2] = b.z + Math.cos(t * b.sp * 0.8 + b.ph) * 0.6;
  }
  FF.pts.geometry.attributes.position.needsUpdate = true;
}

// ---- the heart of the plaza: an open book, a ring of letters rising from it ----
let LOGO = null;
function drawLogo(g, x, y, w, h, bg = '#ffffff', pad = 0.07) {
  rr(g, x, y, w, h, Math.min(w, h) * 0.14); g.fillStyle = bg; g.fill();
  if (!LOGO) return;
  const s = Math.min((w * (1 - pad * 2)) / LOGO.naturalWidth, (h * (1 - pad * 2)) / LOGO.naturalHeight);
  const dw = LOGO.naturalWidth * s, dh = LOGO.naturalHeight * s;
  g.drawImage(LOGO, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}
const ALPHA = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'];
const ringLetters = [];
let titleSprite = null;

function letterTex(ch, size = 150) {
  const o = ctex(160, 160), g = o.ctx;
  g.clearRect(0, 0, 160, 160); g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(255,170,60,.95)'; g.shadowBlur = 22;
  g.font = '700 ' + size + 'px Rubik, Arial';
  g.fillStyle = '#ffe9a8'; g.fillText(ch, 80, 84); g.fillText(ch, 80, 84);
  g.shadowBlur = 0; g.fillStyle = '#fffbe6'; g.fillText(ch, 80, 84);
  return o.tex;
}
function buildMonument() {
  const M = new THREE.Group(); world.add(M);
  // steps
  mesh(M, G.cyl, lam(0xcdb689), 0, 0.07, 0, 2.85, 0.14, 2.85);
  mesh(M, G.cyl, lam(0xdcc79b), 0, 0.21, 0, 2.4, 0.14, 2.4);
  mesh(M, G.cyl, lam(0xf0ddb5), 0, 0.34, 0, 2.0, 0.12, 2.0);
  // pedestal
  mesh(M, G.box, lam(0x2a1b5e), 0, 0.94, 0, 1.78, 1.06, 1.08);
  mesh(M, G.box, lam(0xd4a017), 0, 1.48, 0, 1.9, 0.07, 1.2);
  mesh(M, G.box, lam(0xd4a017), 0, 0.42, 0, 1.9, 0.07, 1.2);
  // welcome board on the front (south) of the pedestal
  const wb = new Board(1.66, 1.0, 1200, 720);
  wb.mesh.position.set(0, 0.95, 0.552); M.add(wb.mesh); wb.mesh.material.depthWrite = false;
  wb.paint((g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#150d3d'); gr.addColorStop(1, '#2c1a68');
    rr(g, 4, 4, w - 8, h - 8, 34); g.fillStyle = gr; g.fill(); g.lineWidth = 8; g.strokeStyle = '#ffd166'; g.stroke();
    drawLogo(g, 46, 150, 320, 400, '#ffffff', 0.06);
    g.textAlign = 'right';
    g.fillStyle = '#ffd166'; fitFont(g, 'עולם השפה העברית', 720, 100, 700); g.fillText('עולם השפה העברית', 1145, 180);
    g.fillStyle = '#ffffff'; g.font = '700 56px Rubik, Arial'; g.fillText('שבוע השפה העברית', 1145, 292);
    g.fillStyle = '#d6cdff'; g.font = '500 40px Rubik, Arial'; g.fillText('בית הספר הממלכתי לתקשורת „אשלים” · אופקים', 1145, 364);
    g.beginPath(); g.moveTo(420, 438); g.lineTo(1145, 438); g.strokeStyle = 'rgba(255,209,102,.5)'; g.lineWidth = 3; g.stroke();
    g.fillStyle = '#ffd166'; g.font = '700 46px Rubik, Arial'; g.fillText('יוצר האפליקציה: אשר נחמני', 1145, 520);
    g.fillStyle = '#b3a8e0'; g.font = '500 25px Rubik, Arial'; g.fillText('רפרנט חשיבה מחשובית ורובוטיקה · מדריך תקשוב מחוז דרום · מורה בבית הספר „אשלים” אופקים', 1145, 600);
  });

  // open book (a lectern facing the entrance)
  const bk = new THREE.Group(); bk.position.set(0, 1.84, 0.02); bk.rotation.x = -0.95; M.add(bk);
  mesh(bk, G.box, lam(0x3b1d7a), 0, 0, 0, 1.86, 0.085, 1.22);
  mesh(bk, G.box, lam(0xd4a017), 0, -0.02, 0.6, 1.86, 0.1, 0.05);
  mesh(bk, G.cyl, lam(0xd4a017), 0, 0.06, -0.61, 0.05, 1.2, 0.05, 0, Math.PI / 2, 0);
  const pg = ctex(300, 380), pgg = pg.ctx;
  pgg.fillStyle = '#fff6dc'; pgg.fillRect(0, 0, 300, 380);
  pgg.fillStyle = '#7c2d12'; pgg.font = '700 58px Rubik, Arial'; pgg.textAlign = 'center'; pgg.fillText('מילון', 150, 66);
  pgg.strokeStyle = 'rgba(120,80,30,.35)'; pgg.lineWidth = 4;
  for (let y = 118; y < 356; y += 36) { pgg.beginPath(); pgg.moveTo(28, y); pgg.lineTo(28 + (y % 3 ? 242 : 170), y); pgg.stroke(); }
  const pageMat = new THREE.MeshBasicMaterial({ map: pg.tex, side: THREE.DoubleSide, toneMapped: false });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.08), pageMat); pl.position.set(-0.43, 0.078, 0); pl.rotation.set(-Math.PI / 2, 0, 0.15); bk.add(pl);
  const pr = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.08), pageMat); pr.position.set(0.43, 0.078, 0); pr.rotation.set(-Math.PI / 2, 0, -0.15); bk.add(pr);

  // glowing halo and the rotating ring of the 22 letters
  glowSprite(M, 0, 2.35, 0, 4.2, '255,205,110');
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.35 });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.018, 8, 72), ringMat); halo.position.set(0, 3.32, 0); halo.rotation.x = Math.PI / 2; M.add(halo);
  const halo2 = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.012, 8, 60), ringMat); halo2.position.set(0, 2.72, 0); halo2.rotation.x = Math.PI / 2; M.add(halo2);
  ALPHA.forEach((ch, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: letterTex(ch), transparent: true, depthWrite: false, fog: false }));
    sp.scale.set(0.52, 0.52, 1); M.add(sp); ringLetters.push(sp);
  });
  // floating title (billboard)
  const tt = ctex(1400, 420), tg = tt.ctx; tg.clearRect(0, 0, 1400, 420); tg.direction = 'rtl'; tg.textAlign = 'center'; tg.textBaseline = 'middle';
  tg.shadowColor = 'rgba(255,150,60,.9)'; tg.shadowBlur = 30;
  tg.font = '700 124px Rubik, Arial'; tg.fillStyle = '#ffe6a8'; tg.fillText('עולם השפה העברית', 700, 145);
  tg.shadowBlur = 12; tg.font = '700 54px Rubik, Arial'; tg.fillStyle = '#ffffff'; tg.fillText('שבוע השפה העברית · בית הספר „אשלים” · אופקים', 700, 285);
  tg.shadowBlur = 0; tg.font = '500 40px Rubik, Arial'; tg.fillStyle = '#d9d0ff'; tg.fillText('ארבע תחנות · חמישה אותות מוסתרים · תעודה אחת', 700, 362);
  titleSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tt.tex, transparent: true, depthWrite: false, fog: false }));
  titleSprite.position.set(0, 5.15, 0); titleSprite.scale.set(6.9, 2.07, 1); M.add(titleSprite);

  // warm light at the heart of the plaza
  const pl2 = new THREE.PointLight(0xffd08a, 26, 26, 2); pl2.position.set(0, 2.5, 1.2); M.add(pl2);
}

// ---- entrance gate (south) with the school logo ----
function buildGate() {
  const g = new THREE.Group(); g.position.set(0, 0, 12.65); world.add(g);
  const stone = lam(0xe6d2a8), stone2 = lam(0xcbb488);
  [-2.5, 2.5].forEach(x => {
    mesh(g, G.box, stone, x, 1.72, 0, 0.56, 3.44, 0.56);
    mesh(g, G.box, stone2, x, 0.22, 0, 0.82, 0.44, 0.82);
    mesh(g, G.box, stone2, x, 3.46, 0, 0.74, 0.14, 0.74);
    mesh(g, G.sph, bas(0xffe2a8), x, 3.72, 0, 0.16, 0.16, 0.16);
    glowSprite(g, x, 3.72, 0, 1.6, '255,214,140');
    mesh(g, G.cone, lam(0xd4a017), x, 3.97, 0, 0.2, 0.26, 0.2);
  });
  const b = new Board(6.0, 1.45, 1500, 360); b.mesh.position.set(0, 2.85, 0); b.mesh.rotation.y = Math.PI; g.add(b.mesh); b.mesh.material.depthWrite = false;
  b.paint((gg, w, h) => {
    const gr = gg.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#170e40'); gr.addColorStop(1, '#2c1a68');
    rr(gg, 5, 5, w - 10, h - 10, 38); gg.fillStyle = gr; gg.fill(); gg.lineWidth = 8; gg.strokeStyle = '#ffd166'; gg.stroke();
    drawLogo(gg, 40, 36, 260, 288, '#ffffff', 0.06);
    gg.textAlign = 'right';
    gg.fillStyle = '#ffffff'; fitFont(gg, 'ברוכים הבאים לשבוע השפה העברית', 1130, 94, 700); gg.fillText('ברוכים הבאים לשבוע השפה העברית', 1470, 104);
    gg.fillStyle = '#ffd166'; gg.font = '700 50px Rubik, Arial'; gg.fillText('בית הספר הממלכתי לתקשורת „אשלים” · אופקים', 1470, 212);
    gg.fillStyle = '#d6cdff'; gg.font = '500 40px Rubik, Arial'; gg.fillText('יוצר האפליקציה: אשר נחמני', 1470, 288);
  });
}

// ---- how-to board beside the start point ----
function buildGuideBoard() {
  const b = new Board(1.95, 1.3, 900, 600);
  b.mesh.position.set(-4.05, 1.5, 10.35); b.mesh.rotation.y = Math.atan2(4.05, -0.75); world.add(b.mesh); b.mesh.material.depthWrite = false;
  b.paint((g, w, h) => {
    panelBG(g, w, h, '#8ce7ff', 'rgba(14,10,44,.94)');
    g.textAlign = 'right'; g.fillStyle = '#8ce7ff'; g.font = '700 56px Rubik, Arial'; g.fillText('מפת העולם ואיך מטיילים', w - 46, 70);
    const lines = [
      ['#7fb4ff', '1 · בית הדפוס – המילים שאליעזר בן־יהודה חידש'],
      ['#86e6a2', '2 · גן הניבים – משלימים ניבים וביטויים'],
      ['#ffb659', '3 · סדנת האותיות – בונים מילה אות אחר אות'],
      ['#c4a8ff', '4 · גשר ההפכים – מוצאים את המילה ההפוכה'],
      ['#ffd166', 'חמישה אותות זהובים מסתתרים בעולם – מצאו אותם!'],
      ['#ffd166', 'אחרי ארבעה אותות, התעודה מחכה על הבמה שממול']
    ];
    g.font = '500 35px Rubik, Arial';
    let y = 158;
    for (const [c, t] of lines) {
      g.beginPath(); g.arc(w - 62, y, 11, 0, TAU); g.fillStyle = c; g.fill();
      fitFont(g, t, w - 150, 35, 500);
      g.fillStyle = '#f2eeff'; g.fillText(t, w - 96, y);
      y += 64;
    }
    g.fillStyle = '#b9b0e6'; g.font = '500 30px Rubik, Arial'; g.textAlign = 'center';
    g.fillText('במשקפי VR: מכוונים לקרן, הדק בוחר. במסך: גוררים, WASD או לחיצה על הרצפה.', w / 2, h - 45);
  });
}

// ============================================================================
//  THE FOUR STATIONS — content
// ============================================================================
const ST_CFG = {
  1: {
    title: 'בית הדפוס', titleFull: 'בית הדפוס של אליעזר בן־יהודה', sub: 'המילים שהוא חידש', signTitle: 'בית הדפוס של „הצבי”', signSub: 'תחנה 1 · המילים שחידש אליעזר בן־יהודה',
    accent: '#7fb4ff', accentHex: 0x6fa8ff, badge: 'חוקר/ת המילים', badgeIcon: '📜',
    rounds: [
      { q: 'איזו מילה חידש אליעזר בן־יהודה ונקלטה בשפה?', opts: ['אבחמץ', 'גלידה', 'נמנמה'], a: 1, ex: 'גלידה! קינוח קפוא ומתוק. בן־יהודה חידש את המילה על פי gelato האיטלקית.' },
      { q: 'איזו מילה חידש אליעזר בן־יהודה ונקלטה בשפה?', opts: ['בדורה', 'מקולית', 'עיתון'], a: 2, ex: 'עיתון! בן־יהודה גם הוציא לאור עיתון משלו בעברית – „הצבי”.' },
      { q: 'איזו מילה חידש אליעזר בן־יהודה ונקלטה בשפה?', opts: ['רכבת', 'מדלק', 'חליקה'], a: 0, ex: 'רכבת! כלי תחבורה הנע על פסים – מן השורש ר.כ.ב.' },
      { q: 'איזו מילה חידש אליעזר בן־יהודה ונקלטה בשפה?', opts: ['אברון', 'מילון', 'עמונות'], a: 1, ex: 'מילון! ספר שמרכז מילים ופירושן – המילה הראשונה שחידש בן־יהודה.' },
      { q: 'איזו מילה חידש אליעזר בן־יהודה ונקלטה בשפה?', opts: ['שח רחוק', 'מגבת', 'בטוב תלינו'], a: 1, ex: 'מגבת! בד שמנגבים בו אחרי הרחצה.' },
      { q: 'איזו מילה חידש אליעזר בן־יהודה ונקלטה בשפה?', opts: ['חליקה', 'משקפת', 'אבחמץ'], a: 1, ex: 'משקפת! מכשיר שמקרב למרחק – מן השורש ש.ק.ף.' }
    ]
  },
  2: {
    title: 'גן הניבים', titleFull: 'גן הניבים', sub: 'ניבים וביטויים', signTitle: 'גן הניבים', signSub: 'תחנה 2 · משלימים את המילה החסרה בניב',
    accent: '#86e6a2', accentHex: 0x6fdd8f, badge: 'אלוף/ת הניבים', badgeIcon: '🌿',
    rounds: [
      { q: 'השלימו את הניב: „הוא ______ את הכובע” (הודה שטעה).', opts: ['אָכַל', 'לָבַשׁ', 'מָצָא'], a: 0, ex: '„אכל את הכובע” – הודה בטעותו.' },
      { q: 'השלימו את הניב: „לִ______ את הקרח” (התחילו בשיחה, הסירו את המבוכה).', opts: ['לִשְׁמֹר', 'לִשְׁבּוֹר', 'לִשְׁכֹּחַ'], a: 1, ex: '„לשבור את הקרח” – להסיר מבוכה ולהתחיל לדבר.' },
      { q: 'השלימו את הניב: „הוא יצא מ______” (התרגש מאוד).', opts: ['מִגְדָּרוֹ', 'מִבֵּיתוֹ', 'מִכִּתָּתוֹ'], a: 0, ex: '„יצא מגדרו” – התרגש עד מאוד.' },
      { q: 'השלימו את הניב: „הוא הפיל את ה______” (הבין סוף־סוף).', opts: ['אַרְנָק', 'אֹזֶן', 'אָסִימוֹן'], a: 2, ex: '„הפיל את האסימון” – סוף־סוף הבין.' },
      { q: 'השלימו את הניב: „היא אחזה את השור ב______” (התמודדה עם הבעיה).', opts: ['קַרְנָיו', 'זְנָבוֹ', 'רַגְלָיו'], a: 0, ex: '„אחז את השור בקרניו” – ניגש ישר אל הבעיה.' },
      { q: 'השלימו את הניב: „הוא טמן את ראשו ב______” (התעלם ממה שקורה).', opts: ['חֹרֶשׁ', 'חָצֵר', 'חוֹל'], a: 2, ex: '„טמן את ראשו בחול” – התעלם, כמו יען שמסתיר ראשו בחול.' }
    ]
  },
  3: {
    title: 'סדנת האותיות', titleFull: 'סדנת האותיות', sub: 'בונים מילים אות אחר אות', signTitle: 'סדנת האותיות', signSub: 'תחנה 3 · לוחצים על האותיות לפי הסדר הנכון',
    accent: '#ffb659', accentHex: 0xffa94d, badge: 'בונה המילים', badgeIcon: '🔤', letters: true,
    rounds: [
      { word: 'גלידה', tiles: ['ד', 'ג', 'ה', 'ל', 'י'], clue: 'קינוח קפוא ומתוק', ex: 'גלידה – חידוש של אליעזר בן־יהודה!' },
      { word: 'עיתון', tiles: ['ת', 'ע', 'ן', 'י', 'ו'], clue: 'בן־יהודה הוציא לאור אחד כזה: „הצבי”', ex: 'עיתון – כתב־עת בעברית. גם זה חידוש של בן־יהודה!' },
      { word: 'מגהץ', tiles: ['ה', 'ץ', 'מ', 'ג'], clue: 'מכשיר שמחליק קמטים בבגדים', ex: 'מגהץ – מכשיר שמסיר קמטים מן הבד.' },
      { word: 'משקפת', tiles: ['ק', 'ת', 'מ', 'ש', 'פ'], clue: 'מכשיר שמקרב דברים רחוקים לעיניים', ex: 'משקפת – מכשיר לראייה למרחק.' }
    ]
  },
  4: {
    title: 'גשר ההפכים', titleFull: 'גשר ההפכים', sub: 'מוצאים מילה הפוכה', signTitle: 'גשר ההפכים', signSub: 'תחנה 4 · בוחרים את המילה ההפוכה',
    accent: '#c4a8ff', accentHex: 0xb79bff, badge: 'מאזן/ת ההפכים', badgeIcon: '🌉',
    rounds: [
      { q: 'מה ההפך של „גָּדוֹל”?', opts: ['קָטָן', 'אָרֹךְ', 'מָהִיר'], a: 0, ex: 'גדול ↔ קטן.' },
      { q: 'מה ההפך של „יוֹם”?', opts: ['בֹּקֶר', 'לַיְלָה', 'שָׁנָה'], a: 1, ex: 'יום ↔ לילה.' },
      { q: 'מה ההפך של „אוֹר”?', opts: ['שֶׁמֶשׁ', 'צֵל', 'חֹשֶׁךְ'], a: 2, ex: 'אור ↔ חושך.' },
      { q: 'מה ההפך של „שָׂמֵחַ”?', opts: ['עָצוּב', 'כּוֹעֵס', 'עָיֵף'], a: 0, ex: 'שמח ↔ עצוב.' },
      { q: 'מה ההפך של „אֱמֶת”?', opts: ['סֵדֶר', 'שֶׁקֶר', 'צֶדֶק'], a: 1, ex: 'אמת ↔ שקר.' },
      { q: 'מה ההפך של „מָהִיר”?', opts: ['חָזָק', 'גָּבֹהַּ', 'אִטִּי'], a: 2, ex: 'מהיר ↔ איטי.' }
    ]
  }
};
const ST_POS = { 1: [-5.66, -5.66], 2: [5.66, -5.66], 3: [-5.66, 5.66], 4: [5.66, 5.66] };
const ST_OFFSET = 2.85;
const stations = {};
let finale = null;

function makePad(x, z, color, num) {
  const g = new THREE.Group(); g.position.set(x, 0.022, z); world.add(g);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.74, 0.95, 64), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 }));
  ring.rotation.x = -Math.PI / 2; g.add(ring);
  const fill = new THREE.Mesh(new THREE.CircleGeometry(0.73, 48), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.14 }));
  fill.rotation.x = -Math.PI / 2; g.add(fill);
  const o = ctex(128, 128), c = o.ctx; c.clearRect(0, 0, 128, 128); c.textAlign = 'center'; c.textBaseline = 'middle';
  if (num === '*') { starPath(c, 64, 66, 50, 23, 5); c.fillStyle = '#fff2c2'; c.fill(); }
  else { c.fillStyle = '#ffffff'; c.font = '700 88px Rubik, Arial'; c.fillText(String(num), 64, 70); }
  const nm = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: o.tex, transparent: true, depthWrite: false }));
  nm.rotation.x = -Math.PI / 2; nm.position.y = 0.012; g.add(nm);
  return g;
}

function stationBase(k) {
  const cfg = ST_CFG[k], [x, z] = ST_POS[k], R = Math.hypot(x, z);
  const ry = Math.atan2(-x, -z);
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
  const dx = -x / R, dz = -z / R;
  const stand = { x: x + dx * ST_OFFSET, z: z + dz * ST_OFFSET, yaw: ry };
  makePad(stand.x, stand.z, cfg.accentHex, k);
  const st = { k, cfg, g, ry, stand, round: 0, done: false, locked: false, feedback: null, solved: 0, tileBtns: [], failedRound: null };
  // sign, question board
  const sgn = makeSign(cfg.signTitle, cfg.signSub, cfg.accent, k); sgn.mesh.position.set(0, 3.46, 0.25); g.add(sgn.mesh);
  st.board = new Board(1.95, 1.28, 1024, 672); st.board.mesh.position.set(0, 1.73, 0.98); g.add(st.board.mesh); st.board.mesh.material.depthWrite = false;
  if (!cfg.letters) {
    st.opts = [0, 1, 2].map(i => new OptButton(g, [0.63, 0, -0.63][i], 0.86, 1.03, cfg.accent));
    st.opts.forEach((b, i) => { b.mesh.userData.onClick = () => answerChoice(st, i); });
  }
  // soft accent light above the station
  const pl = new THREE.PointLight(cfg.accentHex, 9, 12, 2); pl.position.set(0, 2.9, 1.3); g.add(pl);
  glowSprite(g, 0, 3.0, 0.7, 2.4, hexToRgb(cfg.accentHex));
  return st;
}
function hexToRgb(h) { return ((h >> 16) & 255) + ',' + ((h >> 8) & 255) + ',' + (h & 255); }
function stLocal(k, x, y, z) { const v = new THREE.Vector3(x, y, z); stations[k].g.updateMatrixWorld(true); return v.applyMatrix4(stations[k].g.matrixWorld); }

// ---- station 1: printing house + Ben-Yehuda ----
function buildPress(st) {
  const g = st.g;
  // stone wall texture with an arch and two lit windows
  const wc = ctex(1024, 600), q = wc.ctx;
  q.fillStyle = '#d8bf90'; q.fillRect(0, 0, 1024, 600);
  q.strokeStyle = 'rgba(120,85,45,.28)'; q.lineWidth = 3;
  for (let r = 0; r < 10; r++) { const y = r * 60; q.beginPath(); q.moveTo(0, y); q.lineTo(1024, y); q.stroke(); for (let cix = 0; cix < 12; cix++) { const x = cix * 90 + (r % 2 ? 45 : 0); q.beginPath(); q.moveTo(x, y); q.lineTo(x, y + 60); q.stroke(); } }
  // arch doorway glow
  q.beginPath(); q.moveTo(352, 600); q.lineTo(352, 380); q.arc(512, 380, 160, Math.PI, 0); q.lineTo(672, 600); q.closePath();
  const ag = q.createLinearGradient(0, 240, 0, 600); ag.addColorStop(0, '#ffdc8f'); ag.addColorStop(.55, '#f09a3c'); ag.addColorStop(1, '#5a2c12'); q.fillStyle = ag; q.fill();
  q.lineWidth = 16; q.strokeStyle = '#6b452c'; q.stroke();
  // windows
  [[150, 330], [874, 330]].forEach(([wx, wy]) => {
    q.beginPath(); q.moveTo(wx - 52, wy + 110); q.lineTo(wx - 52, wy); q.arc(wx, wy, 52, Math.PI, 0); q.lineTo(wx + 52, wy + 110); q.closePath(); q.fillStyle = '#ffd98a'; q.fill(); q.lineWidth = 10; q.strokeStyle = '#6b452c'; q.stroke();
    q.beginPath(); q.moveTo(wx, wy - 52); q.lineTo(wx, wy + 110); q.moveTo(wx - 52, wy + 20); q.lineTo(wx + 52, wy + 20); q.strokeStyle = '#6b452c'; q.lineWidth = 6; q.stroke();
  });
  // „הצבי” plaque
  rr(q, 402, 52, 220, 96, 18); q.fillStyle = '#2a1b5e'; q.fill(); q.lineWidth = 5; q.strokeStyle = '#d4a017'; q.stroke();
  q.fillStyle = '#ffd166'; q.font = '700 72px Rubik, Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('הצבי', 512, 104);
  const wallMat = new THREE.MeshBasicMaterial({ map: wc.tex, toneMapped: false });
  mesh(g, G.box, lam(0xbfa271), 0, 1.6, -1.58, 5.4, 3.2, 0.4);
  const wp = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 3.2), wallMat); wp.position.set(0, 1.6, -1.375); g.add(wp);
  mesh(g, G.box, lam(0xb08f5f), 0, 3.26, -1.5, 5.7, 0.16, 0.72);
  mesh(g, G.box, lam(0xcbb488), 0, 0.06, -1.05, 2.7, 0.12, 0.7);
  // warm window lights
  glowSprite(g, -2.2, 1.98, -1.2, 1.7, '255,210,130'); glowSprite(g, 2.2, 1.98, -1.2, 1.7, '255,210,130');
  glowSprite(g, 0, 1.5, -1.15, 2.6, '255,190,110');

  // --- Eliezer Ben-Yehuda (stylised figure) ---
  const f = new THREE.Group(); f.position.set(-1.92, 0, -0.12); f.rotation.y = 0.28; g.add(f);
  mesh(f, G.cyl, lam(0xc9b184), 0, 0.08, 0, 0.62, 0.16, 0.5);
  mesh(f, G.cyl, lam(0x2b2b3a), -0.12, 0.58, 0, 0.11, 0.8, 0.11); mesh(f, G.cyl, lam(0x2b2b3a), 0.12, 0.58, 0, 0.11, 0.8, 0.11);
  const coatGeo = new THREE.CylinderGeometry(0.27, 0.42, 1.0, 20);
  mesh(f, coatGeo, lam(0x323a63), 0, 1.2, 0);
  mesh(f, G.cyl, lam(0x323a63), -0.37, 1.2, 0.03, 0.09, 0.68, 0.09, 0, 0, -0.22);
  mesh(f, G.cyl, lam(0x323a63), 0.37, 1.2, 0.03, 0.09, 0.68, 0.09, 0, 0, 0.22);
  mesh(f, G.sph, lam(0xf0c9a3), -0.44, 0.88, 0.05, 0.07, 0.07, 0.07); mesh(f, G.sph, lam(0xf0c9a3), 0.44, 0.88, 0.05, 0.07, 0.07, 0.07);
  mesh(f, G.sph, lam(0xf0c9a3), 0, 1.86, 0.02, 0.17, 0.19, 0.17);
  mesh(f, G.sph, lam(0xfafafa), 0, 1.7, 0.11, 0.16, 0.2, 0.13);
  mesh(f, G.sph, lam(0xf0c9a3), 0, 1.86, 0.19, 0.035, 0.04, 0.045);
  mesh(f, G.sph, bas(0x1a1a22), -0.06, 1.9, 0.165, 0.022, 0.024, 0.02); mesh(f, G.sph, bas(0x1a1a22), 0.06, 1.9, 0.165, 0.022, 0.024, 0.02);
  mesh(f, G.box, lam(0xf5f5f5), -0.06, 1.955, 0.16, 0.07, 0.018, 0.02); mesh(f, G.box, lam(0xf5f5f5), 0.06, 1.955, 0.16, 0.07, 0.018, 0.02);
  mesh(f, G.cyl, lam(0x15151c), 0, 2.03, 0.02, 0.27, 0.035, 0.27);
  mesh(f, G.cyl, lam(0x15151c), 0, 2.14, 0.02, 0.175, 0.2, 0.175);
  mesh(f, G.cyl, lam(0xd4a017), 0, 2.065, 0.02, 0.18, 0.035, 0.18);
  // a newspaper in his hand
  const np = ctex(180, 240), ng = np.ctx; ng.fillStyle = '#fff8e2'; ng.fillRect(0, 0, 180, 240); ng.fillStyle = '#2a1b5e'; ng.font = '700 44px Rubik, Arial'; ng.textAlign = 'center'; ng.fillText('הצבי', 90, 48); ng.strokeStyle = 'rgba(60,40,20,.5)'; ng.lineWidth = 4; for (let y = 84; y < 228; y += 24) { ng.beginPath(); ng.moveTo(16, y); ng.lineTo(164, y); ng.stroke(); }
  const npp = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.44), new THREE.MeshBasicMaterial({ map: np.tex, side: THREE.DoubleSide, toneMapped: false }));
  npp.position.set(0.5, 1.08, 0.26); npp.rotation.set(-0.35, -0.25, 0.15); f.add(npp);
  // floating caption
  const cap = new Board(1.5, 0.34, 640, 150); cap.mesh.position.set(-1.92, 2.62, 0.25); g.add(cap.mesh); cap.mesh.material.depthWrite = false;
  cap.paint((gg, w, h) => { gg.clearRect(0, 0, w, h); gg.direction = 'rtl'; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.shadowColor = 'rgba(0,0,0,.7)'; gg.shadowBlur = 12; gg.fillStyle = '#ffd166'; gg.font = '700 56px Rubik, Arial'; gg.fillText('אליעזר בן־יהודה', w / 2, 52); gg.fillStyle = '#ffffff'; gg.font = '500 40px Rubik, Arial'; gg.fillText('1858–1922 · מחיה השפה העברית', w / 2, 112); });

  // --- printing press ---
  const p = new THREE.Group(); p.position.set(1.95, 0, -0.1); p.rotation.y = -0.26; g.add(p);
  mesh(p, G.box, lam(0x7a5230), 0, 0.8, 0, 1.4, 0.1, 0.86);
  [[-0.6, -0.32], [0.6, -0.32], [-0.6, 0.32], [0.6, 0.32]].forEach(([dx, dz]) => mesh(p, G.box, lam(0x5f3d22), dx, 0.4, dz, 0.12, 0.8, 0.12));
  [-0.42, 0.42].forEach(dx => mesh(p, G.cyl8, lam(0x4a2f1a), dx, 1.33, 0, 0.075, 1.1, 0.075));
  mesh(p, G.box, lam(0x4a2f1a), 0, 1.9, 0, 1.04, 0.13, 0.28);
  mesh(p, G.box, lam(0x8a6242), 0, 1.42, 0, 1.0, 0.11, 0.22);
  mesh(p, G.cyl, lam(0x7e6aa8), 0, 1.24, 0, 0.11, 0.9, 0.11, 0, 0, Math.PI / 2);
  mesh(p, G.box, lam(0x6b452c), 0, 0.92, 0.12, 0.62, 0.06, 0.44);
  const sg = ctex(220, 150), sgg = sg.ctx; sgg.fillStyle = '#fff8e2'; sgg.fillRect(0, 0, 220, 150); sgg.fillStyle = '#2a1b5e'; sgg.font = '700 44px Rubik, Arial'; sgg.textAlign = 'center'; sgg.fillText('הצבי', 110, 40); sgg.strokeStyle = 'rgba(60,40,20,.45)'; sgg.lineWidth = 4; for (let y = 66; y < 144; y += 20) { sgg.beginPath(); sgg.moveTo(14, y); sgg.lineTo(206, y); sgg.stroke(); }
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.38), new THREE.MeshBasicMaterial({ map: sg.tex, toneMapped: false })); sh.position.set(0, 0.965, 0.13); sh.rotation.set(-Math.PI / 2 + 0.22, 0, 0); p.add(sh);
  mesh(p, G.box, bas(0xfff6dc), -0.45, 0.88, 0.2, 0.34, 0.05, 0.44, 0.25); mesh(p, G.box, bas(0xfff6dc), -0.45, 0.925, 0.2, 0.32, 0.04, 0.42, 0.37);
  mesh(p, G.cyl, lam(0x1e1b4b), 0.5, 0.9, 0.18, 0.08, 0.14, 0.08);
  glowSprite(g, 1.95, 1.9, 0.3, 1.8, '255,200,120');

  // a small stack of „newspapers” on the floor
  for (let i = 0; i < 4; i++) mesh(g, G.box, bas(0xfff3d6), 1.05 + i * 0.02, 0.045 + i * 0.05, 0.72, 0.46, 0.045, 0.34, i * 0.18);
}

// ---- station 2: the idiom garden ----
function buildGarden(st) {
  const g = st.g;
  const wood = lam(0x6b4a2f), wood2 = lam(0x8a6242);
  // conversation circle (mossy lawn)
  const lawn = new THREE.Mesh(new THREE.CircleGeometry(2.85, 48), new THREE.MeshLambertMaterial({ color: 0x3d6b4d, transparent: true, opacity: 0.75 }));
  lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, 0.012, -0.15); g.add(lawn);
  mesh(g, G.ring, bas(0x86e6a2, { transparent: true, opacity: .5 }), 0, 0.02, -0.15, 2.9, 2.9, 1, 0, -Math.PI / 2);
  // pergola
  [-1.95, 1.95].forEach(x => { mesh(g, G.box, wood, x, 1.5, -1.05, 0.16, 3.0, 0.16); mesh(g, G.box, wood, x, 1.5, 0.18, 0.16, 3.0, 0.16); });
  [-1.05, 0.18].forEach(z => mesh(g, G.box, wood2, 0, 3.04, z, 4.2, 0.14, 0.16));
  for (let i = 0; i < 5; i++) mesh(g, G.box, wood2, -1.8 + i * 0.9, 3.13, -0.44, 0.1, 0.08, 1.6);
  // vines and wisteria
  for (let i = 0; i < 14; i++) {
    const x = -2.0 + i * 0.31, purple = i % 3 === 0;
    mesh(g, G.ico, lam(purple ? (i % 2 ? 0x9b6dd6 : 0xc4a0ff) : (i % 2 ? 0x2f613f : 0x3d7a52), { flatShading: true }), x, 3.24 + (i % 3) * 0.05, i % 2 ? -1.05 : 0.18, 0.26, 0.2, 0.26, i);
    if (purple) for (let j = 0; j < 3; j++) mesh(g, G.ico, lam(0xb388e8, { flatShading: true }), x + (j - 1) * 0.07, 2.9 - j * 0.13, i % 2 ? -1.02 : 0.21, 0.1, 0.12, 0.1);
  }
  for (let i = 0; i < 6; i++) mesh(g, G.ico, lam(0x3d7a52, { flatShading: true }), i % 2 ? 1.95 : -1.95, 1.2 + i * 0.32, 0.18, 0.18, 0.22, 0.18, i);
  // hanging lanterns
  [-1.35, 0, 1.35].forEach((x, i) => {
    mesh(g, G.cyl8, lam(0x2a2140), x, 2.85, -0.44, 0.012, 0.4, 0.012);
    mesh(g, G.sph, bas([0xffd98a, 0xffb3d1, 0x9fe6ff][i]), x, 2.58, -0.44, 0.1, 0.12, 0.1);
    glowSprite(g, x, 2.58, -0.44, 1.25, ['255,214,140', '255,160,200', '150,225,255'][i]);
  });
  // blossom trees each side
  const t1 = tree(0, 0, 1, true); t1.position.set(-2.35, 0, -0.45); t1.scale.set(0.95, 0.95, 0.95); g.add(t1); world.remove(t1);
  const t2 = tree(0, 0, 1, true); t2.position.set(2.35, 0, -0.45); t2.scale.set(0.86, 0.86, 0.86); g.add(t2); world.remove(t2);
  // flower clumps
  [[-1.55, 0.35, 0.8], [1.55, 0.35, 0.8], [-2.2, 0.9, 0.7], [2.2, 0.9, 0.7], [-0.85, -0.25, 0.6], [0.85, -0.25, 0.6]].forEach(([bx, bz, bs], k) => {
    mesh(g, G.ico, lam(0x2f613f, { flatShading: true }), bx, 0.2 * bs, bz, 0.42 * bs, 0.3 * bs, 0.42 * bs, k);
    for (let i = 0; i < 4; i++) mesh(g, G.sph, bas(flowerCols[(i + k) % flowerCols.length]), bx + (Math.sin(i * 2.1 + k) * 0.3 * bs), 0.36 * bs + (i % 2) * 0.08, bz + (Math.cos(i * 1.7 + k) * 0.3 * bs), 0.055 * bs, 0.055 * bs, 0.055 * bs);
  });
  // little wooden sign: „ניב”
  const mini = new Board(1.15, 0.46, 520, 208); mini.mesh.position.set(0, 2.28, 0.14); g.add(mini.mesh); mini.mesh.material.depthWrite = false;
  mini.paint((gg, w, h) => { rr(gg, 6, 6, w - 12, h - 12, 22); gg.fillStyle = '#2a1b5e'; gg.fill(); gg.lineWidth = 6; gg.strokeStyle = '#86e6a2'; gg.stroke(); gg.textAlign = 'center'; gg.fillStyle = '#ffe9b8'; gg.font = '700 46px Rubik, Arial'; gg.fillText('מילים פוגשות ניבים', w / 2, 70); gg.fillStyle = '#ffffff'; gg.font = '500 32px Rubik, Arial'; gg.fillText('לכל ניב יש סיפור קטן משלו', w / 2, 132); });
}

// ---- station 3: the letters workshop ----
function letterBlock(g, ch, x, y, z, s, color) {
  mesh(g, G.box, lam(color), x, y, z, s, s, s);
  const o = ctex(128, 128), c = o.ctx; c.clearRect(0, 0, 128, 128);
  rr(c, 4, 4, 120, 120, 16); c.fillStyle = '#fffdf2'; c.fill(); c.lineWidth = 4; c.strokeStyle = 'rgba(60,40,90,.35)'; c.stroke();
  c.fillStyle = '#2a1b5e'; c.font = '700 94px Rubik, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(ch, 64, 68);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(s * 0.82, s * 0.82), new THREE.MeshBasicMaterial({ map: o.tex, transparent: true, toneMapped: false }));
  p.position.set(x, y, z + s / 2 + 0.006); g.add(p); return p;
}
function buildLetters(st) {
  const g = st.g;
  mesh(g, G.box, lam(0x5a3c26), 0, 1.55, -1.52, 5.2, 3.1, 0.28);
  [1.12, 1.82, 2.5].forEach(y => mesh(g, G.box, lam(0x8a6242), 0, y, -1.3, 4.9, 0.07, 0.34));
  const blocks = [['א', -1.95, 1.12], ['ב', -1.38, 1.12], ['ג', -0.8, 1.12], ['ד', 0.8, 1.12], ['ה', 1.4, 1.12], ['ו', 1.95, 1.12], ['ש', -1.75, 1.82], ['ל', -1.12, 1.82], ['ם', -0.45, 1.82], ['ת', 1.0, 1.82], ['ר', 1.65, 1.82], ['י', -1.5, 2.5], ['ע', -0.8, 2.5], ['ב', 0.35, 2.5], ['ר', 1.05, 2.5], ['י', 1.7, 2.5]];
  const bc = [0xffd166, 0x8ce7ff, 0xff9bd0, 0xa7f3d0, 0xc4b5fd, 0xffb454];
  blocks.forEach(([ch, x, y], i) => letterBlock(g, ch, x, y + 0.2, -1.12, 0.3, bc[i % bc.length]));
  // word tower spelling עברית from bottom to top
  'עברית'.split('').forEach((ch, i) => letterBlock(g, ch, -2.12, 0.22 + i * 0.43, -0.42, 0.42, bc[(i + 2) % bc.length]));
  // giant pencil on the right
  const pc = new THREE.Group(); pc.position.set(2.18, 0, -0.35); pc.rotation.z = -0.1; g.add(pc);
  mesh(pc, G.cyl, lam(0xffc93c), 0, 1.32, 0, 0.155, 1.95, 0.155);
  mesh(pc, G.cyl, lam(0xe0a92a), 0, 0.64, 0, 0.158, 0.55, 0.158);
  mesh(pc, G.cyl, lam(0xd9d4e8), 0, 0.44, 0, 0.165, 0.12, 0.165);
  mesh(pc, G.cyl, lam(0xff8aa8), 0, 0.35, 0, 0.16, 0.18, 0.16);
  mesh(pc, G.cone, lam(0xf2d3a0), 0, 2.44, 0, 0.155, 0.34, 0.155);
  mesh(pc, G.cone, lam(0x2a2140), 0, 2.62, 0, 0.05, 0.12, 0.05);
  // workshop console / desk under the floating buttons
  mesh(g, G.box, lam(0x9a6a3c), 0, 0.62, 1.0, 2.55, 0.075, 0.56);
  [[-1.1, 0.78], [1.1, 0.78], [-1.1, 1.22], [1.1, 1.22]].forEach(([dx, dz]) => mesh(g, G.box, lam(0x6b452c), dx, 0.31, dz, 0.1, 0.62, 0.1));
  for (let i = 0; i < 4; i++) mesh(g, G.box, lam(bc[i]), -0.95 + i * 0.22, 0.7, 1.12, 0.14, 0.085, 0.14, i * 0.4);
  glowSprite(g, 0, 2.2, -1.1, 2.4, '255,200,120');
  // warm lamp
  mesh(g, G.cyl8, lam(0x2a2140), 1.75, 2.75, -1.15, 0.02, 0.5, 0.02);
  mesh(g, G.sph, bas(0xffe2a8), 1.75, 2.48, -1.15, 0.12, 0.14, 0.12);
  glowSprite(g, 1.75, 2.48, -1.15, 1.5, '255,214,140');
}

// ---- station 4: the opposites bridge ----
function buildBridge(st) {
  const g = st.g, zc = -1.06;
  mesh(g, G.box, bas(0x1b6fa8, { transparent: true, opacity: 0.88 }), 0, 0.015, zc, 4.9, 0.02, 1.75);
  for (let i = 0; i < 14; i++) { const x = -2.2 + Math.random() * 4.4, z = zc + (Math.random() - 0.5) * 1.5; mesh(g, G.box, bas(0x9fe6ff, { transparent: true, opacity: 0.35 }), x, 0.03, z, 0.5 + Math.random() * 0.7, 0.008, 0.035, Math.random() * 0.8); }
  [[1.6, zc + 0.5], [1.95, zc - 0.35], [-1.75, zc + 0.35], [-2.1, zc - 0.4], [2.25, zc + 0.15]].forEach(([x, z], i) => {
    mesh(g, G.disc, lam(0x2f8f5f), x, 0.035, z, 0.16 + (i % 2) * 0.05, 0.16 + (i % 2) * 0.05, 1, 0, -Math.PI / 2);
    if (i % 2 === 0) mesh(g, G.sph, bas(0xffc2e0), x + 0.03, 0.08, z, 0.05, 0.045, 0.05);
  });
  for (let i = 0; i < 9; i++) { const t = -1 + i * 0.25, x = t * 1.78, y = 0.26 + 0.55 * (1 - t * t), m = -(1.1 * t) / 1.78; mesh(g, G.box, lam(i % 2 ? 0x8a5f3c : 0x7a5234), x, y, zc, 0.46, 0.075, 0.98, 0, 0, Math.atan(m)); }
  [-0.66, 0, 0.66].forEach(t => {
    [-1, 1].forEach(sgn => {
      const x = t * 1.78, yd = 0.26 + 0.55 * (1 - t * t);
      mesh(g, G.cyl8, lam(0x5f3d22), x, yd + 0.25, zc + sgn * 0.47, 0.035, 0.55, 0.035);
      mesh(g, G.sph, bas(0xffe2a8), x, yd + 0.55, zc + sgn * 0.47, 0.07, 0.07, 0.07);
      if (t === 0) glowSprite(g, x, yd + 0.55, zc + sgn * 0.47, 0.95, '255,214,140');
    });
  });
  [-1, 1].forEach(sgn => [[-0.78, 0], [0, 0.78]].forEach(([ta, tb]) => {
    const xa = ta * 1.78, xb = tb * 1.78, ya = 0.26 + 0.55 * (1 - ta * ta) + 0.5, yb = 0.26 + 0.55 * (1 - tb * tb) + 0.5;
    mesh(g, G.box, lam(0x5f3d22), (xa + xb) / 2, (ya + yb) / 2, zc + sgn * 0.47, Math.hypot(xb - xa, yb - ya), 0.05, 0.05, 0, 0, Math.atan2(yb - ya, xb - xa));
  }));
  mesh(g, G.cyl, lam(0xcdb689), -2.2, 0.05, zc, 0.5, 0.1, 1.0); mesh(g, G.cyl, lam(0xcdb689), 2.2, 0.05, zc, 0.5, 0.1, 1.0);
  [-2.65, 2.65].forEach(x => { mesh(g, G.cyl8, lam(0x2a2140), x, 0.85, zc + 0.5, 0.05, 1.7, 0.05); mesh(g, G.sph, bas(0xbfd4ff), x, 1.76, zc + 0.5, 0.11, 0.12, 0.11); glowSprite(g, x, 1.76, zc + 0.5, 1.4, '170,200,255'); });
  // little sign post: „הפך”
  mesh(g, G.cyl8, lam(0x6b452c), -2.62, 1.15, 0.2, 0.05, 2.3, 0.05);
  const sp = new Board(0.8, 0.5, 380, 240); sp.mesh.position.set(-2.62, 2.2, 0.25); g.add(sp.mesh); sp.mesh.material.depthWrite = false;
  sp.paint((gg, w, h) => { rr(gg, 4, 4, w - 8, h - 8, 18); gg.fillStyle = '#2a1b5e'; gg.fill(); gg.lineWidth = 6; gg.strokeStyle = '#c4a8ff'; gg.stroke(); gg.textAlign = 'center'; gg.fillStyle = '#ffe9b8'; gg.font = '700 62px Rubik, Arial'; gg.fillText('הפך', w / 2, 76); gg.fillStyle = '#ffffff'; gg.font = '700 54px Rubik, Arial'; gg.fillText('⇄', w / 2, 158); });
}

// ---- station 5: the star stage & certificate ----
const CERT_CFG = { title: 'במת הכוכב', titleFull: 'תעודת אלוף/ת השפה', sub: 'התעודה שלך', accent: '#ffd166', accentHex: 0xffd166 };
function buildFinale() {
  const g = new THREE.Group(); g.position.set(0, 0, -9.8); world.add(g);
  mesh(g, G.cyl, lam(0xb8860b), 0, 0.11, 0, 1.98, 0.22, 1.98);
  mesh(g, G.cyl, lam(0xd9a93a), 0, 0.32, 0, 1.58, 0.2, 1.58);
  mesh(g, G.cyl, lam(0xf0c75a), 0, 0.52, 0, 1.22, 0.18, 1.22);
  mesh(g, G.cyl, lam(0x2a1b5e), 0, 0.95, 0, 0.5, 0.75, 0.5);
  mesh(g, G.cyl, lam(0xd4a017), 0, 1.37, 0, 0.74, 0.1, 0.74);
  const mo = ctex(420, 470), mg = mo.ctx; mg.clearRect(0, 0, 420, 470); drawMedal(mg, 210, 286, 125);
  const medal = new THREE.Sprite(new THREE.SpriteMaterial({ map: mo.tex, transparent: true, depthWrite: false, fog: false }));
  medal.position.set(0, 2.58, 0); medal.scale.set(1.3, 1.46, 1); g.add(medal);
  glowSprite(g, 0, 2.45, 0, 3.6, '255,220,130');
  [-1.95, 1.95].forEach(x => { mesh(g, G.cyl8, lam(0x3b2a5e), x, 0.9, 0.1, 0.07, 1.8, 0.07); mesh(g, G.cyl, lam(0xd4a017), x, 1.86, 0.1, 0.23, 0.16, 0.23); mesh(g, G.cone, bas(0xffa53a), x, 2.1, 0.1, 0.15, 0.36, 0.15); glowSprite(g, x, 2.17, 0.1, 1.9, '255,160,70'); });
  const sgn = makeSign('במת הכוכב', 'תחנה 5 · כאן ממתינה התעודה שלך', '#ffd166', 5); sgn.mesh.position.set(0, 3.5, 0.25); g.add(sgn.mesh);
  const board = new Board(1.95, 1.28, 1024, 672); board.mesh.position.set(0, 1.73, 0.98); g.add(board.mesh); board.mesh.material.depthWrite = false;
  const pl = new THREE.PointLight(0xffd166, 14, 14, 2); pl.position.set(0, 2.9, 1.3); g.add(pl);
  makePad(0, -9.8 + ST_OFFSET, 0xffd166, '*');
  finale = { k: 5, cfg: CERT_CFG, g, ry: 0, stand: { x: 0, z: -9.8 + ST_OFFSET, yaw: 0 }, board, medal, celebratedAt: 0 };
  return finale;
}

// ---- five hidden golden letters ----
const hidden = [];
function buildHiddenLetters() {
  const spots = [
    { ch: 'א', pos: new THREE.Vector3(-10.15, 2.6, -2.05), hint: 'בין ענפי העץ שמשמאל לכיכר' },
    { ch: 'ה', pos: stLocal(2, 1.9, 2.32, -0.44), hint: 'בגן הניבים, בין הפנסים התלויים' },
    { ch: 'ב', pos: stLocal(1, 1.1, 2.2, -0.2), hint: 'מעל מכבש הדפוס בבית הדפוס' },
    { ch: 'ר', pos: stLocal(4, 0, 1.22, -1.06), hint: 'בראש גשר ההפכים' },
    { ch: 'ת', pos: new THREE.Vector3(0.0, 3.05, -9.55), hint: 'ליד המדליה על במת הכוכב' }
  ];
  spots.forEach((s, i) => {
    const o = ctex(220, 220), c = o.ctx; c.clearRect(0, 0, 220, 220);
    const gr = c.createRadialGradient(110, 110, 4, 110, 110, 108); gr.addColorStop(0, 'rgba(255,240,170,.95)'); gr.addColorStop(.45, 'rgba(255,200,80,.5)'); gr.addColorStop(1, 'rgba(255,180,60,0)'); c.fillStyle = gr; c.fillRect(0, 0, 220, 220);
    starPath(c, 110, 110, 92, 47, 8, -Math.PI / 2); c.fillStyle = '#ffd166'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#fff3c4'; c.stroke();
    c.fillStyle = '#2a1b5e'; c.font = '700 84px Rubik, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.ch, 110, 116);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: o.tex, transparent: true, depthWrite: false, fog: false }));
    sp.position.copy(s.pos); sp.scale.set(0.5, 0.5, 1); world.add(sp);
    const h = { ch: s.ch, sp, pos: s.pos, hint: s.hint, taken: false };
    sp.userData.onClick = () => collectLetter(h); clickables.push(sp);
    hidden.push(h);
  });
}
function collectLetter(h) {
  if (h.taken) return;
  h.taken = true; h.sp.visible = false; state.stars++;
  sfxCollect(); burst(h.pos, 0xffd166, 46); updateHud();
  if (state.stars >= hidden.length) {
    toast('מצאת את כל חמשת האותות! 🏅 מגלה האותיות');
    sfxBadge();
    burst(h.pos, 0x8ce7ff, 60);
  } else {
    toast('אספת את האות „' + h.ch + '”!  (' + state.stars + ' מתוך ' + hidden.length + ')');
  }
  renderCard();
}

// ============================================================================
//  PAINTING THE QUESTION PANELS
// ============================================================================
function ctextBlock(g, text, cx, cy, maxW, maxH, startSize, color, weight = 700) {
  let size = startSize, lines, lh;
  for (;;) {
    g.font = weight + ' ' + size + 'px Rubik, Arial'; lines = wrapLines(g, text, maxW); lh = Math.round(size * 1.3);
    if (lines.length * lh <= maxH || size <= 22) break; size -= 3;
  }
  g.fillStyle = color; g.textAlign = 'center';
  const total = lines.length * lh, y0 = cy - total / 2;
  for (let i = 0; i < lines.length; i++) g.fillText(lines[i], cx, y0 + lh * i + lh / 2);
}
function drawPips(g, w, n, cur, done, y = 112) {
  const pw = 28, gap = 15, tw = n * pw + (n - 1) * gap; const x0 = w / 2 - tw / 2 + pw / 2;
  for (let i = 0; i < n; i++) { g.beginPath(); g.arc(x0 + i * (pw + gap), y, 11, 0, TAU); g.fillStyle = (i < cur || done) ? '#38d67e' : (i === cur ? '#ffd166' : 'rgba(255,255,255,.18)'); g.fill(); }
}
function drawDonePanel(g, cfg, w, badge) {
  const cx = w / 2;
  drawMedal(g, cx, 240, 70);
  g.textAlign = 'center'; g.fillStyle = '#ffe9b8'; g.font = '700 60px Rubik, Arial'; g.fillText('התחנה הושלמה!', cx, 405);
  g.fillStyle = '#ffffff'; g.font = '700 46px Rubik, Arial'; g.fillText('האות שקיבלתם: ' + badge, cx, 480);
  g.fillStyle = cfg.accent; g.font = '500 36px Rubik, Arial'; g.fillText('התחנה הבאה מחכה לכם בכיכר ◀', cx, 574);
}
function paintQuiz(st) {
  const cfg = st.cfg, n = cfg.rounds.length, rd = cfg.rounds[st.round];
  st.board.paint((g, w, h) => {
    panelBG(g, w, h, cfg.accent);
    g.textAlign = 'right'; g.fillStyle = cfg.accent; g.font = '700 36px Rubik, Arial'; g.fillText(cfg.titleFull, w - 58, 60);
    g.textAlign = 'left'; g.fillStyle = '#cfc6ff'; g.font = '500 34px Rubik, Arial'; g.fillText('שאלה ' + (st.round + 1) + ' מתוך ' + n, 58, 60);
    drawPips(g, w, n, st.round, st.done);
    const cx = w / 2;
    if (st.done) { drawDonePanel(g, cfg, w, cfg.badge); return; }
    if (st.feedback && st.feedback.ok) {
      g.beginPath(); g.arc(cx, 178, 46, 0, TAU); g.fillStyle = '#1f9d55'; g.fill(); checkMark(g, cx, 178, 48, '#ffffff');
      g.textAlign = 'center'; g.fillStyle = '#b9ffd0'; g.font = '700 56px Rubik, Arial'; g.fillText('נכון!', cx, 268);
      ctextBlock(g, st.feedback.text, cx, 408, w - 140, 200, 54, '#ffffff', 700);
      return;
    }
    ctextBlock(g, rd.q, cx, 320, 870, 250, 60, '#ffffff', 700);
    if (st.feedback && !st.feedback.ok) {
      rr(g, cx - 300, 548, 600, 76, 38); g.fillStyle = 'rgba(214,69,69,.25)'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#ff7b7b'; g.stroke();
      g.fillStyle = '#ffb3b3'; g.font = '700 38px Rubik, Arial'; g.textAlign = 'center'; g.fillText('לא נורא – נסו שוב!', cx, 588);
    } else {
      g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.55)'; g.font = '500 32px Rubik, Arial'; g.fillText('לוחצים על התשובה הנכונה', cx, 592);
    }
  });
}
function paintLetters(st) {
  const cfg = st.cfg, n = cfg.rounds.length, rd = cfg.rounds[st.round];
  st.board.paint((g, w, h) => {
    panelBG(g, w, h, cfg.accent);
    g.textAlign = 'right'; g.fillStyle = cfg.accent; g.font = '700 36px Rubik, Arial'; g.fillText(cfg.titleFull, w - 58, 60);
    g.textAlign = 'left'; g.fillStyle = '#cfc6ff'; g.font = '500 34px Rubik, Arial'; g.fillText('מילה ' + (st.round + 1) + ' מתוך ' + n, 58, 60);
    drawPips(g, w, n, st.round, st.done);
    const cx = w / 2;
    if (st.done) { drawDonePanel(g, cfg, w, cfg.badge); return; }
    const word = Array.from(rd.word);
    g.textAlign = 'center'; g.fillStyle = cfg.accent; g.font = '700 34px Rubik, Arial'; g.fillText('רמז', cx, 160);
    ctextBlock(g, rd.clue, cx, 222, 880, 100, 52, '#ffffff', 700);
    const slotW = 112, gap = 14, total = word.length * slotW + (word.length - 1) * gap, x0 = cx - total / 2 + slotW / 2;
    for (let i = 0; i < word.length; i++) {
      const x = x0 + i * (slotW + gap);
      rr(g, x - slotW / 2, 302, slotW, 132, 24);
      if (i < st.solved) { g.fillStyle = 'rgba(31,157,85,.92)'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#8ff0b5'; g.stroke(); g.fillStyle = '#ffffff'; g.font = '700 96px Rubik, Arial'; g.fillText(word[i], x, 372); }
      else { g.fillStyle = 'rgba(255,255,255,.07)'; g.fill(); g.setLineDash([12, 10]); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.3)'; g.stroke(); g.setLineDash([]); }
    }
    if (st.feedback && st.feedback.ok) ctextBlock(g, 'נכון! ' + st.feedback.text, cx, 548, 900, 106, 46, '#b9ffd0', 700);
    else if (st.feedback && !st.feedback.ok) { g.fillStyle = '#ffb3b3'; g.font = '700 42px Rubik, Arial'; g.textAlign = 'center'; g.fillText('זאת לא האות הבאה – נסו שוב!', cx, 560); }
    else { g.fillStyle = 'rgba(255,255,255,.55)'; g.font = '500 32px Rubik, Arial'; g.textAlign = 'center'; g.fillText('לוחצים על האותיות לפי הסדר – מימין לשמאל', cx, 592); }
  });
}
function paintFinale() {
  const done = allDone(), d = new Date();
  const date = String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
  finale.board.paint((g, w, h) => {
    panelBG(g, w, h, '#ffd166', 'rgba(17,11,48,.96)');
    const cx = w / 2;
    if (!done) {
      g.strokeStyle = '#ffd166'; g.lineWidth = 16; g.beginPath(); g.arc(cx, 200, 44, Math.PI, 0); g.stroke();
      rr(g, cx - 68, 200, 136, 102, 20); g.fillStyle = '#ffd166'; g.fill();
      g.fillStyle = '#2a1b5e'; g.beginPath(); g.arc(cx, 250, 12, 0, TAU); g.fill(); g.fillRect(cx - 4, 250, 8, 26);
      g.textAlign = 'center'; g.fillStyle = '#ffe9b8'; g.font = '700 54px Rubik, Arial'; g.fillText('התעודה עוד ממתינה', cx, 375);
      let y = 448;
      for (let k = 1; k <= 4; k++) {
        const st = stations[k], ok = st.done;
        g.beginPath(); g.arc(118, y, 20, 0, TAU); g.fillStyle = ok ? '#38d67e' : 'rgba(255,255,255,.16)'; g.fill(); if (ok) checkMark(g, 118, y, 22, '#fff');
        g.textAlign = 'right'; g.fillStyle = ok ? '#b9ffd0' : '#ffffff'; g.font = '700 34px Rubik, Arial'; g.fillText(st.cfg.title + ' – ' + st.cfg.badge, 160, y); y += 50;
      }
      g.textAlign = 'center'; g.fillStyle = '#ffd166'; g.font = '700 34px Rubik, Arial'; g.fillText('הושלמו ' + state.badges + ' מתוך 4 תחנות', cx, 634);
    } else {
      rr(g, 34, 34, w - 68, h - 68, 22); g.lineWidth = 4; g.strokeStyle = 'rgba(255,209,102,.75)'; g.stroke();
      g.textAlign = 'center'; g.fillStyle = '#ffd166'; g.font = '700 70px Rubik, Arial'; g.fillText('תעודת הוקרה', cx, 108);
      g.fillStyle = '#ffffff'; g.font = '700 46px Rubik, Arial'; g.fillText('אלוף/ת השפה העברית', cx, 182);
      g.fillStyle = '#cfc6ff'; g.font = '500 28px Rubik, Arial'; g.fillText('מוענקת ל:', cx, 238);
      const nm = (state.name || '').trim() || 'תלמיד/ת אשלים';
      g.fillStyle = '#ffe9b8'; fitFont(g, nm, 700, 80, 700); g.fillText(nm, cx, 300);
      ctextBlock(g, 'על השלמת כל תחנות עולם השפה העברית: בית הדפוס, גן הניבים, סדנת האותיות וגשר ההפכים.', cx, 394, 830, 96, 36, '#e6e1ff', 500);
      g.textAlign = 'center'; g.fillStyle = '#ffd166'; g.font = '700 31px Rubik, Arial'; g.fillText('שבוע השפה העברית · בית הספר הממלכתי לתקשורת „אשלים” · אופקים', cx, 478);
      g.fillStyle = '#d6cdff'; g.font = '700 34px Rubik, Arial'; g.fillText('יוצר האפליקציה: אשר נחמני', cx, 540);
      g.fillStyle = '#a79bd8'; g.font = '500 28px Rubik, Arial'; g.fillText('תאריך: ' + date, cx, 602);
      drawLogo(g, 58, 520, 118, 124, '#ffffff', .05);
    }
  });
}

// ============================================================================
//  GAME FLOW — answers, badges, certificate
// ============================================================================
function allDone() { for (let k = 1; k <= 4; k++) if (!stations[k].done) return false; return true; }
function nextAfterFinish(k) { for (let i = k + 1; i <= 4; i++) if (!stations[i].done) return i; for (let i = 1; i < k; i++) if (!stations[i].done) return i; return 5; }
function firstTarget() { for (let i = 1; i <= 4; i++) if (!stations[i].done) return i; return 5; }
function paintStation(st) { if (st.cfg.letters) paintLetters(st); else paintQuiz(st); }
function hideOptions(st) { if (st.opts) st.opts.forEach(b => { b.mesh.visible = false; }); if (st.tileBtns) st.tileBtns.forEach(b => { b.mesh.visible = false; }); }
function resetButtons(st) { if (!st.opts) return; const rd = st.cfg.rounds[st.round]; st.opts.forEach((b, i) => { b.mesh.visible = true; b.set(rd.opts[i], 'idle'); }); }
function setupLetters(st) {
  const rd = st.cfg.rounds[st.round], n = rd.tiles.length, sp = 0.355;
  st.tileBtns.forEach((b, i) => {
    if (i < n) { b.mesh.visible = true; b.mesh.position.set(((n - 1) / 2 - i) * sp, 0.86, 1.03); b.set(rd.tiles[i], 'idle'); b.mesh.userData.onClick = () => tileClick(st, i); }
    else b.mesh.visible = false;
  });
  st.solved = 0;
}
function answerChoice(st, i) {
  if (st.done || st.locked) return;
  const rd = st.cfg.rounds[st.round];
  if (i === rd.a) {
    st.locked = true; st.feedback = { ok: true, text: rd.ex };
    st.opts.forEach((b, j) => b.setState(j === i ? 'correct' : 'off'));
    paintQuiz(st); sfxCorrect(); updateHud();
    const wp = new THREE.Vector3(); st.board.mesh.getWorldPosition(wp); burst(wp.add(new THREE.Vector3(0, 0.3, 0.4)), st.cfg.accentHex, 46, 1.2);
    renderCard();
    st.timer = setTimeout(() => {
      if (st.done) return;
      if (st.round + 1 < st.cfg.rounds.length) { st.round++; st.feedback = null; st.locked = false; resetButtons(st); paintQuiz(st); renderCard(); }
      else finishStation(st);
    }, TT(2500));
  } else {
    sfxWrong(); st.feedback = { ok: false }; paintQuiz(st); st.opts[i].setState('wrong'); renderCard();
    clearTimeout(st.wrongTimer);
    st.wrongTimer = setTimeout(() => { if (st.feedback && !st.feedback.ok) { st.feedback = null; resetButtons(st); paintQuiz(st); renderCard(); } }, TT(1200));
  }
}
function tileClick(st, i) {
  if (st.done || st.locked) return;
  const b = st.tileBtns[i]; if (!b || b.state !== 'idle') return;
  const rd = st.cfg.rounds[st.round], word = Array.from(rd.word);
  if (b.letter === word[st.solved]) {
    b.setState('ok'); tone(520 + st.solved * 90, 0.12, 'triangle', 0.14); st.solved++;
    const wp = new THREE.Vector3(); b.mesh.getWorldPosition(wp); burst(wp, st.cfg.accentHex, 14, 0.7);
    if (st.solved >= word.length) {
      st.locked = true; st.feedback = { ok: true, text: rd.ex }; sfxCorrect(); paintLetters(st); renderCard();
      const bp = new THREE.Vector3(); st.board.mesh.getWorldPosition(bp); burst(bp.add(new THREE.Vector3(0, 0.3, 0.4)), st.cfg.accentHex, 46, 1.2);
      st.timer = setTimeout(() => {
        if (st.done) return;
        if (st.round + 1 < st.cfg.rounds.length) { st.round++; st.feedback = null; st.locked = false; setupLetters(st); paintLetters(st); renderCard(); }
        else finishStation(st);
      }, TT(2700));
    } else { paintLetters(st); renderCard(); }
  } else {
    sfxWrong(); st.feedback = { ok: false }; paintLetters(st); renderCard();
    clearTimeout(st.wrongTimer);
    st.wrongTimer = setTimeout(() => { if (st.feedback && !st.feedback.ok) { st.feedback = null; paintLetters(st); renderCard(); } }, TT(1100));
  }
}
function finishStation(st) {
  if (st.done) return;
  st.done = true; st.locked = true; st.feedback = null; state.badges++;
  hideOptions(st); paintStation(st); sfxBadge(); updateHud();
  const wp = new THREE.Vector3(); st.board.mesh.getWorldPosition(wp); burst(wp.clone().add(new THREE.Vector3(0, 0.4, 0.5)), 0xffd166, 80, 1.6);
  state.fireworks = Math.max(state.fireworks, 1.4);
  toast('🏅 התחנה הושלמה! קיבלתם את האות: ' + st.cfg.badge);
  renderCard();
}
function onEnterFinale() {
  paintFinale();
  if (allDone() && !state.certified) {
    state.certified = true; sfxFanfare(); state.fireworks = 6.5;
    const wp = new THREE.Vector3(0, 2.6, -9.6); burst(wp, 0xffd166, 90, 2.2); burst(wp, 0x8ce7ff, 70, 1.8);
    toast('🎉 מזל טוב! קיבלת את תעודת אלוף/ת השפה העברית');
    paintFinale();
  }
  updateHud();
}

// ============================================================================
//  PARTICLES · FIREWORKS
// ============================================================================
const bursts = [];
function burst(pos, color = 0xffd166, n = 40, power = 1) {
  const arr = new Float32Array(n * 3), vel = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    arr[i * 3] = pos.x; arr[i * 3 + 1] = pos.y; arr[i * 3 + 2] = pos.z;
    const u = Math.random() * 2 - 1, a = Math.random() * TAU, r = Math.sqrt(1 - u * u), sp = (0.6 + Math.random() * 1.7) * power;
    vel[i * 3] = Math.cos(a) * r * sp; vel[i * 3 + 1] = u * sp + 0.85 * power; vel[i * 3 + 2] = Math.sin(a) * r * sp;
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const mat = new THREE.PointsMaterial({ color, size: 0.085, sizeAttenuation: true, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending });
  const pts = new THREE.Points(geo, mat); scene.add(pts);
  bursts.push({ pts, vel, life: 0, max: 1.05 + Math.random() * 0.35 });
}
function updateBursts(dt) {
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i]; b.life += dt; const k = b.life / b.max;
    const arr = b.pts.geometry.attributes.position.array;
    for (let j = 0; j < b.vel.length / 3; j++) { arr[j * 3] += b.vel[j * 3] * dt; arr[j * 3 + 1] += b.vel[j * 3 + 1] * dt; arr[j * 3 + 2] += b.vel[j * 3 + 2] * dt; b.vel[j * 3 + 1] -= 2.6 * dt; }
    b.pts.geometry.attributes.position.needsUpdate = true; b.pts.material.opacity = Math.max(0, 1 - k);
    if (k >= 1) { scene.remove(b.pts); b.pts.geometry.dispose(); b.pts.material.dispose(); bursts.splice(i, 1); }
  }
}
let fwAcc = 0;
function updateFireworks(dt) {
  if (state.fireworks <= 0) return;
  state.fireworks -= dt; fwAcc += dt;
  if (fwAcc > 0.24) {
    fwAcc = 0; const a = Math.random() * TAU, r = 1.2 + Math.random() * 6.5;
    const cols = [0xffd166, 0xff7eb6, 0x8ce7ff, 0xa7f3d0, 0xc4b5fd, 0xffa94d];
    burst(new THREE.Vector3(Math.cos(a) * r, 4.4 + Math.random() * 3, -9.6 + Math.sin(a) * r * 0.5), cols[(Math.random() * cols.length) | 0], 84, 2.7);
    tone(480 + Math.random() * 520, 0.3, 'triangle', 0.05, 0, 90);
  }
}

// ============================================================================
//  DOM — HUD, task card, toast
// ============================================================================
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
let toastT = null;
function toast(s) { const t = $('#toast'); if (!t) return; t.textContent = s; t.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => { t.style.opacity = 0; }, 2600); }
function updateHud() {
  const b = $('#hBadges'); if (b) b.innerHTML = '🏅 <b>אותות</b> ' + state.badges + '/4 · ⭐ <b>אותיות</b> ' + state.stars + '/5';
  const w = $('#hWhere'); if (w) w.textContent = state.cur === -1 ? '🏛️ כיכר עולם השפה העברית' : state.cur === 5 ? '🏆 במת הכוכב' : 'תחנה ' + state.cur + ' · ' + ST_CFG[state.cur].title;
}
function el(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
function renderCard() {
  if (!state.started) return;
  const card = $('#card'); card.hidden = false;
  const t = $('#cTitle'), tx = $('#cText'), ops = $('#cOpts'), fd = $('#cFeed'), nx = $('#cNext');
  ops.innerHTML = ''; ops.className = ''; fd.textContent = ''; fd.className = ''; nx.hidden = true; nx.onclick = null;
  const setNext = (label, fn) => { nx.hidden = false; nx.textContent = label; nx.onclick = fn; };
  const cur = state.cur;
  if (cur === -1) {
    card.style.setProperty('--ac', '#8ce7ff');
    t.innerHTML = '🏛️ <span>כיכר עולם השפה העברית</span>';
    tx.innerHTML = 'ברוכים הבאים לשבוע השפה העברית בבית הספר „אשלים”, אופקים!<span class="hint">ארבע תחנות מחכות סביב הכיכר. התחילו בבית הדפוס – או בחרו תחנה:</span>';
    [1, 2, 3, 4].forEach(k => { const b = el('button', null, k + ' · ' + ST_CFG[k].title); b.onclick = () => goStation(k); ops.appendChild(b); });
    return;
  }
  if (cur >= 1 && cur <= 4) {
    const st = stations[cur], cfg = st.cfg; card.style.setProperty('--ac', cfg.accent);
    t.innerHTML = 'תחנה ' + cur + ' · <span>' + esc(cfg.titleFull) + '</span>';
    if (st.done) {
      tx.textContent = 'כל הכבוד! השלמת את התחנה.';
      fd.className = 'ok'; fd.textContent = '🏅 האות שלך: ' + cfg.badge;
      const nt = nextAfterFinish(cur);
      setNext(nt === 5 ? 'לתעודה – במת הכוכב ◀' : 'התחנה הבאה: ' + ST_CFG[nt].title + ' ◀', () => goStation(nt));
      return;
    }
    if (cfg.letters) {
      const rd = cfg.rounds[st.round];
      tx.innerHTML = 'רמז: <b>' + esc(rd.clue) + '</b><span class="hint">לוחצים על האותיות לפי הסדר – מימין לשמאל (' + (st.round + 1) + ' מתוך ' + cfg.rounds.length + ')</span>';
      ops.className = 'letters';
      const lockedOK = !!(st.feedback && st.feedback.ok);
      rd.tiles.forEach((ch, i) => {
        const b = el('button', null, ch);
        if (lockedOK || (st.tileBtns[i] && (st.tileBtns[i].state === 'ok' || st.tileBtns[i].state === 'used'))) b.className = lockedOK ? 'off' : 'off';
        if (!lockedOK) b.onclick = () => tileClick(st, i);
        ops.appendChild(b);
      });
      if (st.feedback && st.feedback.ok) { fd.className = 'ok'; fd.textContent = '✓ ' + st.feedback.text; }
      else if (st.feedback && !st.feedback.ok) { fd.className = 'bad'; fd.textContent = 'זאת לא האות הבאה – נסו שוב!'; }
      return;
    }
    const rd = cfg.rounds[st.round];
    if (st.feedback && st.feedback.ok) {
      tx.textContent = rd.q;
      rd.opts.forEach((o, i) => { const b = el('button', null, o); b.disabled = true; b.className = (i === rd.a ? 'ok' : 'off'); ops.appendChild(b); });
      fd.className = 'ok'; fd.textContent = '✓ ' + st.feedback.text;
      return;
    }
    tx.innerHTML = esc(rd.q) + '<span class="hint">שאלה ' + (st.round + 1) + ' מתוך ' + cfg.rounds.length + '</span>';
    rd.opts.forEach((o, i) => { const b = el('button', null, o); if (st.opts[i] && st.opts[i].state === 'wrong') b.className = 'bad'; b.onclick = () => answerChoice(st, i); ops.appendChild(b); });
    if (st.feedback && !st.feedback.ok) { fd.className = 'bad'; fd.textContent = 'לא נורא – נסו שוב!'; }
    return;
  }
  // finale
  card.style.setProperty('--ac', '#ffd166');
  if (allDone()) {
    t.innerHTML = '🏆 <span>תעודת אלוף/ת השפה העברית</span>';
    const nm = (state.name || '').trim() || 'תלמיד/ת אשלים'; const d = new Date();
    const date = String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
    tx.innerHTML = 'מוענק/ת ל: <b>' + esc(nm) + '</b><span class="hint">על השלמת כל תחנות עולם השפה העברית · שבוע השפה העברית · בית הספר הממלכתי לתקשורת „אשלים”, אופקים · תאריך: ' + date + ' · יוצר האפליקציה: אשר נחמני</span>';
    fd.className = 'ok'; fd.textContent = '🎉 התעודה מוצגת גם על הבמה – הסתכלו קדימה!';
    return;
  }
  t.innerHTML = '🏆 <span>במת הכוכב</span>';
  const rem = []; for (let k = 1; k <= 4; k++) if (!stations[k].done) rem.push(k);
  tx.innerHTML = 'התעודה עדיין ממתינה! השלימו את התחנות שנותרו:<span class="hint">הושלמו ' + state.badges + ' מתוך 4</span>';
  rem.forEach(k => { const b = el('button', null, k + ' · ' + ST_CFG[k].title); b.onclick = () => goStation(k); ops.appendChild(b); });
}

// ============================================================================
//  MOVEMENT · POINTING · VR CONTROLLERS
// ============================================================================
const look = { yaw: 0, pitch: 0.05 };
let glide = null;
const keys = new Set();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const ray = new THREE.Raycaster(); ray.far = 40;
const mouse = new THREE.Vector2(); const _m4 = new THREE.Matrix4(); const _v2 = new THREE.Vector3();
const WORLD_R = 12.9;
function inWorld(x, z) { return x * x + z * z < WORLD_R * WORLD_R; }
function clampToWorld() { const r = Math.hypot(rig.position.x, rig.position.z); if (r > WORLD_R) { rig.position.x *= WORLD_R / r; rig.position.z *= WORLD_R / r; } }
function teleportTo(x, z, yaw = null) {
  rig.position.x = x; rig.position.z = z; glide = null;
  if (yaw == null) return;
  if (renderer.xr.isPresenting) {
    rig.updateMatrixWorld(true); camera.getWorldDirection(_v2); const cur = Math.atan2(-_v2.x, -_v2.z);
    rig.rotation.y += (yaw - cur); rig.updateMatrixWorld(true);
  } else { look.yaw = yaw; look.pitch = 0.02; }
}
function goStation(k) {
  initAudio();
  if (k === 5) { teleportTo(finale.stand.x, finale.stand.z, finale.stand.yaw); return; }
  const st = stations[k]; if (!st) return; teleportTo(st.stand.x, st.stand.z, st.stand.yaw);
}
function gNext() { initAudio(); if (state.cur === -1) goStation(firstTarget()); else if (state.cur >= 1 && state.cur <= 4) goStation(nextAfterFinish(state.cur)); else if (state.cur === 5) goStation(firstTarget()); }
function gPrev() { if (state.cur === -1) return; if (state.cur === 5) { goStation(4); return; } if (state.cur > 1) goStation(state.cur - 1); else teleportTo(0, 7.4, 0); }
function enterStation(k) {
  state.cur = k;
  if (k <= 4) {
    const st = stations[k];
    if (st.done) hideOptions(st);
    else if (st.cfg.letters) setupLetters(st);
    else { st.opts.forEach(b => { b.mesh.visible = true; }); resetButtons(st); }
    paintStation(st);
  } else onEnterFinale();
  initAudio(); updateHud(); renderCard();
}
function leaveStation() { state.cur = -1; updateHud(); renderCard(); }
function checkProximity() {
  if (state.mode !== 'play') return;
  let found = -1;
  for (let k = 1; k <= 4; k++) { const s = stations[k].stand; if (Math.hypot(rig.position.x - s.x, rig.position.z - s.z) < 1.35) { found = k; break; } }
  if (found < 0 && Math.hypot(rig.position.x - finale.stand.x, rig.position.z - finale.stand.z) < 1.35) found = 5;
  if (found !== state.cur) { if (found === -1) leaveStation(); else enterStation(found); }
}

// --- desktop pointer ---
let drag = null;
const canvasEl = renderer.domElement;
canvasEl.addEventListener('pointerdown', (e) => {
  if (state.mode !== 'play' || renderer.xr.isPresenting) return;
  try { canvasEl.setPointerCapture(e.pointerId); } catch (err) {}
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
});
canvasEl.addEventListener('pointermove', (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved += Math.abs(dx) + Math.abs(dy);
  if (!renderer.xr.isPresenting) { look.yaw -= dx * 0.0042; look.pitch = clamp(look.pitch - dy * 0.0035, -1.1, 1.05); }
  drag.x = e.clientX; drag.y = e.clientY;
});
canvasEl.addEventListener('pointerup', (e) => {
  if (!drag) return; const d = drag; drag = null;
  if (d.moved < 9 && performance.now() - d.t < 600) handleScreenClick(e.clientX, e.clientY);
});
canvasEl.addEventListener('pointercancel', () => { drag = null; });
function rayFromScreen(cx, cy) { mouse.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1); ray.setFromCamera(mouse, camera); }
function firstHitFromRay() { const hits = ray.intersectObjects(clickables, false); for (let i = 0; i < hits.length; i++) if (vis(hits[i].object)) return hits[i].object; return null; }
function activate(o) { const f = o && o.userData && o.userData.onClick; if (typeof f === 'function') f(o); }
function handleScreenClick(cx, cy) {
  if (state.mode !== 'play' || renderer.xr.isPresenting) return;
  rayFromScreen(cx, cy); const obj = firstHitFromRay();
  if (obj) { initAudio(); if (obj.userData.btn) sfxClick(); activate(obj); return; }
  const p = new THREE.Vector3();
  if (ray.ray.intersectPlane(groundPlane, p) && inWorld(p.x, p.z)) glide = { x: p.x, z: p.z };
}
function desktopInput(dt) {
  let fx = 0, fz = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) fz += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) fz -= 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) fx -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) fx += 1;
  if (fx || fz) { glide = null; const sp = 3.0 * dt, sy = Math.sin(look.yaw), cy = Math.cos(look.yaw); rig.position.x += (-sy * fz + cy * fx) * sp; rig.position.z += (-cy * fz - sy * fx) * sp; clampToWorld(); }
  if (glide) { const dx = glide.x - rig.position.x, dz = glide.z - rig.position.z, d = Math.hypot(dx, dz); if (d < 0.06) glide = null; else { const s = Math.min(d, 4.6 * dt); rig.position.x += dx / d * s; rig.position.z += dz / d * s; } }
  camera.rotation.set(look.pitch, look.yaw, 0);
}
window.addEventListener('keydown', (e) => {
  if (state.mode !== 'play') return;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
  if (e.code === 'KeyN') gNext();
  else if (e.code === 'KeyP') gPrev();
  else if (e.code === 'KeyM') setSound(!state.sound);
  else if (e.code === 'KeyH') { const h = $('#helpCard'); h.hidden = !h.hidden; }
  else if (e.code === 'Escape') $('#helpCard').hidden = true;
  else if (e.code >= 'Digit1' && e.code <= 'Digit4') goStation(+e.code.slice(5));
  else if (e.code === 'Digit0') goStation(5);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));

// --- VR controllers ---
const ctrls = [];
let marker = null;
function setupControllers() {
  marker = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.36, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7cf7d1, transparent: true, opacity: 0.9, depthWrite: false }));
  marker.visible = false; scene.add(marker);
  const rayGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)]);
  for (let i = 0; i < 2; i++) {
    const c = renderer.xr.getController(i);
    const line = new THREE.Line(rayGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })); line.scale.z = 4; c.add(line); c.userData.line = line;
    const tip = new THREE.Mesh(G.sph, bas(0xffd166)); tip.scale.setScalar(0.018); c.add(tip);
    c.addEventListener('connected', (e) => { c.userData.src = e.data; line.visible = e.data.targetRayMode !== 'gaze'; });
    c.addEventListener('disconnected', () => { c.userData.src = null; });
    c.addEventListener('selectstart', () => {
      initAudio(); const h = xrCast(c); if (!h) return;
      if (h.obj) { if (h.obj.userData.btn) sfxClick(); activate(h.obj); }
      else if (h.ground) { teleportTo(h.point.x, h.point.z, null); if (AC) tone(520, 0.07, 'sine', 0.07, 0, 760); }
    });
    rig.add(c); ctrls.push(c);
    const grip = renderer.xr.getControllerGrip(i);
    mesh(grip, G.cyl, lam(0x3b2f70), 0, 0, -0.01, 0.02, 0.1, 0.02, 0, Math.PI / 2);
    const gt = new THREE.Mesh(G.sph, bas(0x8ce7ff)); gt.scale.setScalar(0.018); gt.position.set(0, 0, -0.07); grip.add(gt);
    rig.add(grip);
  }
}
function xrCast(c) {
  _m4.identity().extractRotation(c.matrixWorld); ray.ray.origin.setFromMatrixPosition(c.matrixWorld); ray.ray.direction.set(0, 0, -1).applyMatrix4(_m4); ray.camera = camera;
  const hits = ray.intersectObjects(clickables, false);
  for (let i = 0; i < hits.length; i++) if (vis(hits[i].object)) return { obj: hits[i].object, distance: hits[i].distance, point: hits[i].point };
  const p = new THREE.Vector3();
  if (ray.ray.intersectPlane(groundPlane, p) && inWorld(p.x, p.z)) { const d = p.distanceTo(ray.ray.origin); if (d < 16) return { ground: true, point: p, distance: d }; }
  return null;
}
function setHoverObj(o, on) { if (o && o.userData && o.userData.btn) { const b = o.userData.btn; if (b.hover !== on) { b.hover = on; b.paint(); } } }
function snapTurn(rad) { const v1 = new THREE.Vector3(), v3 = new THREE.Vector3(); camera.getWorldPosition(v1); rig.rotation.y += rad; rig.updateMatrixWorld(true); camera.getWorldPosition(v3); rig.position.x += v1.x - v3.x; rig.position.z += v1.z - v3.z; }
function xrInput(dt) {
  let mk = false;
  for (const c of ctrls) {
    const s = c.userData.src; if (!s) continue;
    const h = xrCast(c); const o = h && h.obj ? h.obj : null;
    if (o !== c.userData.hover) { setHoverObj(c.userData.hover, false); setHoverObj(o, true); c.userData.hover = o; }
    c.userData.line.scale.z = h ? Math.min(Math.max(h.distance || 4, 0.3), 6) : 4;
    c.userData.line.material.color.set(o ? 0xffd166 : 0xffffff);
    if (h && h.ground) { marker.position.set(h.point.x, 0.035, h.point.z); mk = true; }
    const gp = s.gamepad; if (!gp) continue;
    const ax = gp.axes || [], bt = gp.buttons || [];
    const x = ax.length >= 4 ? ax[2] : (ax[0] || 0), y = ax.length >= 4 ? ax[3] : (ax[1] || 0);
    if (s.handedness === 'right') {
      if (Math.abs(x) > 0.7) { if (!c.userData.snap) { snapTurn(x > 0 ? -Math.PI / 6 : Math.PI / 6); c.userData.snap = true; } }
      else if (Math.abs(x) < 0.3) c.userData.snap = false;
      if (Math.abs(y) > 0.5) { camera.getWorldDirection(_v2); _v2.y = 0; _v2.normalize(); rig.position.x += _v2.x * -y * 1.7 * dt; rig.position.z += _v2.z * -y * 1.7 * dt; clampToWorld(); }
    } else if (Math.abs(x) > 0.22 || Math.abs(y) > 0.22) {
      camera.getWorldDirection(_v2); _v2.y = 0; _v2.normalize(); const rx = -_v2.z, rz = _v2.x;
      rig.position.x += (_v2.x * -y + rx * x) * 1.7 * dt; rig.position.z += (_v2.z * -y + rz * x) * 1.7 * dt; clampToWorld();
    }
    const A = bt[4] && bt[4].pressed, B = bt[5] && bt[5].pressed;
    if (A && !c.userData.A) gNext(); if (B && !c.userData.B) gPrev(); c.userData.A = A; c.userData.B = B;
  }
  marker.visible = mk;
}

// ============================================================================
//  BOOT · XR SESSION · FRAME LOOP · SELF-TEST
// ============================================================================
const FAST = Q.has('fast');
const TT = (ms) => FAST ? Math.max(30, Math.round(ms * 0.02)) : ms;
function loadLogo() { return new Promise((res) => { const im = new Image(); im.onload = () => { LOGO = im; res(); }; im.onerror = () => res(); im.src = 'ashalim-logo.png'; }); }
function initWorld() {
  buildSky(); buildGround(); buildNature(); buildMonument(); buildGate(); buildGuideBoard();
  for (let k = 1; k <= 4; k++) stations[k] = stationBase(k);
  buildPress(stations[1]); buildGarden(stations[2]); buildLetters(stations[3]); buildBridge(stations[4]);
  stations[3].tileBtns = [0, 1, 2, 3, 4].map(() => new TileButton(stations[3].g, 0, 0.86, 1.03, ST_CFG[3].accent));
  buildFinale(); buildHiddenLetters(); buildFireflies(); setupControllers();
  for (let k = 1; k <= 4; k++) paintStation(stations[k]);
  paintFinale();
}
function playAllWords(){ initAudio(); try { const old=window.__narrAudio; if(old){ old.pause(); old.currentTime=0; } const a=new Audio('audio/all_words.mp3'); window.__narrAudio=a; a.play().catch(()=>{}); } catch(e){} }
function startPlay() {
  state.mode = 'play'; state.started = true;
  $('#loading').hidden = true; $('#start').hidden = true; $('#hud').hidden = false; $('#card').hidden = false;
  updateHud(); renderCard();
}
let vrOK = false;
async function vrSupported() { try { return !!(navigator.xr && await navigator.xr.isSessionSupported('immersive-vr')); } catch (e) { return false; } }
function closeVRNotice() { const n = $('#vrNotice'); if (n) n.hidden = true; }
async function openVRNotice() {
  const n = $('#vrNotice'); if (!n) { enterVR(); return; }
  vrOK = await vrSupported();
  const link = $('#vrnLink'); if (link) link.textContent = location.href.split('?')[0].split('#')[0];
  const go = $('#vrnGo'), msg = $('#vrnMsg');
  if (vrOK) {
    msg.textContent = 'האתר מוכן להיפתח כעולם מציאות מדומה. זיהינו משקפי VR מחוברים – לחצו על הכפתור הצהוב כדי להיכנס עכשיו.';
    go.textContent = '🥽 כניסה עכשיו למציאות מדומה';
    go.onclick = async () => { closeVRNotice(); await enterVR(); };
  } else {
    msg.textContent = 'האתר מוכן כעולם VR! פתחו את הקישור בדפדפן של משקפי Meta Quest או במשקפי VR תומכי WebXR, ולחצו שם על כפתור המשקפיים. במחשב זה אפשר להמשיך במצב תלת־ממד במסך.';
    go.textContent = '🥽 המשך במצב תלת־ממד במסך';
    go.onclick = () => { closeVRNotice(); startPlay(); };
  }
  n.hidden = false;
  try {
    if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission();
    if ('Notification' in window && Notification.permission === 'granted') new Notification('עולם השפה העברית – מוכן ל-VR', { body: 'פתחו את האתר במשקפי המציאות המדומה' });
  } catch (e) {}
}
async function enterVR() {
  const st = $('#status');
  try {
    const s = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'] });
    await renderer.xr.setSession(s);
  } catch (e) { if (st) st.textContent = 'לא הצלחנו להיכנס למציאות מדומה: ' + (e && e.message ? e.message : e); }
}
renderer.xr.addEventListener('sessionstart', () => {
  document.body.classList.add('xr'); startPlay();
  camera.rotation.set(0, 0, 0); camera.position.set(0, 0, 0);
  rig.rotation.y = look.yaw; rig.updateMatrixWorld(true);
});
renderer.xr.addEventListener('sessionend', () => {
  document.body.classList.remove('xr');
  camera.position.set(0, EYE, 0); camera.rotation.set(look.pitch, look.yaw, 0); rig.rotation.y = 0;
  if (marker) marker.visible = false;
  $('#card').hidden = false; updateHud(); renderCard();
});

const clock = new THREE.Clock();
function updateFrame() {
  const dt = Math.min(clock.getDelta(), 0.05); state.time += dt; const t = state.time;
  if (renderer.xr.isPresenting) xrInput(dt); else desktopInput(dt);
  checkProximity();
  for (let i = 0; i < ringLetters.length; i++) { const a = i / 22 * TAU + t * 0.115; ringLetters[i].position.set(Math.cos(a) * 1.96, 3.34 + Math.sin(t * 1.25 + i * 0.72) * 0.17, Math.sin(a) * 1.96); }
  if (finale) finale.medal.position.y = 2.58 + Math.sin(t * 1.5) * 0.09;
  updateFireflies(t);
  updateBursts(dt); updateFireworks(dt);
  renderer.render(scene, camera);
}

async function selfTest() {
  const log = [], wait = (ms) => new Promise(r => setTimeout(r, ms));
  const out = document.createElement('div'); out.id = 'testout';
  out.style.cssText = 'position:fixed;top:8px;right:8px;left:8px;z-index:999;background:#0b8a3e;color:#fff;font:700 15px Rubik,Arial;padding:10px 14px;border-radius:12px;white-space:pre-wrap;text-align:center;direction:rtl';
  document.body.appendChild(out); out.textContent = 'SELFTEST running…';
  try {
    startPlay();
    for (let k = 1; k <= 4; k++) {
      enterStation(k); goStation(k); await wait(90);
      const st = stations[k];
      if (st.cfg.letters) {
        for (let r = 0; r < st.cfg.rounds.length; r++) {
          const rd = st.cfg.rounds[r], word = Array.from(rd.word);
          for (const ch of word) {
            const idx = st.tileBtns.findIndex(b => b.mesh.visible && b.letter === ch && b.state === 'idle');
            if (idx < 0) throw new Error('tile ' + ch + ' not found in ' + rd.word);
            tileClick(st, idx); await wait(FAST ? 30 : 60);
          }
          await wait(FAST ? 130 : 2800);
        }
      } else {
        for (let r = 0; r < st.cfg.rounds.length; r++) { const rd = st.cfg.rounds[r]; answerChoice(st, rd.a); await wait(FAST ? 130 : 2700); }
      }
      log.push('תחנה ' + k + ': ' + (st.done ? 'הושלמה' : 'לא הושלמה') + ' (אותות ' + state.badges + ')');
    }
    goStation(5); enterStation(5); await wait(250);
    const ok = state.badges === 4 && state.certified && allDone();
    out.style.background = ok ? '#0b8a3e' : '#a11';
    out.textContent = (ok ? 'SELFTEST PASS' : 'SELFTEST FAIL') + ' | ' + log.join(' | ') + ' | certified=' + state.certified + ' stars=' + state.stars;
    document.title = ok ? 'SELFTEST PASS' : 'SELFTEST FAIL';
    console.log(out.textContent);
  } catch (e) {
    out.style.background = '#a11'; out.textContent = 'SELFTEST ERROR: ' + e.message + ' | ' + log.join(' | '); document.title = 'SELFTEST ERROR'; console.error(e);
  }
}

async function boot() {
  try {
    try { await document.fonts.load('400 40px Rubik', 'אבגדה'); await document.fonts.load('700 40px Rubik', 'אבגדה'); await document.fonts.load('500 40px Rubik', 'אבגדה'); await document.fonts.ready; } catch (e) {}
    await loadLogo();
    $('#loadTxt').textContent = 'בונה את הכיכר, הגן והגשר…';
    initWorld();
    rig.position.set(0, 0, 9.6); look.yaw = 0; look.pitch = 0.05;
    camera.position.set(0, EYE, 0); camera.rotation.set(look.pitch, look.yaw, 0);
    state.mode = 'ready';
    nikudDom(document.body);
    $('#loading').hidden = true; $('#start').hidden = false;
    $('#btnScreen').onclick = () => { initAudio(); startPlay(); };
    $('#nameIn').oninput = (e) => { state.name = e.target.value.slice(0, 24); };
    $('#bNext').onclick = () => gNext();
    $('#bSound').onclick = () => setSound(!state.sound);
    const bl=$('#bListen'); if(bl) bl.onclick=playAllWords; const bl2=$('#btnListen'); if(bl2) bl2.onclick=playAllWords;
    $('#bHelp').onclick = () => { const h = $('#helpCard'); h.hidden = !h.hidden; };
    $('#btnVR').onclick = openVRNotice; $('#vrnScreen').onclick = () => { closeVRNotice(); startPlay(); };
    window.addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.fov = innerWidth < innerHeight ? 86 : 70; camera.updateProjectionMatrix(); });
    renderer.setAnimationLoop(updateFrame);
    window.__ivrit = { state, stations, goStation, enterStation, answerChoice, tileClick, get finale() { return finale; }, collectLetter, hidden };
    const view = Q.get('view');
    if (view !== null) { startPlay(); const k = parseInt(view, 10); if (k >= 1) goStation(k); }
    if (Q.has('selftest')) setTimeout(selfTest, 600);
  } catch (err) {
    const e = $('#err'); e.hidden = false; e.textContent = 'Boot error: ' + (err && err.message ? err.message : err);
    $('#loadTxt').textContent = 'אירעה שגיאה בטעינת העולם: ' + (err && err.message ? err.message : err);
    console.error(err);
  }
}
boot();
