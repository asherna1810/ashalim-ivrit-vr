import * as THREE from './vendor/three.module.min.js';

/* ============================================================
   עברית מתעוררת — עולם VR לשבוע השפה העברית
   יוצר האפליקציה: אשר נחמני
   ============================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const TAU = Math.PI * 2;

/* ---------------- i18n ---------------- */
const I18N = {
  he: {
    dir: 'rtl', kicker: 'שבוע השפה העברית · כיתות ד׳–ו׳',
    title: 'עברית מתעוררת', subtitle: 'מסע במציאות מדומה בין אותיות, מילים וניבים',
    lede: 'אספו חמש אותיות זהב, פגשו את אליעזר בן־יהודה, חדשו מילים, השלימו ניבים ושחקו — וקבלו תעודת אלוף/ת השפה העברית.',
    enter: 'כניסה לעולם', vr: 'כניסה עם משקפי VR', how: 'איך משחקים',
    hintKeys: 'WASD / חצים לתנועה', hintMouse: 'גרירה להסתכלות', hintE: 'לפתיחת מתחם',
    credit1: 'יוצר האפליקציה: <b>אשר נחמני</b>',
    credit2: 'רפרנט חשיבה מחשובית ורובוטיקה · מדריך תקשוב מחוז דרום · בית הספר „אשלים”, אופקים',
    points: 'נקודות', pressE: 'לחצו E כדי להתחיל', walk: 'הליכה', run: 'ריצה', music: 'מוזיקה', help: 'עזרה',
    loading: 'בונים את עיר האותיות…', loading2: 'מכינים את האותיות…', loading3: 'מדליקים פנסים…',
    station: 'מתחם', done: 'הושלם', next: 'הבא', close: 'סגור', again: 'עוד פעילות', continue: 'המשך',
    correct: 'נכון!', wrong: 'כמעט… נסו שוב', great: 'מעולה!', collected: 'אספתם אות', locked: 'השלימו קודם את המתחם הקודם',
    map: 'מפת העולם', mapHelp: 'בחרו מתחם כדי לנווט אליו או לפתוח אותו',
    helpTitle: 'איך משחקים', helpBody: 'הסתכלו עם העכבר או באצבע, וצעדו עם WASD או עם החצים. התקרבו למתחם זוהר ולחצו E. חמש אותיות זהב מוסתרות בעיר — אספו אותן בדרך. במשקפי VR: כוונו בקרן ולחצו על ההדק כדי לבחור.',
    certTitle: 'תעודת אלוף/ת השפה העברית', certFor: 'מוענקת ל', certBody: 'על המסע בעיר האותיות: איסוף חמש אותיות זהב, בית הדפוס של אליעזר בן־יהודה, גן הניבים, סדנת האותיות, גשר ההפכים ומטווח האותיות.',
    certSchool: 'בית הספר „אשלים”, אופקים · שבוע השפה העברית', certDate: 'תאריך', print: 'הדפסה', namePh: 'השם המלא', classPh: 'כיתה', start: 'התחילו את המסע',
    dateLocale: 'he-IL', langBtn: 'ع', langTitle: 'العربية',
    s1: 'שער האותיות', s2: 'בית הדפוס', s3: 'גן הניבים', s4: 'סדנת האותיות', s5: 'גשר ההפכים', s6: 'מטווח האותיות', s7: 'במת הכוכבים',
    s1sub: 'חמש אותיות זהב מוסתרות בעיר', s2sub: 'המילים שאליעזר בן־יהודה חידש', s3sub: 'השלימו את הניב',
    s4sub: 'הרכיבו מילה מאותיות', s5sub: 'מצאו זוגות של הפכים', s6sub: 'ירו באות הנכונה בזמן', s7sub: 'קבלו את התעודה',
    lettersDone: 'כל חמש האותיות נאספו!', goStage: 'עלו לבמת הכוכבים', needLetters: 'אספו קודם את חמש האותיות',
    score: 'ניקוד', streak: 'רצף', time: 'זמן', pairs: 'זוגות', found: 'נמצאו',
    pressStart: 'התחילו', tapLetter: 'הקישו על האות החסרה', buildWord: 'בנו את המילה', flipHint: 'הפכו שני כרטיסים ומצאו זוג הפכים'
  },
  ar: {
    dir: 'rtl', kicker: 'أسبوع اللغة العبرية · الصفوف الرابع–السادس',
    title: 'العبرية تستيقظ', subtitle: 'رحلة في الواقع الافتراضي بين الحروف والكلمات والتعابير',
    lede: 'اجمعوا خمسة حروف ذهبية، والتقوا بإليعازر بن يهودا، وابتكروا كلمات، وأكملوا التعابير، والعبوا — واحصلوا على شهادة بطل اللغة العبرية.',
    enter: 'الدخول إلى العالم', vr: 'الدخول بنظارات VR', how: 'كيف نلعب',
    hintKeys: 'WASD أو الأسهم للحركة', hintMouse: 'اسحب للنظر', hintE: 'لفتح المحطة',
    credit1: 'مطوّر التطبيق: <b>آشر نحماني</b>',
    credit2: 'مركّز التفكير الحاسوبي والروبوتيكا · مدرّب تكنولوجيا المعلومات لواء الجنوب · مدرسة «أشاليم»، أوفاكيم',
    points: 'نقاط', pressE: 'اضغطوا E للبدء', walk: 'مشي', run: 'جري', music: 'موسيقى', help: 'مساعدة',
    loading: 'نبني مدينة الحروف…', loading2: 'نحضّر الحروف…', loading3: 'نشعل الفوانيس…',
    station: 'محطة', done: 'مكتملة', next: 'التالي', close: 'إغلاق', again: 'نشاط آخر', continue: 'متابعة',
    correct: 'صحيح!', wrong: 'تقريبًا… حاولوا مرة أخرى', great: 'ممتاز!', collected: 'جمعتم حرفًا', locked: 'أكملوا المحطة السابقة أولًا',
    map: 'خريطة العالم', mapHelp: 'اختاروا محطة للتنقل إليها أو لفتحها',
    helpTitle: 'كيف نلعب', helpBody: 'انظروا بالفأرة أو بالإصبع، وسيروا بـ WASD أو بالأسهم. اقتربوا من محطة مضيئة واضغطوا E. خمسة حروف ذهبية مخبأة في المدينة — اجمعوها في الطريق. في نظارات VR: وجّهوا الشعاع واضغطوا الزناد للاختيار.',
    certTitle: 'شهادة بطل اللغة العبرية', certFor: 'تُمنح إلى', certBody: 'عن الرحلة في مدينة الحروف: جمع خمسة حروف ذهبية، مطبعة إليعازر بن يهودا، حديقة التعابير، ورشة الحروف، جسر الأضداد، وميدان الحروف.',
    certSchool: 'مدرسة «أشاليم»، أوفاكيم · أسبوع اللغة العبرية', certDate: 'التاريخ', print: 'طباعة', namePh: 'الاسم الكامل', classPh: 'الصف', start: 'ابدأوا الرحلة',
    dateLocale: 'ar-IL', langBtn: 'ע', langTitle: 'עברית',
    s1: 'بوابة الحروف', s2: 'المطبعة', s3: 'حديقة التعابير', s4: 'ورشة الحروف', s5: 'جسر الأضداد', s6: 'ميدان الحروف', s7: 'منصة النجوم',
    s1sub: 'خمسة حروف ذهبية مخبأة في المدينة', s2sub: 'الكلمات التي ابتكرها بن يهودا', s3sub: 'أكملوا التعبير',
    s4sub: 'ركّبوا كلمة من الحروف', s5sub: 'جدوا أزواج الأضداد', s6sub: 'أطلقوا على الحرف الصحيح في الوقت', s7sub: 'استلموا الشهادة',
    lettersDone: 'جُمعت الحروف الخمسة!', goStage: 'اصعدوا إلى منصة النجوم', needLetters: 'اجمعوا الحروف الخمسة أولًا',
    score: 'النقاط', streak: 'تتابع', time: 'الوقت', pairs: 'أزواج', found: 'وُجدت',
    pressStart: 'ابدأوا', tapLetter: 'اضغطوا على الحرف الناقص', buildWord: 'ابنوا الكلمة', flipHint: 'اقلِبوا بطاقتين وجدوا زوج الأضداد'
  }
};
let LANG = localStorage.getItem('ivrit_lang') || 'he';
const T = (k) => (I18N[LANG] && I18N[LANG][k]) || I18N.he[k] || k;

/* ---------------- state ---------------- */
const state = {
  started: false, score: 0, letters: new Set(), done: new Set(),
  stationIndex: 0, sound: true, muted: false, name: '', klass: '', finished: false
};
const LETTERS = ['א', 'ה', 'ב', 'ר', 'ת'];

/* ---------------- audio (procedural) ---------------- */
const AudioKit = (() => {
  let ctx = null, master = null, padGain = null, started = false;
  const ensure = () => {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
    padGain = ctx.createGain(); padGain.gain.value = 0.0; padGain.connect(master);
    return ctx;
  };
  const tone = (freq, dur = 0.18, type = 'sine', vol = 0.22, when = 0) => {
    if (!state.sound) return; const ac = ensure(); if (!ac) return;
    const t0 = ac.currentTime + when;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(master); o.start(t0); o.stop(t0 + dur + 0.02);
  };
  const chord = (arr, dur = 0.5, vol = 0.12) => arr.forEach((f, i) => tone(f, dur, 'triangle', vol, i * 0.045));
  const ambient = () => {
    const ac = ensure(); if (!ac || started) return; started = true;
    const freqs = [110, 164.81, 220, 277.18, 329.63];
    freqs.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
      o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f;
      g.gain.value = 0.035 / (i + 1);
      lfo.frequency.value = 0.05 + i * 0.017; lg.gain.value = 0.02 / (i + 1);
      lfo.connect(lg).connect(g.gain); o.connect(g).connect(padGain);
      o.start(); lfo.start();
    });
    padGain.gain.setTargetAtTime(state.sound ? 1 : 0, ac.currentTime, 2);
  };
  return {
    unlock() { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume(); ambient(); },
    setSound(on) {
      state.sound = on; const ac = ensure(); if (ac && padGain) padGain.gain.setTargetAtTime(on ? 1 : 0, ac.currentTime, 0.3);
    },
    step() { tone(rand(120, 150), 0.09, 'sine', 0.05); },
    click() { tone(660, 0.09, 'triangle', 0.12); },
    good() { chord([523.25, 659.25, 783.99], 0.5, 0.14); },
    great() { chord([523.25, 659.25, 783.99, 1046.5], 0.7, 0.13); },
    bad() { tone(190, 0.22, 'sawtooth', 0.1); tone(150, 0.26, 'sine', 0.09, 0.06); },
    pick() { tone(880, 0.12, 'sine', 0.14); tone(1174, 0.14, 'sine', 0.1, 0.06); },
    whoosh() { tone(420, 0.3, 'sine', 0.05); },
    fanfare() { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.9, 'triangle', 0.13, i * 0.13)); }
  };
})();

/* ---------------- three basics ---------------- */
const canvas = $('#world');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  document.body.innerHTML = '<div style="padding:3rem;font:16px Rubik,sans-serif;color:#fff">הדפדפן אינו תומך ב־WebGL. נסו בדפדפן Chrome עדכני.</div>';
  throw e;
}
const DPR = Math.min(window.devicePixelRatio || 1, 2);
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.xr.enabled = true;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x241a3f, 0.016);

const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.05, 400);
const WORLD = new THREE.Group();
scene.add(WORLD);

/* ---------------- textures ---------------- */
function canvasTex(w, h, draw, { repeat = [1, 1], srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const stoneTex = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#b9a68c'; g.fillRect(0, 0, w, h);
  const rows = 8, bh = h / rows;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * 0.5, bw = w / 4;
    for (let c = -1; c < 5; c++) {
      const x = (c + off) * bw, y = r * bh;
      const tint = 190 + Math.random() * 40;
      g.fillStyle = `rgb(${tint | 0},${(tint - 14) | 0},${(tint - 42) | 0})`;
      g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
      g.strokeStyle = 'rgba(90,70,48,.35)'; g.lineWidth = 2;
      g.strokeRect(x + 2, y + 2, bw - 4, bh - 4);
      for (let i = 0; i < 90; i++) {
        g.fillStyle = `rgba(80,60,40,${Math.random() * 0.09})`;
        g.fillRect(x + Math.random() * bw, y + Math.random() * bh, 2, 2);
      }
    }
  }
}, { repeat: [2, 2] });

const sandTex = canvasTex(1024, 1024, (g, w, h) => {
  const grd = g.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.72);
  grd.addColorStop(0, '#d9c39c'); grd.addColorStop(0.55, '#c9ae84'); grd.addColorStop(1, '#9d8765');
  g.fillStyle = grd; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) {
    const a = Math.random() * 0.12;
    g.fillStyle = Math.random() > 0.5 ? `rgba(255,246,220,${a})` : `rgba(90,70,45,${a})`;
    g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
  // paving rings
  for (let r = 130; r < w * 0.7; r += 96) {
    g.strokeStyle = 'rgba(120,96,66,.22)'; g.lineWidth = 6;
    g.beginPath(); g.arc(w / 2, h / 2, r, 0, TAU); g.stroke();
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU;
    g.strokeStyle = 'rgba(120,96,66,.16)'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * 120, h / 2 + Math.sin(a) * 120);
    g.lineTo(w / 2 + Math.cos(a) * w * 0.7, h / 2 + Math.sin(a) * w * 0.7); g.stroke();
  }
}, { repeat: [1, 1] });

const woodTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#5b3a22'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5; i++) {
    g.fillStyle = `rgba(${90 + i * 12},${60 + i * 8},${34 + i * 5},1)`;
    g.fillRect(0, i * (h / 5) + 2, w, h / 5 - 4);
  }
  for (let i = 0; i < 500; i++) {
    g.strokeStyle = `rgba(30,18,10,${Math.random() * 0.18})`; g.lineWidth = 1;
    const y = Math.random() * h; g.beginPath(); g.moveTo(0, y);
    g.bezierCurveTo(w * 0.3, y + rand(-4, 4), w * 0.6, y + rand(-4, 4), w, y + rand(-3, 3)); g.stroke();
  }
}, { repeat: [2, 1] });

const awningTex = canvasTex(256, 256, (g, w, h) => {
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? '#f6f1e4' : '#b4472f';
    g.fillRect((i * w) / 8, 0, w / 8, h);
  }
}, { repeat: [3, 1] });

const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.32, 'rgba(255,236,180,.75)');
  grd.addColorStop(0.62, 'rgba(255,190,90,.22)'); grd.addColorStop(1, 'rgba(255,170,60,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();

function labelSprite(text, { size = 256, color = '#ffe6a8', font = '700 92px Rubik, sans-serif', bg = 'rgba(12,7,28,.0)' } = {}) {
  const c = document.createElement('canvas'); c.width = size; c.height = size / 2;
  const g = c.getContext('2d');
  g.clearRect(0, 0, c.width, c.height);
  if (bg !== 'none') { g.fillStyle = bg; }
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(255,180,80,.85)'; g.shadowBlur = 26;
  g.fillStyle = color; g.fillText(text, c.width / 2, c.height / 2 + 6);
  g.shadowBlur = 0; g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.35)';
  g.strokeText(text, c.width / 2, c.height / 2 + 6);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false });
  const s = new THREE.Sprite(m); s.scale.set(3.6, 1.8, 1);
  return s;
}

/* ---------------- lights ---------------- */
const hemi = new THREE.HemisphereLight(0x9d8bff, 0xffb066, 0.85); scene.add(hemi);
const key = new THREE.DirectionalLight(0xffd9a8, 2.35);
key.position.set(22, 30, 14); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.near = 1; key.shadow.camera.far = 110;
key.shadow.camera.left = -42; key.shadow.camera.right = 42;
key.shadow.camera.top = 42; key.shadow.camera.bottom = -42;
key.shadow.bias = -0.0009; key.shadow.normalBias = 0.03;
scene.add(key);
const rim = new THREE.DirectionalLight(0x8a5cff, 1.15); rim.position.set(-20, 16, -24); scene.add(rim);
const fill = new THREE.PointLight(0xffb066, 18, 30, 2); fill.position.set(0, 6, 0); scene.add(fill);

/* ---------------- sky ---------------- */
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false,
  uniforms: { uTop: { value: new THREE.Color(0x1a1038) }, uMid: { value: new THREE.Color(0x4b2c86) }, uBot: { value: new THREE.Color(0xff9a5c) }, uSun: { value: new THREE.Color(0xffd28a) } },
  vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `
    varying vec3 vP; uniform vec3 uTop,uMid,uBot,uSun;
    void main(){
      vec3 d = normalize(vP);
      float h = clamp(d.y*0.5+0.5, 0.0, 1.0);
      vec3 col = mix(uBot, uMid, smoothstep(0.30,0.56,h));
      col = mix(col, uTop, smoothstep(0.55,0.98,h));
      float sun = pow(max(dot(d, normalize(vec3(0.55,0.16,-0.82))),0.0), 220.0);
      float halo = pow(max(dot(d, normalize(vec3(0.55,0.16,-0.82))),0.0), 8.0);
      col += uSun * (sun*1.4 + halo*0.22);
      float glow = smoothstep(0.0,0.42,d.y);
      col += vec3(0.10,0.05,0.20)*glow*0.35;
      gl_FragColor = vec4(col,1.0);
    }`
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(220, 40, 26), skyMat);
scene.add(sky);

const starGeo = new THREE.BufferGeometry();
{
  const n = 1400, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const th = Math.random() * TAU, ph = Math.acos(rand(0.05, 1));
    const r = 175;
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.cos(ph) * 0.9 + 20;
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
}
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xdfe6ff, size: 0.85, sizeAttenuation: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
scene.add(stars);

/* ---------------- ground ---------------- */
const outer = new THREE.Mesh(new THREE.CircleGeometry(160, 64),
  new THREE.MeshStandardMaterial({ color: 0x3a2b45, roughness: 1 }));
outer.rotation.x = -Math.PI / 2; outer.position.y = -0.06; scene.add(outer);

const ground = new THREE.Mesh(new THREE.CircleGeometry(46, 128),
  new THREE.MeshStandardMaterial({ map: sandTex, color: 0xffffff, roughness: 0.94, metalness: 0.02 }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

// plaza inlay ring
const inlay = new THREE.Mesh(new THREE.RingGeometry(9.2, 10.1, 96),
  new THREE.MeshStandardMaterial({ color: 0x6b4f2f, roughness: 0.6, metalness: 0.35 }));
inlay.rotation.x = -Math.PI / 2; inlay.position.y = 0.012; inlay.receiveShadow = true; scene.add(inlay);

/* ---------------- materials ---------------- */
const M = {
  stone: new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xe8dcc6, roughness: 0.88, metalness: 0.03 }),
  stoneDark: new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xb8a98a, roughness: 0.9 }),
  wood: new THREE.MeshStandardMaterial({ map: woodTex, color: 0xd8b48f, roughness: 0.82 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xf6c667, roughness: 0.28, metalness: 0.95, emissive: 0x3a2400, emissiveIntensity: 0.6 }),
  glassWarm: new THREE.MeshStandardMaterial({ color: 0xffcf8a, emissive: 0xffb45c, emissiveIntensity: 2.2, roughness: 0.35 }),
  fabric: new THREE.MeshStandardMaterial({ map: awningTex, roughness: 0.9, side: THREE.DoubleSide }),
  water: null,
  leaf: new THREE.MeshStandardMaterial({ color: 0x2f7d4f, roughness: 0.75, side: THREE.DoubleSide }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x6b4a2c, roughness: 0.95 })
};
M.stoneDark = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xc0ab8e, roughness: 0.9, metalness: 0.02 });

const waterMat = new THREE.ShaderMaterial({
  transparent: true,
  uniforms: { uTime: { value: 0 }, uDeep: { value: new THREE.Color(0x0b3d63) }, uShallow: { value: new THREE.Color(0x49d6d0) } },
  vertexShader: `varying vec2 vUv; varying vec3 vP; uniform float uTime;
    void main(){ vUv=uv; vP=position; vec3 p=position; p.z += sin(p.x*2.0+uTime*1.6)*0.035 + cos(p.y*2.4+uTime*1.2)*0.03;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0); }`,
  fragmentShader: `varying vec2 vUv; varying vec3 vP; uniform float uTime; uniform vec3 uDeep,uShallow;
    void main(){
      vec2 c = vUv-0.5; float r = length(c)*2.0;
      float w = sin(r*18.0 - uTime*2.6)*0.5+0.5;
      float w2 = sin(c.x*26.0+uTime*1.7)*sin(c.y*22.0-uTime*1.3);
      vec3 col = mix(uShallow, uDeep, smoothstep(0.1,0.95,r));
      col += vec3(0.35,0.55,0.6)*pow(w,3.0)*0.35;
      col += vec3(0.25,0.4,0.5)*max(w2,0.0)*0.18;
      gl_FragColor = vec4(col, 0.88);
    }`
});

/* ---------------- props ---------------- */
function shadowize(m, cast = true, receive = true) { m.castShadow = cast; m.receiveShadow = receive; return m; }

function makeWindowLegacy(w = 0.9, h = 1.5) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, h + 0.22, 0.12), M.gold);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M.glassWarm);
  glass.position.z = 0.08;
  const arch = new THREE.Mesh(new THREE.CylinderGeometry(w / 2 + 0.11, w / 2 + 0.11, 0.12, 16, 1, false, 0, Math.PI), M.gold);
  arch.rotation.z = -Math.PI / 2; arch.rotation.y = Math.PI / 2; arch.position.y = h / 2 + 0.11;
  g.add(frame, glass, arch);
  return g;
}

function makeDome(r = 1.8, color = 0x2f8f86) {
  const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16, 0, TAU, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.75 }));
  dome.castShadow = true;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.02, r * 1.06, 0.24, 24), M.gold);
  base.position.y = -0.02;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 8), M.gold);
  tip.position.y = r + 0.2;
  const g = new THREE.Group(); g.add(dome, base, tip); return g;
}

function makeArchDoor(w = 1.6, h = 2.6) {
  const g = new THREE.Group();
  const wood = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), M.wood);
  wood.position.y = h / 2;
  const arch = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.14, 20, 1, false, 0, Math.PI), M.wood);
  arch.rotation.x = Math.PI / 2; arch.rotation.z = Math.PI / 2; arch.position.y = h;
  const frame = new THREE.Mesh(new THREE.TorusGeometry(w / 2 + 0.1, 0.09, 8, 24, Math.PI), M.gold);
  frame.position.y = h;
  g.add(wood, arch, frame);
  return g;
}

function makeBuilding({ x, z, rot = 0, w = 6, d = 5, h = 5, dome = true, domeColor = 0x2f8f86, balconies = true }) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M.stone); shadowize(body);
  body.position.y = h / 2; g.add(body);
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.32, d + 0.5), M.stoneDark);
  cornice.position.y = h + 0.1; shadowize(cornice); g.add(cornice);
  if (dome) { const dm = makeDome(Math.min(w, d) * 0.34, domeColor); dm.position.y = h + 0.28; g.add(dm); }
  // windows
  const rows = Math.max(1, Math.floor(h / 2.6));
  for (let r = 0; r < rows; r++) {
    for (let c = -1; c <= 1; c++) {
      const win = makeWindow(0.85, 1.35);
      win.position.set(c * (w / 3.1), 1.9 + r * 2.3, d / 2 + 0.07);
      g.add(win);
      const win2 = win.clone(); win2.position.z = -d / 2 - 0.07; win2.rotation.y = Math.PI; g.add(win2);
    }
  }
  const door = makeArchDoor(Math.min(1.7, w * 0.3), 2.5);
  door.position.set(0, 0.02, d / 2 + 0.08); g.add(door);
  if (balconies) {
    const balc = new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, 0.14, 0.9), M.wood);
    balc.position.set(0, h * 0.62, d / 2 + 0.4); shadowize(balc); g.add(balc);
    for (let i = 0; i < 6; i++) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 6), M.gold);
      rail.position.set(-w * 0.32 + i * (w * 0.64 / 5), h * 0.62 + 0.35, d / 2 + 0.82); g.add(rail);
    }
  }
  return g;
}

function makePalm(x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  const segs = 6; let y = 0, lean = rand(-0.06, 0.06);
  for (let i = 0; i < segs; i++) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.19 - i * 0.017, 0.21 - i * 0.017, 0.85, 8), M.trunk);
    seg.position.set(lean * i * 1.2, y + 0.42, 0); seg.rotation.z = lean * i; shadowize(seg); g.add(seg); y += 0.8;
  }
  const top = new THREE.Group(); top.position.set(lean * segs * 1.2, y + 0.2, 0);
  for (let i = 0; i < 9; i++) {
    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.34, 2.5, 4, 1, true), M.leaf);
    const a = (i / 9) * TAU;
    frond.position.set(Math.cos(a) * 0.9, 0.28, Math.sin(a) * 0.9);
    frond.rotation.z = Math.PI / 2.35; frond.rotation.y = -a;
    frond.scale.set(1, 1, 0.16); shadowize(frond); top.add(frond);
  }
  const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), M.gold);
  fruit.position.y = -0.15; top.add(fruit);
  g.add(top);
  return g;
}

function makeLanternLegacy(x, y, z, color = 0xffb45c, light = false) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xfff0c9, emissive: color, emissiveIntensity: 3.2, roughness: 0.3 }));
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.16, 8), M.gold); cap.position.y = 0.26;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.scale.set(1.7, 1.7, 1);
  g.add(body, cap, glow);
  if (light) { const pl = new THREE.PointLight(color, 22, 17, 2); pl.position.y = 0.05; g.add(pl); }
  return g;
}

function makeStall(x, z, rot, color) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.0, 1.5), M.wood); shadowize(counter);
  counter.position.y = 0.5; g.add(counter);
  for (const sx of [-1.5, 1.5]) for (const sz of [-0.6, 0.6]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6), M.wood);
    pole.position.set(sx, 1.3, sz); g.add(pole);
  }
  const awning = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 2.0), M.fabric);
  awning.position.set(0, 2.6, 0); awning.rotation.x = 0.12; shadowize(awning); g.add(awning);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.scale.set(4, 2.2, 1); glow.position.set(0, 1.8, 0); g.add(glow);
  return g;
}

/* ---------------- fountain ---------------- */
const fountain = new THREE.Group(); scene.add(fountain);
{
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(4.3, 4.6, 0.62, 48), M.stone); shadowize(basin);
  basin.position.y = 0.31; fountain.add(basin);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(4.32, 0.13, 10, 48), M.gold);
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.64; fountain.add(rim);
  const water = new THREE.Mesh(new THREE.CircleGeometry(4.1, 64), waterMat);
  water.rotation.x = -Math.PI / 2; water.position.y = 0.58; fountain.add(water);
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 2.4, 20), M.stone); shadowize(column);
  column.position.y = 1.6; fountain.add(column);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 0.55, 0.34, 28), M.stoneDark); shadowize(bowl);
  bowl.position.y = 2.85; fountain.add(bowl);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 18), new THREE.MeshStandardMaterial({ color: 0xfff0c9, emissive: 0xffc46b, emissiveIntensity: 4.2, roughness: 0.2 }));
  orb.position.y = 3.5; fountain.add(orb);
  const orbGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffc46b, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  orbGlow.scale.set(5, 5, 1); orbGlow.position.y = 3.5; fountain.add(orbGlow);
  fountain.userData.orb = orb; fountain.userData.orbGlow = orbGlow; fountain.userData.water = waterMat;
  // jets
  const jN = 90, jp = new Float32Array(jN * 3);
  for (let i = 0; i < jN; i++) {
    const a = Math.random() * TAU, r = Math.random() * 0.9;
    jp[i * 3] = Math.cos(a) * r; jp[i * 3 + 1] = 3.4 + Math.random() * 0.6; jp[i * 3 + 2] = Math.sin(a) * r;
  }
  const jg = new THREE.BufferGeometry(); jg.setAttribute('position', new THREE.BufferAttribute(jp, 3));
  const jets = new THREE.Points(jg, new THREE.PointsMaterial({ color: 0xcdf3ff, size: 0.09, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  fountain.add(jets); fountain.userData.jets = jets;
}

/* ---------------- city layout ---------------- */
const colliders = []; // {x,z,r}
function addCollider(x, z, r) { colliders.push({ x, z, r }); }

const city = new THREE.Group(); WORLD.add(city);

// buildings ring
const buildings = [
  { x: -24, z: -14, rot: 0.55, w: 8, d: 6.5, h: 6.5, dome: true, domeColor: 0x2f8f86 },
  { x: -25, z: 2, rot: 0.2, w: 7, d: 6, h: 8.5, dome: true, domeColor: 0x8f5a2f },
  { x: -22, z: 16, rot: -0.4, w: 9, d: 6, h: 5.5, dome: false },
  { x: -8, z: 25, rot: 0.12, w: 7, d: 5, h: 6, dome: true, domeColor: 0x2f6f8f },
  { x: 8, z: 25, rot: -0.15, w: 7, d: 5, h: 6.5, dome: false },
  { x: 24, z: 15, rot: 0.42, w: 8, d: 6, h: 6, dome: true, domeColor: 0x2f8f6a },
  { x: 26, z: 0, rot: -0.25, w: 7, d: 6, h: 9, dome: true, domeColor: 0x8f5a2f },
  { x: 23, z: -15, rot: -0.5, w: 9, d: 6.5, h: 5.5, dome: false },
  { x: 9, z: -26, rot: 0.1, w: 8, d: 6, h: 7, dome: true, domeColor: 0x2f6f8f },
  { x: -9, z: -26, rot: -0.1, w: 8, d: 6, h: 6, dome: false }
];
buildings.forEach(b => {
  const m = makeBuilding(b);
  city.add(m);
  addCollider(b.x, b.z, Math.max(b.w, b.d) * 0.62);
});

// palms
[[-12, 20], [13, 21], [-20, -2], [20, 4], [-6, 12], [7, 13], [-18, -16], [18, -18]].forEach(([x, z], i) => {
  city.add(makePalm(x, z, rand(0.9, 1.25))); addCollider(x, z, 0.5);
});

// market stalls
[[-10, 9, 0.4, 0xffb45c], [10, 10, -0.5, 0xff7ab8], [-11, -10, 0.9, 0x67f0c0], [11, -11, -1.0, 0xa06bff]].forEach(([x, z, r, c]) => {
  city.add(makeStall(x, z, r, c)); addCollider(x, z, 1.9);
});

// lantern string lights between poles around the plaza
const polePts = [];
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * TAU + 0.1, r = 20.5;
  const x = Math.cos(a) * r, z = Math.sin(a) * r;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 4.2, 8), M.wood);
  pole.position.set(x, 2.1, z); shadowize(pole); city.add(pole);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), M.gold); cap.position.set(x, 4.3, z); city.add(cap);
  polePts.push(new THREE.Vector3(x, 4.15, z));
}
for (let i = 0; i < polePts.length; i++) {
  const a = polePts[i], b = polePts[(i + 1) % polePts.length];
  const mid = a.clone().lerp(b, 0.5); mid.y -= 0.75;
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const pts = curve.getPoints(9);
  for (let k = 1; k < pts.length - 1; k += 2) {
    const lamp = makeLantern(pts[k].x, pts[k].y - 0.2, pts[k].z, 0xffc46b, i % 3 === 0 && k === 4);
    city.add(lamp);
  }
}

// scattered lanterns near buildings
[[-19, 2.3, -10], [19, 2.3, 6], [-3, 2.3, 21], [4, 2.3, -22]].forEach(([x, y, z]) => city.add(makeLantern(x, y, z, 0xffa95c, false)));

/* ---------------- station markers ---------------- */
const STATIONS = [
  { id: 's1', name: () => T('s1'), sub: () => T('s1sub'), pos: new THREE.Vector3(0, 0, 21), icon: '✧' },
  { id: 's2', name: () => T('s2'), sub: () => T('s2sub'), pos: new THREE.Vector3(-15, 0, -8), icon: '🕮' },
  { id: 's3', name: () => T('s3'), sub: () => T('s3sub'), pos: new THREE.Vector3(-16, 0, 7), icon: '❀' },
  { id: 's4', name: () => T('s4'), sub: () => T('s4sub'), pos: new THREE.Vector3(16, 0, 7), icon: '✎' },
  { id: 's5', name: () => T('s5'), sub: () => T('s5sub'), pos: new THREE.Vector3(16, 0, -8), icon: '⇄' },
  { id: 's6', name: () => T('s6'), sub: () => T('s6sub'), pos: new THREE.Vector3(-7, 0, -18), icon: '◎' },
  { id: 's7', name: () => T('s7'), sub: () => T('s7sub'), pos: new THREE.Vector3(0, 0, -19), icon: '★' }
];

const markers = [];
STATIONS.forEach((st, i) => {
  const g = new THREE.Group(); g.position.copy(st.pos);
  const color = i === 6 ? 0xffd27a : [0xffc46b, 0x9ee7ff, 0xffa8d4, 0xb6ffd9, 0xc9a8ff, 0xffd27a, 0xffe6a8][i];

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.055, 10, 64),
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 2.4, roughness: 0.25, metalness: 0.6 }));
  ring.position.y = 2.05; g.add(ring);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.02, 8, 64),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 }));
  inner.position.y = 2.05; g.add(inner);

  // arch pillars
  for (const sx of [-1.55, 1.55]) {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 2.6, 10), M.stone); shadowize(pil);
    pil.position.set(sx, 1.3, 0); g.add(pil);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), M.gold); cap.position.set(sx, 2.68, 0); g.add(cap);
  }

  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.scale.set(7, 7, 1); glow.position.y = 2.0; g.add(glow);

  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.9, 40),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2; disc.position.y = 0.02; g.add(disc);

  const lbl = labelSprite(st.name(), { size: 512, font: '700 76px Rubik, sans-serif' });
  lbl.position.y = 3.5; lbl.scale.set(4.4, 2.2, 1); g.add(lbl);

  const icon = labelSprite(st.icon, { size: 256, font: '700 150px Rubik, sans-serif', color: '#fff8e6' });
  icon.position.y = 2.05; icon.scale.set(1.5, 1.5, 1); g.add(icon);

  world_extra_light: {
    if (i < 3) { const pl = new THREE.PointLight(color, 14, 12, 2); pl.position.y = 2.2; g.add(pl); }
  }

  city.add(g);
  markers.push({ group: g, ring, inner, glow, disc, label: lbl, icon, station: st, done: false });
});

/* ---------------- entrance gate ---------------- */
{
  const g = new THREE.Group(); g.position.set(0, 0, 24.5);
  for (const sx of [-3.2, 3.2]) {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(1.2, 7.5, 1.2), M.stone); shadowize(pil);
    pil.position.set(sx, 3.75, 0); g.add(pil);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.1, 4), M.gold); cap.position.set(sx, 8.0, 0); cap.rotation.y = Math.PI / 4; g.add(cap);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(7.6, 1.1, 1.1), M.stoneDark); shadowize(beam);
  beam.position.y = 7.4; g.add(beam);
  const sign = labelSprite('עִבְרִית מִתְעוֹרֶרֶת', { size: 1024, font: '700 84px Rubik, sans-serif' });
  sign.position.set(0, 6.2, 0.7); sign.scale.set(7.2, 3.6, 1); g.add(sign);
  city.add(g);
  addCollider(-3.2, 24.5, 1.1); addCollider(3.2, 24.5, 1.1);
}

/* ---------------- golden letters ---------------- */
const letterSprites = [];
const letterPositions = [
  new THREE.Vector3(-9.5, 0, 15.5), new THREE.Vector3(12.5, 0, 15),
  new THREE.Vector3(-20, 0, 10.5), new THREE.Vector3(21, 0, -2),
  new THREE.Vector3(-12, 0, -20)
];
LETTERS.forEach((ch, i) => {
  const g = new THREE.Group(); g.position.copy(letterPositions[i]); g.position.y = 1.45;
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  const grd = x.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, '#fff6d8'); grd.addColorStop(0.45, '#f6c667'); grd.addColorStop(1, '#d99527');
  x.font = '700 190px Rubik, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.shadowColor = 'rgba(255,190,90,.9)'; x.shadowBlur = 30;
  x.fillStyle = grd; x.fillText(ch, 128, 140);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  sp.scale.set(1.5, 1.5, 1);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffc46b, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.scale.set(3.4, 3.4, 1);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.035, 8, 40),
    new THREE.MeshBasicMaterial({ color: 0xffd88a, transparent: true, opacity: 0.8 }));
  ring.rotation.x = 1.1;
  g.add(glow, ring, sp);
  city.add(g);
  letterSprites.push({ group: g, letter: ch, glow, ring, taken: false, base: g.position.y, phase: Math.random() * TAU });
});

/* ---------------- atmosphere particles ---------------- */
{
  const N = 700, pos = new Float32Array(N * 3), seed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * 34;
    pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = rand(0.3, 12); pos[i * 3 + 2] = Math.sin(a) * r;
    seed[i] = Math.random() * 100;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.PointsMaterial({ color: 0xffd9a0, size: 0.055, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending, map: glowTex });
  const dust = new THREE.Points(geo, mat); scene.add(dust);
  window.__dust = { mesh: dust, geo };
}

// distant glow band (horizon fog)
{
  const g = new THREE.Mesh(new THREE.CylinderGeometry(70, 70, 26, 64, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x6a3ba8, transparent: true, opacity: 0.14, side: THREE.BackSide, depthWrite: false }));
  g.position.y = 10; scene.add(g);
}

/* ---------------- player ---------------- */
const player = {
  pos: new THREE.Vector3(0, 0, 30.5), yaw: 0, pitch: -0.02,
  vel: new THREE.Vector3(), bob: 0, moving: false, eye: 1.68, run: false
};
const keys = new Set();
let dragging = false, lastX = 0, lastY = 0, joyVec = { x: 0, y: 0 }, nearStation = -1, started = false;

addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  keys.add(k);
  if (k === 'e' && nearStation >= 0) openStation(nearStation);
  if (k === 'h') toggleHelp();
  if (k === 'm') toggleSound();
  if (k === 'escape') closeVeil();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.55) return;
  dragging = true; lastX = e.clientX; lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  lastX = e.clientX; lastY = e.clientY;
  player.yaw -= dx * 0.0032;
  player.pitch = clamp(player.pitch - dy * 0.0028, -1.15, 1.15);
});
addEventListener('pointerup', () => { dragging = false; });

// joystick
const joy = $('#joy'), knob = joy.querySelector('i');
let joyId = null;
function joyStart(e) { joyId = e.pointerId; joy.setPointerCapture(e.pointerId); joyMove(e); }
function joyMove(e) {
  if (joyId !== e.pointerId) return;
  const r = joy.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2);
  const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
  joyVec.x = dx; joyVec.y = dy;
  knob.style.transform = `translate(${dx * 32}px,${dy * 32}px)`;
}
function joyEnd(e) { if (joyId === e.pointerId) { joyId = null; joyVec.x = joyVec.y = 0; knob.style.transform = ''; } }
joy.addEventListener('pointerdown', joyStart);
joy.addEventListener('pointermove', joyMove);
joy.addEventListener('pointerup', joyEnd);
joy.addEventListener('pointercancel', joyEnd);

if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');

function updatePlayer(dt) {
  const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
  let ix = 0, iz = 0;
  if (keys.has('w') || keys.has('arrowup')) iz += 1;
  if (keys.has('s') || keys.has('arrowdown')) iz -= 1;
  if (keys.has('d') || keys.has('arrowright')) ix += 1;
  if (keys.has('a') || keys.has('arrowleft')) ix -= 1;
  if (joyId !== null) { ix += joyVec.x; iz -= joyVec.y; }
  const mag = Math.hypot(ix, iz);
  player.moving = mag > 0.08;
  player.run = keys.has('shift');
  const speed = (player.run ? 6.6 : 3.9) * (document.body.classList.contains('touch') ? 0.92 : 1);
  if (player.moving) {
    const dir = fwd.clone().multiplyScalar(iz).add(right.multiplyScalar(ix)).normalize();
    const step = dir.multiplyScalar(speed * dt);
    player.pos.add(step);
    player.bob += dt * (player.run ? 12 : 8.4);
    if (Math.sin(player.bob) > 0.985 && Math.random() < 0.5) AudioKit.step();
  }
  // boundary
  const r = Math.hypot(player.pos.x, player.pos.z);
  if (r > 31) { player.pos.x *= 31 / r; player.pos.z *= 31 / r; }
  // colliders
  for (const c of colliders) {
    const dx = player.pos.x - c.x, dz = player.pos.z - c.z;
    const d = Math.hypot(dx, dz), min = c.r + 0.5;
    if (d < min && d > 1e-4) {
      player.pos.x = c.x + (dx / d) * min;
      player.pos.z = c.z + (dz / d) * min;
    }
  }
  // fountain
  const fd = Math.hypot(player.pos.x, player.pos.z);
  if (fd < 5.3 && fd > 1e-4) { player.pos.x *= 5.3 / fd; player.pos.z *= 5.3 / fd; }

  const bobY = Math.sin(player.bob) * (player.run ? 0.055 : 0.032);
  camera.position.set(player.pos.x, player.eye + bobY, player.pos.z);
  camera.rotation.set(0, 0, 0);
  camera.rotateY(player.yaw);
  camera.rotateX(player.pitch);
}

/* ---------------- HUD ---------------- */
function buildHud() {
  const dots = $('#stationDots');
  dots.innerHTML = '';
  STATIONS.forEach((st, i) => {
    const d = document.createElement('button');
    d.className = 'dot'; d.dataset.i = i; d.title = st.name();
    d.innerHTML = `<span>${st.icon}</span>`;
    d.addEventListener('click', () => { AudioKit.click(); openStation(i); });
    dots.appendChild(d);
  });
  const lw = $('#letters');
  lw.innerHTML = '';
  LETTERS.forEach(ch => {
    const s = document.createElement('span');
    s.className = 'lt'; s.textContent = ch; s.dataset.letter = ch;
    lw.appendChild(s);
  });
  updateHud();
}
function updateHud() {
  $('#scoreVal').textContent = state.score;
  $$('.lt').forEach(el => el.classList.toggle('got', state.letters.has(el.dataset.letter)));
  $$('#stationDots .dot').forEach((el, i) => {
    el.classList.toggle('done', state.done.has(STATIONS[i].id));
    el.classList.toggle('near', i === nearStation);
  });
}

let toastTimer = 0;
function toast(msg, ms = 2200) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), ms);
}

function addScore(n = 10) { state.score += n; updateHud(); }

/* ---------------- letters ---------------- */
function collectLetter(entry, i) {
  if (entry.taken) return;
  entry.taken = true;
  state.letters.add(entry.letter);
  state.score += 15;
  entry.group.visible = false;
  AudioKit.pick();
  toast(`${T('collected')} ${entry.letter} · +15`);
  updateHud();
  burst(new THREE.Vector3(entry.group.position.x, 1.6, entry.group.position.z), 0xffd88a, 40);
  if (state.letters.size === LETTERS.length) {
    toast(T('lettersDone'), 2600);
    setTimeout(() => { if (!state.done.has('s7')) openStation(6); }, 900);
  }
}

/* ---------------- content ---------------- */
const K = {
  quiz: [
    { q: { he: 'איזו מילה חידש אליעזר בן־יהודה?', ar: 'أي كلمة ابتكرها إليعازر بن يهودا؟' },
      o: [{ he: 'עיתון', ar: 'صحيفة' }, { he: 'מכתב', ar: 'رسالة' }, { he: 'לוח', ar: 'لوح' }, { he: 'ספר', ar: 'كتاب' }], a: 0,
      why: { he: '„עיתון” מן השורש ע־ת־ת, מן המילה „עת” — זמן. עד אז אמרו „כתב עת”.', ar: '«صحيفة» من الجذر ع-ت-ت المرتبط بكلمة «وقت».' } },
    { q: { he: 'ומה עם הקינוח הקר?', ar: 'وماذا عن الحلوى الباردة؟' },
      o: [{ he: 'ממתק', ar: 'حلوى' }, { he: 'גלידה', ar: 'مثلجات' }, { he: 'עוגה', ar: 'كعكة' }, { he: 'סוכריה', ar: 'سكاكر' }], a: 1,
      why: { he: '„גלידה” מן השורש ג־ל־ד, כמו „קרח” — כי היא קפואה.', ar: '«مثلجات» من الجذر ج-ل-د المرتبط بالجليد.' } },
    { q: { he: 'איך קראו לכלי הנסיעה על פסי ברזל?', ar: 'ماذا سُمّي وسيط السفر على القضبان؟' },
      o: [{ he: 'עגלה', ar: 'عربة' }, { he: 'כרכרה', ar: 'مركبة' }, { he: 'רכבת', ar: 'قطار' }, { he: 'ספינה', ar: 'سفينة' }], a: 2,
      why: { he: '„רכבת” מן השורש ר־כ־ב, וגם „מרכבה” קרוב אליה.', ar: '«قطار» من الجذر ر-ك-ب المرتبط بالركوب.' } },
    { q: { he: 'איך קוראים לספר שמסביר מילים?', ar: 'ماذا نسمي الكتاب الذي يشرح الكلمات؟' },
      o: [{ he: 'מחברת', ar: 'دفتر' }, { he: 'מילון', ar: 'قاموس' }, { he: 'ספר', ar: 'كتاب' }, { he: 'קלסר', ar: 'ملف' }], a: 1,
      why: { he: '„מילון” מן השורש מ־ל־ל — אוסף של מילים.', ar: '«قاموس» من الجذر م-ل-ل — مجموعة كلمات.' } },
    { q: { he: 'ובמה מביטים למרחק?', ar: 'وبماذا ننظر إلى البعيد؟' },
      o: [{ he: 'עדשה', ar: 'عدسة' }, { he: 'מראה', ar: 'مرآة' }, { he: 'משקפת', ar: 'منظار' }, { he: 'זכוכית', ar: 'زجاج' }], a: 2,
      why: { he: '„משקפת” מן השורש ש־ק־ף — להביט.', ar: '«منظار» من الجذر ش-ك-ف — النظر.' } }
  ],
  idioms: [
    { pre: { he: 'לִשְׁבֹּר אֶת הָ', ar: 'لِنَكْسِرَ ال' }, o: [{ he: 'קרח', ar: 'جليد' }, { he: 'לחם', ar: 'خبز' }, { he: 'חלון', ar: 'نافذة' }], a: 0,
      why: { he: '„לשבור את הקרח” — להתחיל שיחה ולסיים את המבוכה.', ar: '«كسر الجليد» — بدء الحديث وإنهاء الإحراج.' } },
    { pre: { he: 'אָכַל אֶת הָ', ar: 'أَكَلَ ال' }, o: [{ he: 'תפוח', ar: 'تفاحة' }, { he: 'כובע', ar: 'قبعة' }, { he: 'דג', ar: 'سمكة' }], a: 1,
      why: { he: '„אכל את הכובע” — התבייש מאוד או הודה בטעות.', ar: '«أكل قبعته» — خجل كثيرًا أو اعترف بخطئه.' } },
    { pre: { he: 'הִפִּיל אֶת הָ', ar: 'أَسْقَطَ ال' }, o: [{ he: 'אסימון', ar: 'قطعة نقدية' }, { he: 'כדור', ar: 'كرة' }, { he: 'מטבע', ar: 'عملة' }], a: 0,
      why: { he: '„הפיל את האסימון” — הבין פתאום.', ar: '«سقطت القطعة» — فهم فجأة.' } },
    { pre: { he: 'מַרְגִּישׁ כְּמוֹ דָּג בַּ', ar: 'يشعر مثل السمكة في ال' }, o: [{ he: 'חול', ar: 'رمل' }, { he: 'סלע', ar: 'صخرة' }, { he: 'מים', ar: 'ماء' }], a: 2,
      why: { he: '„כמו דג במים” — מרגיש בנוח ובמקום הנכון.', ar: '«مثل السمكة في الماء» — مرتاح في مكانه.' } }
  ],
  words: [
    { w: 'גלידה', hint: { he: 'קינוח קר שאליעזר בן־יהודה חידש', ar: 'حلوى باردة ابتكرها بن يهودا' } },
    { w: 'עיתון', hint: { he: 'דפים עם חדשות בכל בוקר', ar: 'أوراق بالأخبار كل صباح' } },
    { w: 'משקפת', hint: { he: 'דרכה רואים את הירח מקרוב', ar: 'بها نرى القمر عن قرب' } }
  ],
  pairs: [
    { a: { he: 'גדול', ar: 'كبير' }, b: { he: 'קטן', ar: 'صغير' } },
    { a: { he: 'יום', ar: 'نهار' }, b: { he: 'לילה', ar: 'ليل' } },
    { a: { he: 'אור', ar: 'نور' }, b: { he: 'חושך', ar: 'ظلام' } },
    { a: { he: 'שמח', ar: 'فرحان' }, b: { he: 'עצוב', ar: 'حزين' } },
    { a: { he: 'חם', ar: 'حار' }, b: { he: 'קר', ar: 'بارد' } },
    { a: { he: 'מהר', ar: 'سريع' }, b: { he: 'לאט', ar: 'بطيء' } }
  ],
  range: [
    { w: 'גלידה', miss: 3, opts: ['ד', 'ר', 'ב'] },
    { w: 'עיתון', miss: 3, opts: ['ת', 'נ', 'ע'] },
    { w: 'רכבת', miss: 2, opts: ['כ', 'ב', 'ר'] },
    { w: 'משקפת', miss: 3, opts: ['ק', 'פ', 'מ'] },
    { w: 'מילה', miss: 1, opts: ['ל', 'מ', 'ה'] },
    { w: 'ספר', miss: 1, opts: ['פ', 'ב', 'ס'] }
  ]
};
const pick = (o) => (o && (o[LANG] || o.he)) || '';

/* ---------------- modal shell ---------------- */
const veil = $('#veil'), card = $('#card');
function openVeil(html, cls = '') {
  card.className = 'card ' + cls; card.innerHTML = html;
  veil.classList.add('on');
}
function closeVeil() { veil.classList.remove('on'); }
veil.addEventListener('click', (e) => { if (e.target === veil) closeVeil(); });

function head(i) {
  return `<div class="chip">${STATIONS[i].icon} ${T('station')} ${i + 1} · ${STATIONS[i].name()}</div>`;
}
function foot(prog, note = '') {
  return `<div class="foot"><div class="prog"><i style="width:${prog}%"></i></div><div class="tiny">${note}</div></div>`;
}

/* ---------------- station router ---------------- */
function openStation(i) {
  if (!started) return;
  AudioKit.click();
  const st = STATIONS[i];
  switch (st.id) {
    case 's1': return renderGate();
    case 's2': return renderQuiz();
    case 's3': return renderIdioms();
    case 's4': return renderBuild();
    case 's5': return renderMemory();
    case 's6': return renderRange();
    case 's7': return renderStage();
  }
}
function complete(id, points = 30) {
  if (!state.done.has(id)) { state.done.add(id); state.score += points; }
  updateHud();
}

/* ---------------- station 1: gate ---------------- */
function renderGate() {
  const got = state.letters.size;
  const rows = LETTERS.map(ch => {
    const ok = state.letters.has(ch);
    return `<span class="lt ${ok ? 'got' : ''}" style="width:44px;height:50px;font-size:1.25rem">${ok ? ch : '·'}</span>`;
  }).join('');
  openVeil(`
    ${head(0)}
    <h2>${T('s1')}</h2>
    <p class="q">${LANG === 'he'
      ? 'חמש אותיות זהב מרחפות בעיר. הסתובבו בין הבתים, התקרבו אליהן והן ייאספו מאליהן. אספו את כולן כדי לפתוח את במת הכוכבים.'
      : 'خمسة حروف ذهبية تحلّق في المدينة. تجوّلوا بين البيوت واقتربوا منها لتُجمع. اجمعوها كلها لتفتحوا منصة النجوم.'}</p>
    <div class="slots" style="margin:1rem 0">${rows}</div>
    <div class="foot">
      <span class="tiny">${got}/5 · ${T('points')} ${state.score}</span>
      <button class="btn small" id="gateClose">${T('continue')} ➜</button>
    </div>`);
  $('#gateClose').onclick = () => closeVeil();
  if (got === 5) complete('s1', 20);
}

/* ---------------- station 2: quiz ---------------- */
function renderQuiz() {
  const items = K.quiz.slice(); let idx = 0, right = 0;
  const draw = () => {
    const it = items[idx];
    openVeil(`
      ${head(1)}
      <h2>${T('s2')}</h2>
      <p class="q">${pick(it.q)}</p>
      <div class="opts" id="quizOpts">
        ${it.o.map((o, k) => `<button class="opt" data-k="${k}">${pick(o)}</button>`).join('')}
      </div>
      <div class="feedback" id="fb"></div>
      ${foot((idx / items.length) * 100, LANG === 'he' ? 'שאלה ' + (idx + 1) + ' מתוך ' + items.length : 'سؤال ' + (idx + 1) + ' من ' + items.length)}`);
    $$('#quizOpts .opt').forEach(btn => btn.onclick = () => {
      const k = +btn.dataset.k;
      const ok = k === it.a;
      $$('#quizOpts .opt').forEach((b, bi) => {
        b.disabled = true;
        if (bi === it.a) b.classList.add('ok');
        if (bi === k && !ok) b.classList.add('bad');
      });
      const fb = $('#fb');
      fb.textContent = (ok ? '✓ ' + T('correct') : '✗ ' + T('wrong')) + ' ' + pick(it.why);
      fb.className = 'feedback' + (ok ? '' : ' bad');
      if (ok) { right++; AudioKit.good(); addScore(12); } else AudioKit.bad();
      setTimeout(() => {
        idx++;
        if (idx < items.length) draw();
        else {
          const perfect = right === items.length;
          AudioKit.great();
          complete('s2', 20 + right * 4);
          openVeil(`
            ${head(1)}
            <h2>${perfect ? '🏆 ' + T('great') : '✓ ' + T('done')}</h2>
            <p class="q">${LANG === 'he' ? `ענית נכון על ${right} מתוך ${items.length} שאלות בבית הדפוס של בן־יהודה.` : `أجبتم بشكل صحيح على ${right} من ${items.length} أسئلة في مطبعة بن يهودا.`}</p>
            ${foot(100, '+' + (20 + right * 4) + ' ' + T('points'))}
            <div class="foot"><button class="btn" id="qClose">${T('continue')} ➜</button></div>`);
          $('#qClose').onclick = () => { closeVeil(); };
        }
      }, ok ? 1300 : 1900);
    });
  };
  draw();
}

/* ---------------- station 3: idioms ---------------- */
function renderIdioms() {
  const items = K.idioms.slice(); let idx = 0, right = 0;
  const draw = () => {
    const it = items[idx];
    openVeil(`
      ${head(2)}
      <h2>${T('s3')}</h2>
      <p class="q" style="font-size:1.25rem">${pick(it.pre)}<b style="border-bottom:2px dashed #f6c667;padding:0 .3rem">?</b></p>
      <div class="opts" id="idOpts">${it.o.map((o, k) => `<button class="opt" data-k="${k}">${pick(o)}</button>`).join('')}</div>
      <div class="feedback" id="fb"></div>
      ${foot((idx / items.length) * 100, (idx + 1) + ' / ' + items.length)}`);
    $$('#idOpts .opt').forEach(btn => btn.onclick = () => {
      const k = +btn.dataset.k, ok = k === it.a;
      $$('#idOpts .opt').forEach((b, bi) => { b.disabled = true; if (bi === it.a) b.classList.add('ok'); if (bi === k && !ok) b.classList.add('bad'); });
      const fb = $('#fb'); fb.textContent = (ok ? '✓ ' : '✗ ') + pick(it.why); fb.className = 'feedback' + (ok ? '' : ' bad');
      ok ? (right++, AudioKit.good(), addScore(10)) : AudioKit.bad();
      setTimeout(() => {
        idx++;
        if (idx < items.length) draw(); else {
          AudioKit.great(); complete('s3', 20 + right * 4);
          openVeil(`${head(2)}<h2>🌸 ${T('great')}</h2>
            <p class="q">${LANG === 'he' ? `השלמת ${right} מתוך ${items.length} ניבים. עכשיו אפשר לספר אותם גם בבית.` : `أكملتم ${right} من ${items.length} تعابير.`}</p>
            ${foot(100, '+' + (20 + right * 4) + ' ' + T('points'))}
            <div class="foot"><button class="btn" id="iClose">${T('continue')} ➜</button></div>`);
          $('#iClose').onclick = closeVeil;
        }
      }, ok ? 1200 : 1800);
    });
  };
  draw();
}

/* ---------------- station 4: build a word ---------------- */
function renderBuild() {
  const list = K.words.slice(); let idx = 0, score = 0;
  const draw = () => {
    const item = list[idx], letters = item.w.split('').sort(() => Math.random() - 0.5);
    const slots = item.w.split('').map((_, k) => `<div class="slot" data-k="${k}"></div>`).join('');
    openVeil(`
      ${head(3)}
      <h2>${T('s4')}</h2>
      <p class="q">${pick(item.hint)} — <b>${T('buildWord')}</b></p>
      <div class="slots" id="slots">${slots}</div>
      <div class="tiles" id="tiles">${letters.map((ch, k) => `<button class="tile" data-ch="${ch}" data-k="${k}">${ch}</button>`).join('')}</div>
      <div class="feedback" id="fb"></div>
      ${foot((idx / list.length) * 100, (idx + 1) + ' / ' + list.length)}`);
    const chosen = [];
    const render = () => {
      $$('#slots .slot').forEach((s, k) => {
        s.textContent = chosen[k] ? chosen[k].ch : '';
        s.classList.toggle('filled', !!chosen[k]);
      });
    };
    $$('#tiles .tile').forEach(t => t.onclick = () => {
      if (chosen.length >= item.w.length) return;
      chosen.push({ ch: t.dataset.ch, tile: t });
      t.classList.add('used'); AudioKit.click(); render();
      if (chosen.length === item.w.length) {
        const word = chosen.map(c => c.ch).join('');
        const ok = word === item.w;
        const fb = $('#fb');
        fb.textContent = ok ? '✓ ' + T('correct') + ' ' + item.w : '✗ ' + T('wrong');
        fb.className = 'feedback' + (ok ? '' : ' bad');
        if (ok) { score++; AudioKit.good(); addScore(15); }
        else AudioKit.bad();
        setTimeout(() => {
          idx++;
          if (idx < list.length) draw();
          else {
            AudioKit.great(); complete('s4', 20 + score * 5);
            openVeil(`${head(3)}<h2>✎ ${T('great')}</h2>
              <p class="q">${LANG === 'he' ? `בניתם ${score} מתוך ${list.length} מילים נכון.` : `ركّبتم ${score} من ${list.length} كلمات بشكل صحيح.`}</p>
              ${foot(100, '+' + (20 + score * 5) + ' ' + T('points'))}
              <div class="foot"><button class="btn" id="bClose">${T('continue')} ➜</button></div>`);
            $('#bClose').onclick = closeVeil;
          }
        }, ok ? 1000 : 1600);
      }
    });
    $$('#slots .slot').forEach(s => s.onclick = () => {
      const k = +s.dataset.k; if (chosen[k]) return;
      // remove last
      const last = chosen.pop();
      if (last) { last.tile.classList.remove('used'); }
      render();
    });
    render();
  };
  draw();
}

/* ---------------- station 5: opposites memory ---------------- */
function renderMemory() {
  const pairs = K.pairs.slice().sort(() => Math.random() - 0.5).slice(0, 4);
  let deck = [];
  pairs.forEach((p, i) => {
    deck.push({ id: i, txt: pick(p.a), kind: 'a' });
    deck.push({ id: i, txt: pick(p.b), kind: 'b' });
  });
  deck = deck.sort(() => Math.random() - 0.5);
  let open = [], found = new Set(), moves = 0, lock = false;
  const grid = () => deck.map((c, i) => `
    <button class="memcard" data-i="${i}" style="height:78px;border-radius:16px;border:1px solid rgba(255,255,255,.16);
      background:${c.done ? 'linear-gradient(180deg,rgba(103,240,192,.35),rgba(103,240,192,.12))' : 'linear-gradient(180deg,#7a4bd8,#4b2a95)'};
      color:#fff;font:700 1.15rem Rubik,sans-serif;cursor:pointer;transition:.25s">
      ${c.open || c.done ? c.txt : '✧'}</button>`).join('');
  const draw = () => {
    openVeil(`
      ${head(4)}
      <h2>${T('s5')}</h2>
      <p class="q">${LANG === 'he' ? 'כל זוג כרטיסים מרכיב זוג הפכים. הפכו שני כרטיסים בכל מהלך.' : 'كل بطاقتين تشكّلان زوج أضداد. اقلبوا بطاقتين في كل دور.'}</p>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.55rem;margin:1rem 0" id="mem">${grid()}</div>
      <div class="feedback" id="fb">${T('found')}: ${found.size}/4 · ${LANG === 'he' ? 'מהלכים' : 'حركات'}: ${moves}</div>
      ${foot((found.size / 4) * 100, '+20 ' + T('points') + ' ' + (LANG === 'he' ? 'לזוג' : 'لكل زوج'))}`);
    $$('#mem .memcard').forEach(b => b.onclick = () => {
      const i = +b.dataset.i, c = deck[i];
      if (lock || c.open || c.done) return;
      c.open = true; open.push(i); AudioKit.click(); draw();
      if (open.length === 2) {
        moves++;
        const [a, bb] = open.map(k => deck[k]);
        if (a.id === bb.id) {
          a.done = bb.done = true; found.add(a.id); open = [];
          AudioKit.good(); addScore(20);
          if (found.size === 4) {
            complete('s5', 25); AudioKit.great();
            setTimeout(() => {
              openVeil(`${head(4)}<h2>⇄ ${T('great')}</h2>
                <p class="q">${LANG === 'he' ? `מצאתם את כל ארבעת זוגות ההפכים ב־${moves} מהלכים.` : `وجدتم كل أزواج الأضداد الأربعة في ${moves} حركات.`}</p>
                ${foot(100, '+' + (25 + 80) + ' ' + T('points'))}
                <div class="foot"><button class="btn" id="mClose">${T('continue')} ➜</button></div>`);
              $('#mClose').onclick = closeVeil;
            }, 700);
            return;
          }
          draw();
        } else {
          lock = true;
          setTimeout(() => { a.open = bb.open = false; open = []; lock = false; AudioKit.bad(); draw(); }, 850);
        }
      }
    });
  };
  draw();
}

/* ---------------- station 6: letter range (arcade) ---------------- */
function renderRange() {
  const rounds = K.range.slice().sort(() => Math.random() - 0.5).slice(0, 5);
  let idx = 0, hits = 0, running = false, raf = 0, t0 = 0, flies = [];
  openVeil(`
    ${head(5)}
    <h2>${T('s6')}</h2>
    <p class="q">${T('tapLetter')} — ${LANG === 'he' ? 'כל סיבוב 8 שניות.' : 'كل جولة 8 ثوانٍ.'}</p>
    <div id="rangeStage" style="position:relative;height:240px;border-radius:20px;overflow:hidden;
      background:radial-gradient(circle at 50% 120%,rgba(160,107,255,.35),rgba(12,7,28,.9));border:1px solid rgba(255,255,255,.12)">
      <div id="wordline" style="position:absolute;inset-inline:0;top:14px;text-align:center;font:800 2rem Rubik,sans-serif;letter-spacing:.18em;color:#ffe6a8"></div>
      <div id="timer" style="position:absolute;inset-inline:0;bottom:10px;text-align:center;font:600 .85rem Rubik,sans-serif;color:#cfc2ec"></div>
    </div>
    <div class="feedback" id="fb" style="text-align:center"></div>
    ${foot(0, LANG === 'he' ? 'פגעו באות החסרה' : 'أصيبوا الحرف الناقص')}`);
  const stage = $('#rangeStage'), wordline = $('#wordline'), timer = $('#timer'), fb = $('#fb');
  const W = () => stage.clientWidth, H = () => stage.clientHeight;

  const startRound = () => {
    if (idx >= rounds.length) return finish();
    const r = rounds[idx];
    const shown = r.w.split('').map((ch, i) => i === r.miss ? '_' : ch).join('');
    wordline.textContent = shown;
    timer.textContent = (idx + 1) + ' / ' + rounds.length;
    flies.forEach(f => f.el.remove()); flies = [];
    const opts = r.opts.slice().sort(() => Math.random() - 0.5);
    opts.forEach((ch, k) => {
      const el = document.createElement('button');
      el.className = 'fly';
      el.textContent = ch;
      el.style.cssText = `position:absolute;width:64px;height:64px;border-radius:18px;border:0;cursor:pointer;
        font:800 1.7rem Rubik,sans-serif;color:#2b1a05;background:linear-gradient(160deg,#ffe6a8,#f0bd5c 60%,#e0a23a);
        box-shadow:0 10px 24px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.7)`;
      stage.appendChild(el);
      const obj = { el, x: rand(10, Math.max(20, W() - 80)), y: rand(70, H() - 90), vx: rand(-1.4, 1.4), vy: rand(-0.9, 0.9), ch };
      if (Math.abs(obj.vx) < 0.4) obj.vx = 0.8;
      flies.push(obj);
      el.onclick = () => {
        if (!running) return;
        if (ch === r.w[r.miss]) {
          running = false; hits++; AudioKit.good(); addScore(12);
          fb.textContent = '✓ ' + T('correct'); fb.className = 'feedback'; fb.style.color = '#c8ffe9';
          burstScreen(el.getBoundingClientRect());
          idx++; setTimeout(() => { fb.textContent = ''; startRound(); }, 550);
        } else {
          AudioKit.bad(); el.style.opacity = '0.25'; el.disabled = true;
          fb.textContent = '✗ ' + T('wrong'); fb.className = 'feedback bad'; fb.style.color = '#ffb3c4';
        }
      };
    });
    t0 = performance.now(); running = true;
  };
  const tick = () => {
    if (!document.body.contains(stage)) { cancelAnimationFrame(raf); return; }
    if (!running) { raf = requestAnimationFrame(tick); return; }
    const dt = 1 / 60;
    flies.forEach(f => {
      f.x += f.vx * 60 * dt * 0.9; f.y += f.vy * 60 * dt * 0.6;
      if (f.x < 6 || f.x > W() - 74) f.vx *= -1;
      if (f.y < 56 || f.y > H() - 78) f.vy *= -1;
      f.x = clamp(f.x, 6, W() - 74); f.y = clamp(f.y, 56, H() - 78);
      f.el.style.left = f.x + 'px'; f.el.style.top = f.y + 'px';
    });
    const left = 8 - (performance.now() - t0) / 1000;
    timer.textContent = (idx + 1) + ' / ' + rounds.length + ' · ' + Math.max(0, left).toFixed(1) + 's';
    if (left <= 0) {
      running = false; AudioKit.bad();
      fb.textContent = '⏱ ' + (LANG === 'he' ? 'נגמר הזמן' : 'انتهى الوقت'); fb.className = 'feedback bad';
      idx++; setTimeout(() => { fb.textContent = ''; startRound(); }, 700);
    }
    raf = requestAnimationFrame(tick);
  };
  const finish = () => {
    cancelAnimationFrame(raf);
    complete('s6', 20 + hits * 6);
    AudioKit.great();
    openVeil(`${head(5)}<h2>◎ ${T('great')}</h2>
      <p class="q">${LANG === 'he' ? `פגעתם ב־${hits} מתוך ${rounds.length} אותיות.` : `أصبتم ${hits} من ${rounds.length} حروف.`}</p>
      ${foot(100, '+' + (20 + hits * 6) + ' ' + T('points'))}
      <div class="foot"><button class="btn" id="rClose">${T('continue')} ➜</button></div>`);
    $('#rClose').onclick = closeVeil;
  };
  startRound(); tick();
}

/* ---------------- effects ---------------- */
const burstList = [];
function burst(pos, color = 0xffd88a, n = 50) {
  const g = new THREE.BufferGeometry();
  const p = new Float32Array(n * 3), v = [];
  for (let i = 0; i < n; i++) {
    p[i * 3] = pos.x; p[i * 3 + 1] = pos.y; p[i * 3 + 2] = pos.z;
    const a = Math.random() * TAU, b = Math.acos(rand(-0.35, 1));
    const sp = rand(1.2, 4.2);
    v.push(new THREE.Vector3(Math.sin(b) * Math.cos(a) * sp, Math.cos(b) * sp * 0.9 + 1.2, Math.sin(b) * Math.sin(a) * sp));
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const mat = new THREE.PointsMaterial({ color, size: 0.14, map: glowTex, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
  const pts = new THREE.Points(g, mat); scene.add(pts);
  burstList.push({ pts, v, life: 0, ttl: 1.8 });
}

const fw = $('#fireworks'), fwc = fw.getContext('2d');
let fwParts = [];
function sizeFw() { fw.width = innerWidth * DPR; fw.height = innerHeight * DPR; fw.style.width = innerWidth + 'px'; fw.style.height = innerHeight + 'px'; fwc.setTransform(DPR, 0, 0, DPR, 0, 0); }
sizeFw();
function confetti(n = 140, x = innerWidth / 2, y = innerHeight * 0.3) {
  const colors = ['#f6c667', '#ffe6a8', '#a06bff', '#67f0c0', '#ff7ab8', '#ffffff'];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU, sp = rand(2, 9);
    fwParts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, life: 1, c: colors[i % colors.length], s: rand(2, 5), rot: Math.random() * TAU, vr: rand(-0.2, 0.2) });
  }
}
function burstScreen(rect) {
  confetti(50, rect.left + rect.width / 2, rect.top + rect.height / 2);
}
function tickFw(dt) {
  fwc.clearRect(0, 0, innerWidth, innerHeight);
  fwParts = fwParts.filter(p => p.life > 0);
  fwParts.forEach(p => {
    p.vy += 11 * dt; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.life -= dt * 0.7; p.rot += p.vr;
    fwc.save(); fwc.translate(p.x, p.y); fwc.rotate(p.rot);
    fwc.globalAlpha = Math.max(0, p.life); fwc.fillStyle = p.c;
    fwc.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 1.6); fwc.restore();
  });
}

/* ---------------- station 7: certificate ---------------- */
function renderStage() {
  if (state.letters.size < LETTERS.length) {
    openVeil(`${head(6)}
      <h2>★ ${T('s7')}</h2>
      <p class="q">${T('needLetters')} — ${state.letters.size}/5.</p>
      <div class="slots">${LETTERS.map(c => `<span class="lt ${state.letters.has(c) ? 'got' : ''}" style="width:44px;height:50px;font-size:1.2rem">${state.letters.has(c) ? c : '·'}</span>`).join('')}</div>
      <div class="foot"><button class="btn" id="stClose">${T('continue')}</button></div>`);
    $('#stClose').onclick = closeVeil; return;
  }
  if (!state.name) {
    openVeil(`${head(6)}
      <h2>★ ${T('s7')}</h2>
      <p class="q">${LANG === 'he' ? 'כל חמש האותיות בידיים שלכם. רשמו את השם והכיתה — והתעודה תיכתב על שמכם.' : 'الحروف الخمسة كلها بين أيديكم. اكتبوا الاسم والصف — وستُكتب الشهادة باسمكم.'}</p>
      <div style="display:grid;gap:.6rem;margin:1rem 0">
        <input id="cName" placeholder="${T('namePh')}" style="padding:.9rem 1rem;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#fff;font:inherit" />
        <input id="cClass" placeholder="${T('classPh')}" style="padding:.9rem 1rem;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#fff;font:inherit" />
      </div>
      <div class="foot"><button class="btn" id="cGo">${T('start')} ➜</button></div>`);
    $('#cGo').onclick = () => {
      const n = $('#cName').value.trim(), k = $('#cClass').value.trim();
      if (!n) { $('#cName').focus(); return; }
      state.name = n; state.klass = k; localStorage.setItem('ivrit_name', n); localStorage.setItem('ivrit_class', k);
      showCert();
    };
    return;
  }
  showCert();
}

function showCert() {
  complete('s7', 50);
  state.finished = true;
  const date = new Date().toLocaleDateString(T('dateLocale'), { day: 'numeric', month: 'long', year: 'numeric' });
  openVeil(`
    <div id="cert">
      <div class="certinner">
        <div class="tiny" style="letter-spacing:.2em;color:#f6c667">${T('certSchool')}</div>
        <h3>${T('certTitle')}</h3>
        <div class="certline">${T('certFor')}</div>
        <div class="certname">${state.name}</div>
        <div class="certline">${state.klass ? state.klass + ' · ' : ''}${T('certBody')}</div>
        <div class="certseal">אלוף<br>השפה<br>העברית</div>
        <div class="certline"><b style="color:#ffe6a8">${state.score}</b> ${T('points')} · ${date}</div>
        <div class="certline" style="margin-top:.6rem;font-size:.8rem;opacity:.85">${T('credit1').replace(/<[^>]+>/g, '')}</div>
      </div>
      <div class="foot" style="margin-top:1rem">
        <button class="btn ghost small" id="cClose">${T('close')}</button>
        <button class="btn small" id="cPrint">🖨 ${T('print')}</button>
      </div>
    </div>`, 'wide');
  $('#cClose').onclick = closeVeil;
  $('#cPrint').onclick = () => window.print();
  AudioKit.fanfare();
  for (let i = 0; i < 5; i++) setTimeout(() => confetti(110, rand(innerWidth * 0.2, innerWidth * 0.8), rand(innerHeight * 0.15, innerHeight * 0.45)), i * 420);
  burst(new THREE.Vector3(player.pos.x, 3, player.pos.z), 0xffd88a, 140);
}

/* ---------------- help / map / sound ---------------- */
function toggleHelp() {
  openVeil(`
    <div class="chip">❓ ${T('help')}</div>
    <h2>${T('helpTitle')}</h2>
    <p class="q">${T('helpBody')}</p>
    <div class="opts" style="grid-template-columns:1fr">
      <div class="opt" style="cursor:default"><b>WASD / חצים</b><small>${T('walk')} · Shift ${T('run')}</small></div>
      <div class="opt" style="cursor:default"><b>גרירה בעכבר / באצבע</b><small>${LANG === 'he' ? 'סיבוב המבט' : 'تدوير النظر'}</small></div>
      <div class="opt" style="cursor:default"><b>E</b><small>${LANG === 'he' ? 'פתיחת מתחם קרוב' : 'فتح المحطة القريبة'}</small></div>
    </div>
    <div class="foot"><button class="btn" id="hClose">${T('close')}</button></div>`);
  $('#hClose').onclick = closeVeil;
}

function openMap() {
  const rows = STATIONS.map((st, i) => {
    const d = Math.hypot(player.pos.x - st.pos.x, player.pos.z - st.pos.z);
    const done = state.done.has(st.id);
    return `<button class="opt" data-i="${i}" style="text-align:start">
      <b>${st.icon} ${st.name()}</b>
      <small>${done ? '✓ ' + T('done') : Math.round(d) + ' ' + (LANG === 'he' ? 'מטרים' : 'متر')}</small></button>`;
  }).join('');
  openVeil(`<div class="chip">🗺️ ${T('map')}</div><h2>${T('mapHelp')}</h2>
    <div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr));margin-top:1rem">${rows}</div>
    <div class="foot"><button class="btn ghost" id="mapClose">${T('close')}</button></div>`);
  $$('.opt[data-i]').forEach(b => b.onclick = () => {
    const i = +b.dataset.i, st = STATIONS[i];
    const dir = new THREE.Vector3(st.pos.x, 0, st.pos.z).sub(new THREE.Vector3(0, 0, 0)).normalize();
    player.pos.set(st.pos.x - dir.x * 3.2, 0, st.pos.z - dir.z * 3.2);
    player.yaw = Math.atan2(-(st.pos.x - player.pos.x), -(st.pos.z - player.pos.z));
    closeVeil(); AudioKit.whoosh();
    setTimeout(() => openStation(i), 600);
  });
  $('#mapClose').onclick = closeVeil;
}

function toggleSound() {
  state.sound = !state.sound;
  AudioKit.setSound(state.sound);
  $('#tbSound').textContent = state.sound ? '🔊' : '🔇';
  $('#tbSound').classList.toggle('on', state.sound);
  toast(state.sound ? (LANG === 'he' ? 'הצליל פועל' : 'الصوت مفعّل') : (LANG === 'he' ? 'הצליל כבוי' : 'الصوت مغلق'));
}

/* ---------------- language ---------------- */
function updateMarkerLabels() {
  markers.forEach(m => {
    const old = m.label; m.group.remove(old);
    if (old.material.map) old.material.map.dispose(); old.material.dispose();
    const s = labelSprite(m.station.name(), { size: 512, font: '700 76px Rubik, sans-serif' });
    s.position.set(0, 3.5, 0); s.scale.set(4.4, 2.2, 1);
    m.group.add(s); m.label = s;
  });
}
function setLang(l) {
  LANG = l; localStorage.setItem('ivrit_lang', l);
  document.documentElement.lang = l; document.documentElement.dir = 'rtl';
  document.body.classList.toggle('ar', l === 'ar');
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (I18N[l][k]) el.innerHTML = I18N[l][k]; });
  $$('#langSwitch button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
  $('#tbLang').textContent = T('langBtn'); $('#tbLang').title = T('langTitle');
  if (markers.length) updateMarkerLabels();
  buildHud();
  if (state.started) toast(l === 'he' ? 'עברית' : 'العربية', 1200);
}

/* ---------------- VR ---------------- */
async function vrFlow() {
  let supported = false;
  try { supported = !!(navigator.xr && await navigator.xr.isSessionSupported('immersive-vr')); } catch (e) { supported = false; }
  if (!supported) {
    openVeil(`
      <div class="chip">🥽 ${T('vr')}</div>
      <h2>${LANG === 'he' ? 'כניסה לעולם במשקפי מציאות מדומה' : 'الدخول إلى العالم بنظارات الواقع الافتراضي'}</h2>
      <p class="q">${LANG === 'he'
        ? 'פִּתחוּ את הכתובת הזאת בדפדפן שבתוך המשקפיים (Meta Quest, Pico או Apple Vision Pro), ואז יופיע כאן כפתור „כניסה במצב VR” שמעביר את העולם לתצוגה תלת־ממדית מלאה. אפשר להמשיך גם במסך — החוויה זהה בתוכן.'
        : 'افتحوا هذا العنوان في المتصفح داخل النظارات (Meta Quest أو Pico أو Apple Vision Pro)، وسيظهر زر «الدخول في وضع VR» الذي ينقل العالم إلى عرض ثلاثي الأبعاد كامل. يمكن المتابعة على الشاشة أيضًا.'}</p>
      <div class="opts" style="grid-template-columns:1fr">
        <div class="opt" style="cursor:default"><b>Meta Quest / Pico</b><small>${LANG === 'he' ? 'דפדפן המשקפיים · כפתור Enter VR בתחתית' : 'متصفح النظارات · زر Enter VR'}</small></div>
        <div class="opt" style="cursor:default"><b>Apple Vision Pro</b><small>Safari · ${LANG === 'he' ? 'מצב מרחבי' : 'الوضع المكاني'}</small></div>
      </div>
      <div class="foot"><button class="btn ghost" id="vrClose">${T('close')}</button><button class="btn" id="vrGo">${LANG === 'he' ? 'המשך במסך' : 'المتابعة على الشاشة'}</button></div>`);
    $('#vrClose').onclick = closeVeil;
    $('#vrGo').onclick = () => { closeVeil(); startGame(); };
    return;
  }
  openVeil(`<div class="chip">🥽 ${T('vr')}</div><h2>${LANG === 'he' ? 'מוכנים להיכנס?' : 'جاهزون للدخول؟'}</h2>
    <p class="q">${LANG === 'he' ? 'העולם ייפתח בתצוגה תלת־ממדית במשקפיים. לתזוזה: ג׳ויסטיק שמאל; להסתכלות: הראש; לבחירה: ההדק.' : 'سيُفتح العالم بعرض ثلاثي الأبعاد في النظارات.'}</p>
    <div class="foot"><button class="btn ghost" id="vrCancel">${T('close')}</button><button class="btn" id="vrStart">${LANG === 'he' ? 'כניסה במצב VR' : 'الدخول في وضع VR'}</button></div>`);
  $('#vrCancel').onclick = closeVeil;
  $('#vrStart').onclick = async () => {
    try {
      const session = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'] });
      closeVeil(); $('#entry').classList.add('gone'); $('#hud').classList.add('on');
      started = true; state.started = true;
      await renderer.xr.setSession(session);
      session.addEventListener('end', () => { /* back to screen */ });
      toast(LANG === 'he' ? 'ברוכים הבאים לעיר האותיות' : 'مرحبًا في مدينة الحروف', 3000);
    } catch (e) {
      toast(LANG === 'he' ? 'לא הצלחנו לפתוח מצב VR — נמשיך במסך' : 'تعذّر فتح وضع VR', 3000);
    }
  };
}

/* ---------------- start / input wiring ---------------- */
function startGame() {
  if (started) return;
  started = true; state.started = true;
  AudioKit.unlock(); AudioKit.whoosh();
  $('#entry').classList.add('gone');
  $('#hud').classList.add('on');
  player.pos.set(0, 0, 26.2); player.yaw = 0; player.pitch = -0.02;
  setTimeout(() => toast(LANG === 'he' ? 'התקרבו אל אחת התחנות הזוהרות ולחצו E' : 'اقتربوا من محطة مضيئة واضغطوا E', 3800), 700);
}
$('#btnEnter').onclick = startGame;
$('#btnVR').onclick = vrFlow;
$('#btnHow').onclick = () => { AudioKit.click(); toggleHelp(); };
$$('#langSwitch button').forEach(b => b.onclick = () => { AudioKit.click(); setLang(b.dataset.lang); });
$('#tbMap').onclick = () => { AudioKit.click(); openMap(); };
$('#tbSound').onclick = toggleSound;
$('#tbHelp').onclick = () => { AudioKit.click(); toggleHelp(); };
$('#tbLang').onclick = () => { AudioKit.click(); setLang(LANG === 'he' ? 'ar' : 'he'); };

const promptEl = $('#prompt');
function updateNear() {
  let best = -1, bd = 4.7;
  STATIONS.forEach((st, i) => {
    const d = Math.hypot(player.pos.x - st.pos.x, player.pos.z - st.pos.z);
    if (d < bd) { bd = d; best = i; }
  });
  if (best !== nearStation) {
    nearStation = best;
    if (best >= 0) {
      const sp = promptEl.querySelector('span');
      sp.removeAttribute('data-i18n');
      sp.textContent = STATIONS[best].name() + ' · ' + T('pressE');
      promptEl.classList.add('on');
    } else promptEl.classList.remove('on');
    updateHud();
  }
}

/* ---------------- resize ---------------- */
function onResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setSize(innerWidth, innerHeight);
  sizeFw();
}
addEventListener('resize', onResize);
addEventListener('orientationchange', () => setTimeout(onResize, 300));

/* ---------------- main loop ---------------- */
const clock = new THREE.Clock();
let frame = 0;
function loop() {
  const dt = Math.min(0.05, clock.getDelta());
  const t = clock.elapsedTime;
  frame++;

  waterMat.uniforms.uTime.value = t;
  const orb = fountain.userData.orb, orbGlow = fountain.userData.orbGlow;
  orb.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05);
  orbGlow.material.opacity = 0.72 + Math.sin(t * 1.7) * 0.14;

  const jets = fountain.userData.jets;
  const jp = jets.geometry.attributes.position.array;
  for (let i = 0; i < jp.length; i += 3) {
    jp[i + 1] -= dt * (1.1 + (i % 7) * 0.12);
    const dx = jp[i], dz = jp[i + 2];
    jp[i] += dx * dt * 0.35; jp[i + 2] += dz * dt * 0.35;
    if (jp[i + 1] < 0.65) {
      const a = Math.random() * TAU, r = Math.random() * 0.35;
      jp[i] = Math.cos(a) * r; jp[i + 1] = 3.35; jp[i + 2] = Math.sin(a) * r;
    }
  }
  jets.geometry.attributes.position.needsUpdate = true;

  markers.forEach((m, i) => {
    m.ring.rotation.z += dt * (0.55 + i * 0.03);
    m.ring.rotation.x = Math.sin(t * 0.8 + i) * 0.22;
    m.ring.position.y = 2.05 + Math.sin(t * 1.5 + i * 1.3) * 0.1;
    m.inner.rotation.z -= dt * 0.9;
    m.inner.position.y = m.ring.position.y;
    const done = state.done.has(m.station.id);
    m.glow.material.opacity = (done ? 0.32 : 0.55) + Math.sin(t * 2 + i) * 0.1;
    m.disc.scale.setScalar(1 + Math.sin(t * 1.6 + i) * 0.04);
    m.icon.position.y = 2.05 + Math.sin(t * 1.6 + i * 0.9) * 0.06;
    m.label.material.opacity = 0.9;
    m.group.visible = true;
  });

  letterSprites.forEach((L, i) => {
    if (L.taken) return;
    L.group.position.y = L.base + Math.sin(t * 1.7 + L.phase) * 0.22;
    L.group.rotation.y += dt * 0.7;
    L.ring.rotation.z += dt * 1.4;
    L.glow.material.opacity = 0.72 + Math.sin(t * 2.4 + L.phase) * 0.16;
  });

  stars.rotation.y += dt * 0.004;
  if (window.__dust) {
    window.__dust.mesh.rotation.y += dt * 0.012;
    const arr = window.__dust.geo.attributes.position.array;
    for (let i = 1; i < arr.length; i += 3) {
      arr[i] += Math.sin(t * 0.6 + i) * dt * 0.12 + dt * 0.06;
      if (arr[i] > 13) arr[i] = 0.25;
    }
    window.__dust.geo.attributes.position.needsUpdate = true;
  }

  for (let i = burstList.length - 1; i >= 0; i--) {
    const b = burstList[i];
    b.life += dt;
    const p = b.pts.geometry.attributes.position.array;
    for (let k = 0; k < b.v.length; k++) {
      b.v[k].y -= 4.2 * dt;
      p[k * 3] += b.v[k].x * dt; p[k * 3 + 1] += b.v[k].y * dt; p[k * 3 + 2] += b.v[k].z * dt;
    }
    b.pts.geometry.attributes.position.needsUpdate = true;
    b.pts.material.opacity = Math.max(0, 1 - b.life / b.ttl);
    if (b.life > b.ttl) { scene.remove(b.pts); b.pts.geometry.dispose(); b.pts.material.dispose(); burstList.splice(i, 1); }
  }

  if (started && !renderer.xr.isPresenting) updatePlayer(dt);
  if (started) {
    updateNear();
    letterSprites.forEach(L => {
      if (L.taken) return;
      if (Math.hypot(player.pos.x - L.group.position.x, player.pos.z - L.group.position.z) < 1.9) {
        collectLetter(L);
      }
    });
  }
  tickFw(dt);
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(loop);

/* ---------------- boot ---------------- */
setLang(LANG);
if (state.name) { /* keep remembered name */ }
const loadBar = $('#loadBar'), loadTxt = $('#loadTxt');
let lp = 8;
const loadTimer = setInterval(() => {
  lp = Math.min(100, lp + rand(9, 24));
  loadBar.style.width = lp + '%';
  if (lp > 45) loadTxt.textContent = T('loading3');
  if (lp >= 100) {
    clearInterval(loadTimer);
    setTimeout(() => { $('#loading').classList.add('gone'); }, 380);
  }
}, 220);

// first-frame warmup
updateNear();

/* ============================================================
   אופטימיזציה ופרטי סביבה לכל מתחם
   ============================================================ */
function windowTexture(w, h) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 200;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 200);
  const grd = g.createRadialGradient(64, 150, 6, 64, 120, 110);
  grd.addColorStop(0, '#fff6d8'); grd.addColorStop(0.45, '#ffc46b'); grd.addColorStop(1, 'rgba(120,60,20,0)');
  g.fillStyle = grd;
  g.beginPath(); g.moveTo(14, 196); g.lineTo(14, 74); g.quadraticCurveTo(64, 4, 114, 74); g.lineTo(114, 196); g.closePath(); g.fill();
  g.strokeStyle = '#f6c667'; g.lineWidth = 7; g.stroke();
  g.strokeStyle = 'rgba(60,30,10,.55)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(64, 76); g.lineTo(64, 196); g.moveTo(14, 128); g.lineTo(114, 128); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function makeWindow(w = 0.9, h = 1.5) {
  const cache = (makeWindow._c = makeWindow._c || {});
  const k = w + ':' + h;
  if (!cache[k]) {
    const tex = windowTexture(w, h);
    cache[k] = new THREE.MeshStandardMaterial({
      map: tex, emissive: 0xffb45c, emissiveMap: tex, emissiveIntensity: 1.7,
      transparent: true, roughness: 0.55, metalness: 0.1, side: THREE.DoubleSide, depthWrite: true
    });
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.35, h * 1.35), cache[k]);
  m.renderOrder = 1;
  return m;
}
function makeLantern(x, y, z, color = 0xffb45c, light = false) {
  const S = (makeLantern._s = makeLantern._s || {});
  if (!S.glow) {
    S.glowGeo = new THREE.SphereGeometry(0.22, 10, 8);
    S.capGeo = new THREE.ConeGeometry(0.2, 0.16, 8);
    S.capMat = M.gold;
    S.glowMats = {};
    S.bodies = {};
    S.sprites = {};
  }
  if (!S.bodies[color]) {
    S.bodies[color] = new THREE.MeshStandardMaterial({ color: 0xfff0c9, emissive: color, emissiveIntensity: 3.0, roughness: 0.3 });
    S.sprites[color] = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0.66, blending: THREE.AdditiveBlending, depthWrite: false });
  }
  const g = new THREE.Group(); g.position.set(x, y, z);
  const body = new THREE.Mesh(S.glowGeo, S.bodies[color]);
  const cap = new THREE.Mesh(S.capGeo, S.capMat); cap.position.y = 0.26;
  const glow = new THREE.Sprite(S.sprites[color]); glow.scale.set(1.6, 1.6, 1);
  g.add(body, cap, glow);
  if (light) { const pl = new THREE.PointLight(color, 18, 15, 2); pl.position.y = 0.05; g.add(pl); }
  return g;
}

/* ---------------- station scenery ---------------- */
(function buildScenery() {
  // 1. במת הכוכבים
  {
    const g = new THREE.Group(); g.position.set(0, 0, -19);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(9, 0.55, 6), M.stone); shadowize(deck);
    deck.position.y = 0.28; g.add(deck);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.12, 6.2), M.gold); trim.position.y = 0.58; g.add(trim);
    for (let i = 0; i < 3; i++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(5 - i * 0.8, 0.18, 0.7), M.stoneDark);
      step.position.set(0, 0.09 + (2 - i) * 0.16, 3.2 + i * 0.7); shadowize(step); g.add(step);
    }
    // curtain
    const curtainTex = canvasTex(256, 512, (gg, w, h) => {
      const grd = gg.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, '#5a1030'); grd.addColorStop(0.5, '#8d1b46'); grd.addColorStop(1, '#3d0a20');
      gg.fillStyle = grd; gg.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { gg.fillStyle = 'rgba(0,0,0,.16)'; gg.fillRect(i * 10, 0, 4, h); }
    });
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 4.6),
      new THREE.MeshStandardMaterial({ map: curtainTex, roughness: 0.9, side: THREE.DoubleSide }));
    curtain.position.set(0, 2.9, -2.7); g.add(curtain);
    for (const sx of [-4.1, 4.1]) {
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 4.6, 12), M.gold);
      pil.position.set(sx, 2.9, -2.5); g.add(pil);
    }
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffe6a8, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
      s.position.set(rand(-4, 4), rand(1.2, 4.4), -2.3 + rand(-0.2, 0.2));
      s.scale.setScalar(rand(0.3, 0.7)); g.add(s);
    }
    city.add(g);
    addCollider(0, -21.5, 1.2);
  }

  // 2. בית הדפוס — מכבש דפוס
  {
    const g = new THREE.Group(); g.position.set(-15, 0, -8);
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.9, 2.2), M.wood); shadowize(base);
    base.position.y = 0.45; g.add(base);
    for (const sx of [-1.5, 1.5]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.2, 0.22), M.wood); shadowize(post);
      post.position.set(sx, 2.0, 0); g.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.3, 0.3), M.wood); beam.position.y = 3.5; g.add(beam);
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.6, 12), M.gold); screw.position.y = 2.6; g.add(screw);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 8, 24), M.gold);
    handle.position.set(0.55, 3.32, 0); handle.rotation.y = Math.PI / 2; g.add(handle);
    const platen = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 1.4), M.stoneDark); platen.position.y = 1.35; g.add(platen);
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0),
      new THREE.MeshStandardMaterial({ map: canvasTex(256, 160, (gg, w, h) => {
        gg.fillStyle = '#f6efe0'; gg.fillRect(0, 0, w, h);
        gg.fillStyle = '#2a2233'; gg.font = '700 46px Rubik, sans-serif'; gg.textAlign = 'center';
        gg.fillText('הָעִתּוֹן', w / 2, 62);
        gg.font = '400 18px Rubik, sans-serif'; gg.fillStyle = '#6b6357';
        for (let i = 0; i < 6; i++) gg.fillRect(24, 82 + i * 12, w - 48 - i * 6, 5);
      }), roughness: 0.95, side: THREE.DoubleSide }));
    sheet.rotation.x = -Math.PI / 2; sheet.position.set(0, 1.48, 0); g.add(sheet);
    city.add(g); addCollider(-15, -8, 2.0);
  }

  // 3. גן הניבים — ערוגות ופרחים
  {
    const g = new THREE.Group(); g.position.set(-16, 0, 7);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * TAU, r = 2.4;
      const bed = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 0.35, 12), M.stoneDark);
      bed.position.set(Math.cos(a) * r, 0.17, Math.sin(a) * r); shadowize(bed); g.add(bed);
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 10), new THREE.MeshStandardMaterial({ color: 0x2f7d4f, roughness: 0.85 }));
      bush.position.set(Math.cos(a) * r, 0.78, Math.sin(a) * r); bush.scale.y = 0.8; shadowize(bush); g.add(bush);
      for (let k = 0; k < 5; k++) {
        const col = [0xff7ab8, 0xffd27a, 0xa06bff, 0xffffff][k % 4];
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, roughness: 0.6 }));
        fl.position.set(Math.cos(a) * r + rand(-0.4, 0.4), 0.95 + rand(0, 0.3), Math.sin(a) * r + rand(-0.4, 0.4));
        g.add(fl);
      }
    }
    city.add(g);
  }

  // 4. סדנת האותיות — שולחן עבודה וקוביות
  {
    const g = new THREE.Group(); g.position.set(16, 0, 7);
    const table = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.24, 2.0), M.wood); shadowize(table);
    table.position.y = 1.0; g.add(table);
    for (const sx of [-1.4, 1.4]) for (const sz of [-0.8, 0.8]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.0, 0.14), M.wood);
      leg.position.set(sx, 0.5, sz); g.add(leg);
    }
    const word = 'אָשָׁלִים';
    [...word].slice(0, 5).forEach((ch, i) => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const x = c.getContext('2d');
      x.fillStyle = i % 2 ? '#f6efe0' : '#ffe6a8'; x.fillRect(0, 0, 128, 128);
      x.strokeStyle = '#b8860b'; x.lineWidth = 6; x.strokeRect(3, 3, 122, 122);
      x.fillStyle = '#2b1a05'; x.font = '700 82px Rubik, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(ch, 64, 70);
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }));
      cube.position.set(-0.7 + i * 0.35, 1.33, rand(-0.3, 0.3)); cube.rotation.y = rand(-0.3, 0.3);
      shadowize(cube); g.add(cube);
    });
    city.add(g); addCollider(16, 7, 1.8);
  }

  // 5. גשר ההפכים
  {
    const g = new THREE.Group(); g.position.set(16, 0, -8); g.rotation.y = Math.PI / 2;
    const pierL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 3), M.stoneDark); shadowize(pierL);
    pierL.position.set(-2.2, 0.6, 0); g.add(pierL);
    const pierR = pierL.clone(); pierR.position.x = 2.2; g.add(pierR);
    const segs = 11;
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const x = lerp(-2.2, 2.2, (t0 + t1) / 2);
      const y = 1.2 + Math.sin(Math.PI * ((t0 + t1) / 2)) * 0.75;
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 2.8), M.wood);
      seg.position.set(x, y, 0); seg.rotation.z = Math.cos(Math.PI * ((t0 + t1) / 2)) * -0.28;
      shadowize(seg); g.add(seg);
    }
    for (const sz of [-1.35, 1.35]) {
      for (let i = 0; i <= 10; i++) {
        const t = i / 10, x = lerp(-2.2, 2.2, t), y = 1.2 + Math.sin(Math.PI * t) * 0.75;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.7, 6), M.gold);
        post.position.set(x, y + 0.42, sz); g.add(post);
      }
      const rail = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.06, 0.06), M.gold);
      rail.position.set(0, 1.95, sz); g.add(rail);
    }
    city.add(g);
  }

  // 6. מטווח האותיות — מטרות
  {
    const g = new THREE.Group(); g.position.set(-7, 0, -18);
    for (let i = 0; i < 3; i++) {
      const stand = new THREE.Group(); stand.position.set(-2.2 + i * 2.2, 0, 0);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 8), M.wood);
      post.position.y = 1.1; shadowize(post); stand.add(post);
      const target = new THREE.Mesh(new THREE.CircleGeometry(0.62, 24),
        new THREE.MeshStandardMaterial({ color: 0xf6efe0, emissive: 0x4a3a22, emissiveIntensity: 0.35, side: THREE.DoubleSide }));
      target.position.y = 2.1; stand.add(target);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 8, 28), M.gold);
      ring.position.y = 2.1; stand.add(ring);
      const bull = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20),
        new THREE.MeshStandardMaterial({ color: 0xb4472f, emissive: 0x5c1c10, emissiveIntensity: 0.7, side: THREE.DoubleSide }));
      bull.position.set(0, 2.1, 0.01); stand.add(bull);
      g.add(stand);
    }
    city.add(g);
  }

  // 7. ספסלים וכיכר
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.4, r = 7.4;
    const g = new THREE.Group();
    g.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    g.rotation.y = -a + Math.PI / 2;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.6), M.wood); shadowize(seat);
    seat.position.y = 0.48; g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.5, 0.1), M.wood);
    back.position.set(0, 0.78, -0.24); g.add(back);
    for (const sx of [-0.8, 0.8]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.5), M.stoneDark);
      leg.position.set(sx, 0.24, 0); g.add(leg);
    }
    city.add(g); addCollider(g.position.x, g.position.z, 0.9);
  }
})();
