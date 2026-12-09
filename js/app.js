(() => {
'use strict';
const COUPANG = 'https://link.coupang.com/a/hsdzLh1vB6';
const $root = document.getElementById('root');

/* ---------- i18n ---------- */
const STR = {
ko: {
 appName:'파킹 생각난다', tagline:'아, 여기였지!', tabHome:'홈', tabLots:'내 주차장', tabSettings:'설정',
 last:'마지막 주차 위치', emptyTitle:'아직 저장한 곳이 없어요', emptyFound:'찾았어요! 👍', emptySub:'차를 세웠다면 지금 3초만 투자해요.',
 saveNew:'새로 저장', found:'찾았어', history:'최근 기록', noHistory:'기록이 없어요', foundTag:'찾음',
 openMap:'지도에서 보기', photoAlt:'기둥 사진',
 save:'저장', back:'← 뒤로', saveTitle:'주차 위치 저장', takePhoto:'📷 기둥 사진으로 저장', retake:'📷 다시 찍기',
 ocrLoading:'글자 읽는 중… (처음엔 파일을 내려받아 조금 걸려요)', ocrDone:'읽었어요. 틀린 칸은 눌러서 고치세요.', ocrNone:'글자를 못 읽었어요. 아래에서 직접 골라 주세요.', ocrFail:'사진 인식을 쓸 수 없어요. 직접 골라 주세요.',
 lot:'주차장', noLot:'없음', level:'층', zone:'구역', number:'번호', typeOwn:'직접 입력', ok:'확인', next:'다음',
 place:'장소', placeHint:'예: 코엑스, 이마트 OO점', gps:'📍 현재 위치로 이름 제안', gpsBusy:'위치 찾는 중…', gpsOffline:'신호가 없어서 좌표만 저장했어요. 이름은 직접 적어 주세요.', gpsDenied:'위치 권한이 없어요. 이름을 직접 적어 주세요.', gpsSaved:'좌표 저장됨',
 memo:'메모 (선택)', memoHint:'예: 엘리베이터 바로 앞 기둥', saved:'저장했어요. 생각난다!', needOne:'층·구역·번호 중 하나는 적어 주세요',
 numRange:'범위', photoSaved:'사진 저장됨',
 lotsTitle:'내 주차장', lotsSub:'자주 가는 곳의 층·구역 이름을 정해 두면 저장할 때 버튼이 그대로 바뀌어요.', addLot:'+ 주차장 추가', noLots:'아직 없어요. 자주 가는 곳을 추가해 보세요.', use:'여기 주차', edit:'수정',
 lotName:'이름', lotNameHint:'예: 코엑스, 우리 아파트', lotLevels:'층 이름 (쉼표로 구분)', lotZones:'구역 이름 (쉼표로 구분)', lotNum:'번호 범위 (선택)', from:'부터', to:'까지',
 presets:'빠른 채우기', delete:'삭제', confirmDelLot:'이 주차장을 삭제할까요?', confirmDelRec:'이 기록을 지울까요?', lotSaved:'주차장을 저장했어요', nameNeeded:'이름을 적어 주세요',
 pLvKo:'B1~B7·1F·옥상', pLvP:'P1~P7', pLvLevel:'Level 1~7', pLvNeg:'-1~-5', pZoneAZ:'A~Z', pZoneAF:'A~F', pZoneColor:'색깔', pZoneAnimal:'동물', pZoneNum:'1~9',
 colors:'빨강,주황,노랑,초록,파랑,보라,분홍,회색', animals:'토끼,사자,기린,펭귄,코끼리,곰,호랑이,돌고래',
 wName:'이름이 뭐예요?', wNameHint:'예: 코엑스, 우리 아파트', wLevel:'층은 어떻게 표시돼요?', wZone:'구역은 어떻게 표시돼요?',
 wTapLevels:'이 주차장에 있는 층을 눌러 고르세요', wTapZones:'이 주차장에 있는 구역을 눌러 고르세요',
 wLvB:'B1, B2… (지하)', wLvP:'P1, P2…', wLvNeg:'-1, -2…', wLvF:'1F, 2F… (지상)', wUnknown:'잘 모르겠어요', wDefault:'(기본값)',
 wZnAz:'A, B, C…', wZnColor:'색깔', wZnAnimal:'동물', wZnNum:'숫자', wZnNone:'구역 없음',
 wAddCustom:'+ 직접 추가', wCustomHint:'예: 옥상, 하늘', wNext:'다음', wSkip:'건너뛰기', wStep:'단계', wSummary:'적용될 버튼', wNoZoneSum:'구역 버튼 없이 직접 입력',
 twKindQ:'어떤 주차장이에요?', twRegular:'일반', twTower:'기계식·주차타워', twSegRegular:'일반 주차장', twSegTower:'기계식·주차타워',
 twUnit:'호기', twTicket:'출고 번호', twPallet:'팔레트·층 (선택)', twOut:'출고', twPhoto:'📷 주차권·전광판 사진', twUnitsQ:'호기는 어떻게 표시돼요?', twTapUnits:'이 주차장에 있는 호기를 눌러 고르세요', twUnitsSum:'호기',
 lotEdit:'수정', lotDelete:'삭제', close2:'닫기',
 quickTitle:'자주 쓰는 구성으로 빠르게', quickSub:'하나를 누르면 바로 저장돼요', pickMyself:'직접 고르기', selLevels:'선택한 층:', selZones:'선택한 구역:',
 panelNext:'다음', panelDone:'다 골랐어요',
 settings:'설정', language:'언어', auto:'자동', data:'내 데이터', dataNote:'기록은 이 기기 안에만 있어요. 서버로 보내지 않아요.', export:'내보내기 (JSON)', import:'가져오기 (JSON)', importDone:'가져왔어요', importFail:'파일을 읽을 수 없어요',
 prefetch:'오프라인용 사진 인식 미리 받기', prefetchBusy:'내려받는 중…', prefetchDone:'준비 끝! 신호 없는 지하에서도 사진 인식이 돼요.', prefetchFail:'받지 못했어요. 신호가 좋을 때 다시 해 주세요.',
 wipe:'모든 기록 지우기', confirmWipe:'정말 모두 지울까요? 되돌릴 수 없어요.', wiped:'모두 지웠어요', privacy:'개인정보 안내', about:'소개',
 install:'홈 화면에 추가하면 앱처럼 열려요.', installIos:'홈 화면에 추가하면 앱처럼 열려요. 사파리 아래 공유(□↑) → 「홈 화면에 추가」', installBtn:'홈 화면에 추가',
 ad:'광고', adLine:'주차 위치 생각났다! 장바구니도 볼까요? 🛒', adCta:'구경하러 가기 →', adNote:'이 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',
 reactivate:'다시 현재 위치로', close:'닫기', ago:'전', now:'방금 전',
 defLevels:'B1,B2,B3,B4,B5,B6,B7,1F,2F,3F,옥상'
},
en: {
 appName:'Oh There', tagline:'Ah, right there!', tabHome:'Home', tabLots:'My Lots', tabSettings:'Settings',
 last:'Last parked', emptyTitle:'No spot saved yet', emptyFound:'Found it! 👍', emptySub:'Just parked? Take 3 seconds to save it.',
 saveNew:'Save new', found:'Found it', history:'Recent', noHistory:'No records yet', foundTag:'found',
 openMap:'Open in maps', photoAlt:'Pillar photo',
 save:'Save', back:'← Back', saveTitle:'Save parking spot', takePhoto:'📷 Save from pillar photo', retake:'📷 Retake',
 ocrLoading:'Reading text… (first time downloads files, takes a bit)', ocrDone:'Done. Tap any box to fix it.', ocrNone:'Couldn\'t read the sign. Pick below instead.', ocrFail:'Photo reading isn\'t available. Pick below instead.',
 lot:'Lot', noLot:'None', level:'Level', zone:'Zone', number:'Number', typeOwn:'Type your own', ok:'OK', next:'Next',
 place:'Place', placeHint:'e.g. City Mall, Home', gps:'📍 Suggest name from my location', gpsBusy:'Locating…', gpsOffline:'No signal — saved coordinates only. Type a name.', gpsDenied:'Location permission denied. Type a name.', gpsSaved:'Coordinates saved',
 memo:'Memo (optional)', memoHint:'e.g. pillar next to the elevator', saved:'Saved. Oh, there!', needOne:'Fill at least one of level / zone / number',
 numRange:'Range', photoSaved:'Photo saved',
 lotsTitle:'My Lots', lotsSub:'Define level and zone names for lots you use often. The Save buttons switch to them.', addLot:'+ Add lot', noLots:'None yet. Add a lot you use often.', use:'Park here', edit:'Edit',
 lotName:'Name', lotNameHint:'e.g. My building, City Mall', lotLevels:'Level labels (comma separated)', lotZones:'Zone labels (comma separated)', lotNum:'Number range (optional)', from:'From', to:'To',
 presets:'Quick fill', delete:'Delete', confirmDelLot:'Delete this lot?', confirmDelRec:'Delete this record?', lotSaved:'Lot saved', nameNeeded:'Enter a name',
 pLvKo:'B1–B7·1F·Roof', pLvP:'P1–P7', pLvLevel:'Level 1–7', pLvNeg:'-1 to -5', pZoneAZ:'A–Z', pZoneAF:'A–F', pZoneColor:'Colors', pZoneAnimal:'Animals', pZoneNum:'1–9',
 colors:'Red,Orange,Yellow,Green,Blue,Purple,Pink,Gray', animals:'Rabbit,Lion,Giraffe,Penguin,Elephant,Bear,Tiger,Dolphin',
 wName:"What's it called?", wNameHint:'e.g. City Mall, my apartment', wLevel:'How are the levels labeled?', wZone:'How are the zones labeled?',
 wTapLevels:'Tap the levels that exist in this lot', wTapZones:'Tap the zones that exist in this lot',
 wLvB:'B1, B2… (basement)', wLvP:'P1, P2…', wLvNeg:'-1, -2…', wLvF:'1F, 2F… (above ground)', wUnknown:'Not sure', wDefault:'(default)',
 wZnAz:'A, B, C…', wZnColor:'Colors', wZnAnimal:'Animals', wZnNum:'Numbers', wZnNone:'No zones',
 wAddCustom:'+ Add my own', wCustomHint:'e.g. Roof, Sky', wNext:'Next', wSkip:'Skip', wStep:'Step', wSummary:'Buttons you’ll get', wNoZoneSum:'No zone buttons — type it yourself',
 twKindQ:'What kind of parking is it?', twRegular:'Regular', twTower:'Mechanical / Tower', twSegRegular:'Regular lot', twSegTower:'Mechanical / Tower',
 twUnit:'Unit', twTicket:'Pickup / ticket no.', twPallet:'Pallet / floor (optional)', twOut:'Ticket', twPhoto:'📷 Ticket or tower display photo', twUnitsQ:'How are the units labeled?', twTapUnits:'Tap the units that exist here', twUnitsSum:'Units',
 lotEdit:'Edit', lotDelete:'Delete', close2:'Close',
 quickTitle:'Quick setup with common layouts', quickSub:'Tap one to save right away', pickMyself:'Choose myself', selLevels:'Selected levels:', selZones:'Selected zones:',
 panelNext:'Next', panelDone:'Done choosing',
 settings:'Settings', language:'Language', auto:'Auto', data:'My data', dataNote:'Records stay on this device. Nothing is sent to a server.', export:'Export (JSON)', import:'Import (JSON)', importDone:'Imported', importFail:'Could not read the file',
 prefetch:'Download photo reading for offline', prefetchBusy:'Downloading…', prefetchDone:'Ready! Photo reading works even underground.', prefetchFail:'Download failed. Try again with a good signal.',
 wipe:'Erase all records', confirmWipe:'Erase everything? This cannot be undone.', wiped:'Erased', privacy:'Privacy', about:'About',
 install:'Add to Home Screen to open it like an app.', installIos:'Add to Home Screen to open it like an app: in Safari tap Share (□↑) → "Add to Home Screen"', installBtn:'Add to Home Screen',
 ad:'Ad', adLine:'', adCta:'', adNote:'',
 reactivate:'Set as current', close:'Close', ago:'ago', now:'just now',
 defLevels:'P1,P2,P3,P4,P5,P6,P7,G,Roof'
}};
const detectLang = () => ((navigator.language || 'en').toLowerCase().startsWith('ko') ? 'ko' : 'en');
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let langPref = LS.get('oh.lang', 'auto');
const L = () => (langPref === 'auto' ? detectLang() : langPref);
const t = (k) => (STR[L()][k] ?? STR.ko[k] ?? k);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const splitList = (s) => String(s || '').split(/[,\n]/).map((x) => x.trim()).filter(Boolean);
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/* ---------- storage ---------- */
const DB = (() => {
  let p;
  const open = () => p || (p = new Promise((res, rej) => {
    const r = indexedDB.open('oh-there', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('records', { keyPath: 'id' });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
  const tx = async (mode, fn) => {
    const db = await open();
    return new Promise((res, rej) => {
      const tr = db.transaction('records', mode);
      const req = fn(tr.objectStore('records'));
      tr.oncomplete = () => res(req && req.result);
      tr.onerror = () => rej(tr.error);
      tr.onabort = () => rej(tr.error);
    });
  };
  return { all: () => tx('readonly', (s) => s.getAll()), put: (r) => tx('readwrite', (s) => s.put(r)), del: (id) => tx('readwrite', (s) => s.delete(id)), clear: () => tx('readwrite', (s) => s.clear()) };
})();
const S = { records: [], lots: LS.get('oh.lots', []) };
const saveLots = () => LS.set('oh.lots', S.lots);
const sortedRecs = () => S.records.slice().sort((a, b) => b.ts - a.ts);
const current = () => sortedRecs().find((r) => !r.found);

/* ---------- helpers ---------- */
const defaultLevels = () => splitList(t('defLevels'));
const isTower = (r) => !!(r && r.kind === 'tower');
const fmtSpot = (r) => {
  if (isTower(r)) {
    const tk = r.number ? `${t('twOut')} ${r.number}` : '';
    const pl = r.zone ? `(${r.zone})` : '';
    return [[r.level, tk].filter(Boolean).join(' · '), pl].filter(Boolean).join(' ') || '—';
  }
  const zn = [r.zone, r.number].filter((x) => x !== '' && x != null).join('-');
  return [r.level, zn].filter(Boolean).join(' · ') || '—';
};
function ago(ts) {
  const s = Math.max(0, (Date.now() - ts) / 1000);
  if (s < 60) return t('now');
  const rtf = new Intl.RelativeTimeFormat(L(), { numeric: 'auto' });
  if (s < 3600) return rtf.format(-Math.floor(s / 60), 'minute');
  if (s < 86400) return rtf.format(-Math.floor(s / 3600), 'hour');
  return rtf.format(-Math.floor(s / 86400), 'day');
}
function toast(msg) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg; el.setAttribute('role', 'status');
  document.body.appendChild(el); setTimeout(() => el.remove(), 2600);
}
function lightbox(src) {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<img alt="${esc(t('photoAlt'))}" src="${src}"><button class="btn ghost sm" style="max-width:240px;margin-top:14px">${esc(t('close'))}</button>`;
  m.addEventListener('click', () => m.remove()); document.body.appendChild(m);
}
async function compress(bitmap, max, q) {
  const k = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const c = document.createElement('canvas'); c.width = Math.round(bitmap.width * k); c.height = Math.round(bitmap.height * k);
  c.getContext('2d').drawImage(bitmap, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', q);
}
const loadBitmap = async (file) => {
  if (window.createImageBitmap) { try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch {} }
  return new Promise((res, rej) => { const img = new Image(); img.onload = () => res(img); img.onerror = rej; img.src = URL.createObjectURL(file); });
};

/* ---------- OCR (lazy, offline via service worker) ---------- */
const OCR_BASE = location.origin + '/vendor/tesseract/';
let ocr = { worker: null, lang: '' };
const loadScript = (src) => new Promise((res, rej) => {
  if (window.Tesseract) return res();
  const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s);
});
async function getWorker() {
  await loadScript(OCR_BASE + 'tesseract.min.js');
  const lang = L() === 'ko' ? 'eng+kor' : 'eng';
  if (ocr.worker && ocr.lang === lang) return ocr.worker;
  if (ocr.worker) { try { await ocr.worker.terminate(); } catch {} ocr.worker = null; }
  const w = await Tesseract.createWorker(lang.split('+'), 1, {
    workerPath: OCR_BASE + 'worker.min.js', corePath: OCR_BASE + 'core', langPath: OCR_BASE + 'lang', gzip: true, workerBlobURL: false
  });
  await w.setParameters({ tessedit_pageseg_mode: '11', preserve_interword_spaces: '1' });
  ocr = { worker: w, lang };
  return w;
}
function prepCanvas(bitmap, invert) {
  const k = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height)) || 1;
  const c = document.createElement('canvas'); c.width = Math.round(bitmap.width * k); c.height = Math.round(bitmap.height * k);
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(bitmap, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data; let lo = 255, hi = 0;
  for (let i = 0; i < p.length; i += 4) { const g = (p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11) | 0; p[i] = g; if (g < lo) lo = g; if (g > hi) hi = g; }
  const span = Math.max(1, hi - lo);
  for (let i = 0; i < p.length; i += 4) { let g = ((p[i] - lo) * 255) / span; if (invert) g = 255 - g; p[i] = p[i + 1] = p[i + 2] = g; }
  x.putImageData(d, 0, 0); return c;
}
async function runOcrTower(bitmap) {
  const w = await getWorker();
  const units = labels().units;
  const merged = { unit: '', ticket: '' };
  const cv = [prepCanvas(bitmap, false), prepCanvas(bitmap, true)];
  for (const [psm, inv] of [['6', false], ['11', false], ['6', true], ['11', true]]) {
    await w.setParameters({ tessedit_pageseg_mode: psm });
    const { data } = await w.recognize(cv[inv ? 1 : 0]);
    const r = OhParse.parseTicket(data.text, units);
    if (!merged.unit && r.unit) merged.unit = r.unit;
    if (!merged.ticket && r.ticket) merged.ticket = r.ticket;
    if (merged.unit && merged.ticket) break;
  }
  return merged;
}
async function runOcr(bitmap, opts) {
  const w = await getWorker();
  let best = null; const merged = { level: '', zone: '', number: '' };
  const passes = [['6', false], ['11', false], ['6', true], ['11', true]];
  const cv = [prepCanvas(bitmap, false), prepCanvas(bitmap, true)];
  for (const [psm, inv] of passes) {
    await w.setParameters({ tessedit_pageseg_mode: psm });
    const { data } = await w.recognize(cv[inv ? 1 : 0]);
    const r = OhParse.parseSpot(data.text, opts);
    for (const k of ['level', 'zone', 'number']) if (!merged[k] && r[k]) merged[k] = r[k];
    const score = (r.level ? 1 : 0) + (r.zone ? 1 : 0) + (r.number ? 1 : 0);
    if (!best || score > best.score) best = { r, score, text: data.text };
    if (merged.level && merged.zone && merged.number) break;
  }
  const ms = (merged.level ? 1 : 0) + (merged.zone ? 1 : 0) + (merged.number ? 1 : 0);
  return { r: merged, score: ms, text: best ? best.text : '' };
}
async function prefetchOcr() {
  const w = await getWorker(); // fetching goes through the service worker cache
  await w.recognize(prepCanvas(await createImageBitmap(new ImageData(8, 8)), false)).catch(() => {});
}

/* ---------- geolocation ---------- */
const geo = () => new Promise((res, rej) => {
  if (!navigator.geolocation) return rej({ code: 0 });
  navigator.geolocation.getCurrentPosition((p) => res(p.coords), (e) => rej(e), { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 });
});
async function reverse(lat, lon) {
  if (!navigator.onLine) throw new Error('offline');
  const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=${L()}&lat=${lat}&lon=${lon}`, { signal: AbortSignal.timeout(5000) });
  const j = await r.json(); const a = j.address || {};
  return j.name || a.amenity || a.shop || a.building || a.tourism || a.leisure || a.road || '';
}

/* ---------- routing ---------- */
let draft = null; let tick = null;
const route = () => (location.hash.replace(/^#\/?/, '') || '').split('/');
function go(h) { if (location.hash === h) render(); else location.hash = h; }
window.addEventListener('hashchange', render);

function lotById(id) { return S.lots.find((l) => l.id === id); }
const defaultUnits = () => ['1', '2', '3', '4', '5', '6'].map((n) => (L() === 'ko' ? n + '호기' : 'Unit ' + n));
function labels() {
  const lot = draft && lotById(draft.lotId);
  return { levels: lot && lot.levels.length ? lot.levels : defaultLevels(), zones: lot && lot.zones.length ? lot.zones : AZ, units: lot && lot.units && lot.units.length ? lot.units : defaultUnits(), lot };
}
const newDraft = (lotId) => ({ lotId: lotId || null, kind: lotById(lotId) && lotById(lotId).kind === 'tower' ? 'tower' : 'regular', level: '', zone: '', number: '', place: '', memo: '', photo: null, lat: null, lon: null, step: 'level', ocr: '', busy: false });

/* ---------- views ---------- */
function shell(active, inner) {
  return `<header class="top"><div class="in"><a class="brand" href="#/"><img class="logo" src="/icons/mascot.svg" alt="" width="34" height="34">${esc(t('appName'))}</a>
  <button class="chip" data-act="lang" aria-label="language">${L() === 'ko' ? 'EN' : '한'}</button></div>
  <nav class="tabs"><a href="#/" class="${active === 'home' ? 'on' : ''}">${esc(t('tabHome'))}</a><a href="#/lots" class="${active === 'lots' ? 'on' : ''}">${esc(t('tabLots'))}</a><a href="#/settings" class="${active === 'settings' ? 'on' : ''}">${esc(t('tabSettings'))}</a></nav></header>
  <main class="wrap">${inner}</main>`;
}
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; if (route()[0] === '') render(); });
const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;

function viewHome() {
  const cur = current(); const hist = sortedRecs().slice(0, 10);
  let hero;
  if (cur) {
    hero = `<section class="hero" aria-live="polite"><div class="lbl">${esc(t('last'))} · ${esc(t('tagline'))}</div>
      <div class="spot" id="spot">${esc(fmtSpot(cur))}</div>
      ${cur.place ? `<div class="place">${esc(cur.place)}</div>` : ''}
      <div class="ago" data-ts="${cur.ts}">${esc(ago(cur.ts))}</div>
      ${cur.memo ? `<div class="memo">“${esc(cur.memo)}”</div>` : ''}
      ${cur.photo ? `<img class="thumb" alt="${esc(t('photoAlt'))}" src="${cur.photo}" data-act="zoom" data-id="${cur.id}">` : ''}
      ${cur.lat != null ? `<p class="muted"><a href="https://www.google.com/maps?q=${cur.lat},${cur.lon}" target="_blank" rel="noopener">${esc(t('openMap'))}</a></p>` : ''}
    </section>`;
  } else {
    const justFound = sortedRecs().length > 0;
    hero = `<section class="hero"><div class="spot empty">${esc(justFound ? t('emptyFound') : t('emptyTitle'))}</div><p class="muted">${esc(t('emptySub'))}</p></section>`;
  }
  const anyRec = sortedRecs().length > 0;
  const hint = anyRec && !standalone() && !LS.get('oh.hintOff', false) ? `<div class="hint"><span>${esc(isIos ? t('installIos') : t('install'))}${deferredInstall ? `<br><button class="chip" data-act="install" style="margin-top:8px">${esc(t('installBtn'))}</button>` : ''}</span><button data-act="hintoff" aria-label="close">×</button></div>` : '';
  const ad = L() === 'ko' ? `<a class="ad" href="${COUPANG}" target="_blank" rel="sponsored noopener"><span class="badge">${esc(t('ad'))}</span><span class="adtxt">${esc(t('adLine'))}</span><span class="cta">→</span></a><p class="adnote">${esc(t('adNote'))}</p>` : '';
  return shell('home', `${hero}
  <div class="actions"><button class="btn" data-act="new">${esc(t('saveNew'))}</button>${cur ? `<button class="btn ghost" data-act="found">${esc(t('found'))}</button>` : ''}</div>
  ${anyRec ? `<h2>${esc(t('history'))}</h2>
  ${hist.length ? `<ul class="hist">${hist.map((r) => `<li data-act="rec" data-id="${r.id}" class="${r.found ? 'done' : ''}">${r.photo ? `<img alt="" src="${r.photo}">` : ''}<div><div class="s">${esc(fmtSpot(r))}${r.found ? `<span class="tag">${esc(t('foundTag'))}</span>` : ''}</div><div class="m">${esc([r.place, ago(r.ts)].filter(Boolean).join(' · '))}</div></div></li>`).join('')}</ul>` : `<p class="muted">${esc(t('noHistory'))}</p>`}` : ''}
  ${hint}${ad}
  ${L() === 'ko' ? `<footer class="foot"><a href="/ko/">소개</a><span>·</span><a href="/privacy/">개인정보</a><span>·</span><a href="https://tinalinkeom.vercel.app/" target="_blank" rel="noopener">나두Ai</a></footer>` : `<footer class="foot"><a href="/en/">About</a><span>·</span><a href="/privacy/">Privacy</a><span>·</span><a href="https://tinalinkeom.vercel.app/" target="_blank" rel="noopener">NadooAi</a></footer>`}`);
}

const keypad = () => `<div class="pad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '-'].map((k) => `<button class="opt" data-act="key" data-k="${k}">${k}</button>`).join('')}</div>`;
function panelHtml(d) {
  const { levels, zones, units, lot } = labels();
  if (d.kind === 'tower') {
    const free2 = (field, ph, ok) => `<input class="txt" id="free" data-bind="${field}" value="${esc(d[field])}" placeholder="${esc(ph)}" autocomplete="off" enterkeyhint="next"><button class="btn ghost sm" style="margin-top:10px" data-act="stepnext">${esc(ok || t('ok'))}</button>`;
    if (d.step === 'level') return `<div class="panel"><div class="grid g3">${units.map((x) => `<button class="opt ${d.level === x ? 'on' : ''}" data-act="pick" data-f="level" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>${free2('level', t('typeOwn'), t('panelNext'))}</div>`;
    if (d.step === 'number') return `<div class="panel"><input class="txt" id="free" data-bind="number" value="${esc(d.number)}" placeholder="${esc(t('typeOwn'))}" autocomplete="off" inputmode="numeric" enterkeyhint="next" style="font-size:1.6rem;font-weight:800">${keypad()}<button class="btn ghost sm" data-act="stepnext">${esc(t('panelNext'))}</button></div>`;
    if (d.step === 'zone') return `<div class="panel">${free2('zone', t('typeOwn'), t('panelDone'))}</div>`;
    return '';
  }
  const mk = (list, field, cls) => `<div class="grid ${cls || ''}">${list.map((x) => `<button class="opt ${d[field] === x ? 'on' : ''}" data-act="pick" data-f="${field}" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
  const free = (field, ph) => `<input class="txt" id="free" data-bind="${field}" value="${esc(d[field])}" placeholder="${esc(ph)}" autocomplete="off" enterkeyhint="next"><button class="btn ghost sm" style="margin-top:10px" data-act="stepnext">${esc(t('panelNext'))}</button>`;
  if (d.step === 'level') return `<div class="panel">${mk(levels, 'level', levels.some((x) => x.length > 4) ? 'g3' : '')}${free('level', t('typeOwn'))}</div>`;
  if (d.step === 'zone') return `<div class="panel">${mk(zones, 'zone', zones.every((z) => z.length <= 1) ? 'g6' : 'g3')}${free('zone', t('typeOwn'))}</div>`;
  if (d.step === 'number') {
    return `<div class="panel"><input class="txt" id="free" data-bind="number" value="${esc(d.number)}" placeholder="${esc(t('typeOwn'))}" autocomplete="off" enterkeyhint="done" style="font-size:1.6rem;font-weight:800">
    ${keypad()}
    <button class="btn ghost sm" data-act="stepnext">${esc(t('panelDone'))}</button></div>`;
  }
  return '';
}
function viewSave() {
  const d = draft || (draft = newDraft());
  const tile = (f, lbl) => `<button class="tile ${d.step === f ? 'on' : ''}" data-act="step" data-f="${f}"><small>${esc(lbl)}</small><b>${esc(d[f] || '·')}</b></button>`;
  const noZone = !!(labels().lot && labels().lot.zoneNone);
  const tw = d.kind === 'tower';
  return `<header class="top"><div class="in"><button class="back" data-act="cancel">${esc(t('back'))}</button><span class="brand" style="margin:0 auto 0 0">${esc(t('saveTitle'))}</span><button class="chip" data-act="lang">${L() === 'ko' ? 'EN' : '한'}</button></div></header>
  <main class="wrap">
  <div style="margin-top:14px"><label class="btn ghost" for="photo">${esc(d.photo ? t('retake') : (tw ? t('twPhoto') : t('takePhoto')))}</label>
  <input class="photoin" id="photo" type="file" accept="image/*" capture="environment">
  ${d.photo ? `<img class="thumb" alt="${esc(t('photoAlt'))}" src="${d.photo}" data-act="zoomdraft" style="max-height:120px">` : ''}
  <div class="ocr" id="ocrmsg" aria-live="polite">${esc(d.ocr)}</div></div>
  ${S.lots.length ? `<span class="fieldlbl">${esc(t('lot'))}</span><div><button class="pill ${!d.lotId ? 'on' : ''}" data-act="lot" data-id="">${esc(t('noLot'))}</button>${S.lots.map((l) => `<button class="pill ${d.lotId === l.id ? 'on' : ''}" data-act="lot" data-id="${l.id}">${esc(l.name)}</button>`).join('')}</div>` : ''}
  <div class="typeseg" role="group"><button class="${tw ? '' : 'on'}" data-act="kind" data-k="regular">${esc(t('twSegRegular'))}</button><button class="${tw ? 'on' : ''}" data-act="kind" data-k="tower">${esc(t('twSegTower'))}</button></div>
  ${tw ? `<div class="tiles">${tile('level', t('twUnit'))}${tile('number', t('twTicket'))}${tile('zone', t('twPallet'))}</div>` : `<div class="tiles${noZone ? ' two' : ''}">${tile('level', t('level'))}${noZone ? '' : tile('zone', t('zone'))}${tile('number', t('number'))}</div>`}
  <div id="panel">${panelHtml(d)}</div>
  <label class="fieldlbl" for="place">${esc(t('place'))}</label>
  <input class="txt" id="place" data-bind="place" value="${esc(d.place)}" placeholder="${esc(t('placeHint'))}" autocomplete="off">
  <button class="btn ghost sm" style="margin-top:8px" data-act="gps" id="gpsbtn">${esc(t('gps'))}</button>
  <div class="muted" id="gpsmsg">${d.lat != null ? esc(t('gpsSaved')) : ''}</div>
  <label class="fieldlbl" for="memo">${esc(t('memo'))}</label>
  <input class="txt" id="memo" data-bind="memo" value="${esc(d.memo)}" placeholder="${esc(t('memoHint'))}" autocomplete="off">
  <div class="savebar"><button class="btn" data-act="commit">${esc(t('save'))}</button></div>
  </main>`;
}

const lotSummary = (l) => {
  if (l.kind === 'tower') { const u = l.units && l.units.length ? l.units : defaultUnits(); return `${esc(t('twUnitsSum'))}: ${u.slice(0, 6).map(esc).join(', ')}${u.length > 6 ? '…' : ''}`; }
  const lv = l.levels.length ? l.levels : defaultLevels();
  const zn = l.zoneNone ? t('wZnNone') : (l.zones.length ? l.zones : AZ);
  const cut = (a) => a.slice(0, 6).join(', ') + (a.length > 6 ? '…' : '');
  return `${cut(lv)} / ${Array.isArray(zn) ? cut(zn) : esc(zn)}`;
};
function viewLots() {
  return shell('lots', `<h1>${esc(t('lotsTitle'))}</h1><p class="muted">${esc(t('lotsSub'))}</p>
  <button class="btn" data-act="addlot">${esc(t('addLot'))}</button><div style="height:14px"></div>
  ${S.lots.length ? S.lots.map((l) => `<div class="card lotcard" role="button" tabindex="0" data-act="lotmenu" data-id="${l.id}"><div class="nm">${esc(l.name)}${l.kind === 'tower' ? `<span class="kind">${esc(t('twTower'))}</span>` : ''}</div><div class="muted">${lotSummary(l)}</div><span class="chev" aria-hidden="true">›</span></div>`).join('') : `<p class="muted">${esc(t('noLots'))}</p>`}`);
}

/* ---- lot wizard: one question per screen ---- */
let lotForm = null;
const rng = (n, fmt) => Array.from({ length: n }, (_, i) => fmt(i + 1));
const LV_STYLES = () => ({ b: { chip: 'wLvB', cands: rng(8, (n) => 'B' + n) }, p: { chip: 'wLvP', cands: rng(8, (n) => 'P' + n) }, neg: { chip: 'wLvNeg', cands: rng(8, (n) => '-' + n) }, f: { chip: 'wLvF', cands: [...rng(6, (n) => n + 'F'), L() === 'ko' ? '옥상' : 'Roof'] } });
const ZN_STYLES = () => ({ az: { chip: 'wZnAz', cands: AZ }, color: { chip: 'wZnColor', cands: splitList(t('colors')) }, animal: { chip: 'wZnAnimal', cands: splitList(t('animals')) }, num: { chip: 'wZnNum', cands: rng(9, (n) => String(n)) } });
const eqList = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
function detectStyle(styles, list, isNone) {
  if (isNone) return 'none';
  if (!list || !list.length) return 'default';
  for (const [k, s] of Object.entries(styles)) if (eqList(s.cands, list)) return k;
  // mostly one style (plus a few custom labels) -> that style; otherwise custom
  for (const [k, s] of Object.entries(styles)) if (list.filter((x) => s.cands.includes(x)).length * 2 >= list.length) return k;
  return 'custom';
}
function initLotForm(id) {
  const l = lotById(id);
  if (!l) return { id: null, step: 'name', kind: 'regular', name: '', lvStyle: null, levels: [], lvCustom: [], znStyle: null, zones: [], znCustom: [], units: [], unitsTouched: false, lat: null, lon: null };
  const lvStyle = detectStyle(LV_STYLES(), l.levels, false);
  const znStyle = detectStyle(ZN_STYLES(), l.zones, l.zoneNone);
  const extra = (styles, st, list) => (st === 'custom' ? list.slice() : (styles[st] ? list.filter((x) => !styles[st].cands.includes(x)) : []));
  return { id: l.id, step: 'name', kind: l.kind === 'tower' ? 'tower' : 'regular', units: (l.units || []).slice(), unitsTouched: !!(l.units && l.units.length), name: l.name, lvStyle, levels: l.levels.slice(), lvCustom: extra(LV_STYLES(), lvStyle, l.levels), znStyle, zones: l.zones.slice(), znCustom: extra(ZN_STYLES(), znStyle, l.zones), lat: l.lat ?? null, lon: l.lon ?? null };
}
const lotLevelsOut = (f) => (f.lvStyle === null || f.lvStyle === 'default' ? [] : f.levels);
const lotZonesOut = (f) => (f.znStyle === null || f.znStyle === 'default' || f.znStyle === 'none' ? [] : f.zones);
const QUICK_PRESETS = () => {
  const ko = L() === 'ko';
  return [
    { k: 'b3af', title: ko ? '지하 B1~B3 · A~F' : 'Basement B1–B3 · A–F', kind: 'regular', levels: ['B1', 'B2', 'B3'], zones: 'ABCDEF'.split('') },
    { k: 'b5az', title: ko ? '지하 B1~B5 · A~Z' : 'Basement B1–B5 · A–Z', kind: 'regular', levels: ['B1', 'B2', 'B3', 'B4', 'B5'], zones: AZ },
    { k: 'f5', title: ko ? '지상 1F~5F' : 'Above ground 1F–5F', kind: 'regular', levels: ['1F', '2F', '3F', '4F', '5F'], zones: [] },
    { k: 'tw2', title: ko ? '기계식 1~2호기' : 'Mechanical Unit 1–2', kind: 'tower', units: ko ? ['1호기', '2호기'] : ['Unit 1', 'Unit 2'] }
  ];
};
const presetDesc = (pr) => pr.kind === 'tower' ? `${t('twUnitsSum')}: ${pr.units.join(', ')}` : `${t('level')}: ${pr.levels.join(', ')} / ${t('zone')}: ${(pr.zones.length ? pr.zones : AZ).join(', ')}`;
// live summary of what the lot's buttons will be
function lotLiveSummary(f) {
  const rows = [];
  if (f.kind === 'tower') {
    const u = f.units.length ? f.units : defaultUnits();
    rows.push(`<div><b>${esc(t('twUnitsSum'))}</b> ${esc(u.join(', '))}${f.units.length ? '' : ` <small>${esc(t('wDefault'))}</small>`}</div>`);
  } else {
    const lv = lotLevelsOut(f); const zn = lotZonesOut(f);
    rows.push(`<div><b>${esc(t('selLevels'))}</b> ${esc((lv.length ? lv : defaultLevels()).join(', '))}${lv.length ? '' : ` <small>${esc(t('wDefault'))}</small>`}</div>`);
    if (f.znStyle === 'none') rows.push(`<div><b>${esc(t('selZones'))}</b> ${esc(t('wNoZoneSum'))}</div>`);
    else rows.push(`<div><b>${esc(t('selZones'))}</b> ${esc((zn.length ? zn : AZ).join(', '))}${zn.length ? '' : ` <small>${esc(t('wDefault'))}</small>`}</div>`);
  }
  return `<div class="livesum" aria-live="polite">${rows.join('')}</div>`;
}
function lotWizardHtml() {
  const f = lotForm; const step = f.step;
  const total = (step === 'quick' || step === 'name') ? 2 : (f.kind === 'tower' ? 3 : 4);
  const idx = { name: 1, quick: 2, levels: 3, units: 3, zones: 4 }[step];
  let body = '', footer = '';
  const chip = (kind, k, lbl, extra) => `<button class="choice ${f[kind] === k ? 'on' : ''}" data-act="lotstyle" data-kind="${kind}" data-k="${k}" aria-pressed="${f[kind] === k}">${esc(lbl)}${extra ? ` <small>${esc(extra)}</small>` : ''}</button>`;
  const skipNext = (nextAct, nextLbl) => `<button class="btn" data-act="${nextAct}">${esc(nextLbl)}</button>`;

  if (step === 'name') {
    body = `<h1 class="q">${esc(t('wName'))}</h1><input class="txt big" id="lname" data-lf="name" value="${esc(f.name)}" placeholder="${esc(t('wNameHint'))}" autocomplete="off" enterkeyhint="next">`;
    footer = `<button class="btn" data-act="lotnext" id="lotnext" ${f.name.trim() ? '' : 'disabled'}>${esc(t('wNext'))}</button>`;
  } else if (step === 'quick') {
    body = `<h1 class="q">${esc(t('quickTitle'))}</h1><p class="muted" style="margin:-8px 0 12px">${esc(t('quickSub'))}</p><div class="choices">`
      + QUICK_PRESETS().map((pr) => `<button class="choice preset ${pr.kind === 'tower' ? 'tw' : ''}" data-act="lotpreset" data-k="${pr.k}"><span class="pt">${esc(pr.title)}</span><small class="pd">${esc(presetDesc(pr))}</small><span class="pgo">${esc(t('save'))} ›</span></button>`).join('')
      + `<button class="choice custom" data-act="lotcustom">${esc(t('pickMyself'))} ›</button></div>`;
    footer = '';
  } else if (step === 'units') {
    const pool = defaultUnits();
    for (const c of f.units) if (!pool.includes(c)) pool.push(c);
    body = `<div class="typeseg wizseg" role="group"><button class="${f.kind === 'tower' ? '' : 'on'}" data-act="lotkind" data-k="regular" aria-pressed="${f.kind !== 'tower'}">${esc(t('twSegRegular'))}</button><button class="${f.kind === 'tower' ? 'on' : ''}" data-act="lotkind" data-k="tower" aria-pressed="${f.kind === 'tower'}">${esc(t('twSegTower'))}</button></div><h1 class="q">${esc(t('twUnitsQ'))}</h1>${lotLiveSummary(f)}<p class="muted" style="margin:0 0 8px">${esc(t('twTapUnits'))}</p>
      <div class="grid g3">${pool.map((x) => `<button class="opt tog ${f.units.includes(x) ? 'on' : ''}" data-act="lottog" data-kind="units" data-v="${esc(x)}" aria-pressed="${f.units.includes(x)}">${esc(x)}</button>`).join('')}</div>
      ${f.addOpenU ? '' : `<div class="addcustom"><button class="linkbtn" data-act="lotaddshow" data-kind="units">${esc(t('wAddCustom'))}</button></div>`}
      <div class="addcustom row" id="addrow-units" ${f.addOpenU ? '' : 'hidden'}><input class="txt" id="addtxt-units" placeholder="${esc(t('wCustomHint'))}" autocomplete="off" enterkeyhint="done"><button class="btn sm" style="flex:0 0 auto;width:auto;padding:0 18px" data-act="lotaddok" data-kind="units">${esc(t('ok'))}</button></div>`;
    footer = skipNext('lotsave', t('save'));
  } else if (step === 'levels' || step === 'zones') {
    const isLv = step === 'levels'; const kind = isLv ? 'lvStyle' : 'znStyle';
    const styles = isLv ? LV_STYLES() : ZN_STYLES();
    const st = f[kind];
    body = `${isLv ? `<div class="typeseg wizseg" role="group"><button class="${f.kind === 'tower' ? '' : 'on'}" data-act="lotkind" data-k="regular" aria-pressed="${f.kind !== 'tower'}">${esc(t('twSegRegular'))}</button><button class="${f.kind === 'tower' ? 'on' : ''}" data-act="lotkind" data-k="tower" aria-pressed="${f.kind === 'tower'}">${esc(t('twSegTower'))}</button></div>` : ''}<h1 class="q">${esc(t(isLv ? 'wLevel' : 'wZone'))}</h1>${lotLiveSummary(f)}<div class="choices">`
      + Object.entries(styles).map(([k, s]) => chip(kind, k, t(s.chip))).join('')
      + (isLv ? '' : chip(kind, 'none', t('wZnNone')))
      + chip(kind, 'default', t('wUnknown'), t('wDefault')) + '</div>';
    if (st && st !== 'default' && st !== 'none') {
      const pool = st === 'custom' ? [] : styles[st].cands.slice();
      const custom = isLv ? f.lvCustom : f.znCustom;
      const sel = isLv ? f.levels : f.zones;
      for (const c of [...custom, ...sel]) if (!pool.includes(c)) pool.push(c);
      body += `<p class="muted" style="margin:18px 0 8px">${esc(t(isLv ? 'wTapLevels' : 'wTapZones'))}</p>
      <div class="grid ${(st === 'az' || st === 'num') ? 'g6' : (pool.every((x) => /^[A-Za-z0-9-]{1,3}$/.test(x)) ? '' : 'g3')}">${pool.map((x) => `<button class="opt tog ${sel.includes(x) ? 'on' : ''}" data-act="lottog" data-kind="${isLv ? 'levels' : 'zones'}" data-v="${esc(x)}" aria-pressed="${sel.includes(x)}">${esc(x)}</button>`).join('')}</div>
      ${(st === 'custom' || f['addOpen' + (isLv ? 'L' : 'Z')]) ? '' : `<div class="addcustom"><button class="linkbtn" data-act="lotaddshow" data-kind="${isLv ? 'levels' : 'zones'}">${esc(t('wAddCustom'))}</button></div>`}
      <div class="addcustom row" id="addrow-${isLv ? 'levels' : 'zones'}" ${(st === 'custom' || f['addOpen' + (isLv ? 'L' : 'Z')]) ? '' : 'hidden'}><input class="txt" id="addtxt-${isLv ? 'levels' : 'zones'}" placeholder="${esc(t('wCustomHint'))}" autocomplete="off" enterkeyhint="done"><button class="btn sm" style="flex:0 0 auto;width:auto;padding:0 18px" data-act="lotaddok" data-kind="${isLv ? 'levels' : 'zones'}">${esc(t('ok'))}</button></div>`;
    }
    footer = skipNext(isLv ? 'lotnext' : 'lotsave', isLv ? t('wNext') : t('save'));
  }
  return `<header class="top"><div class="in"><button class="back" data-act="lotprev">${esc(t('back'))}</button><span class="brand" style="margin:0 auto 0 0">${esc(f.name.trim() || t('lotsTitle'))}</span></div></header>
  <main class="wrap wiz">${body}${footer ? `<div class="savebar">${footer}</div>` : '<div class="savebar ghostbar"></div>'}</main>`;
}
function viewLotEdit(id) { if (!lotForm) lotForm = initLotForm(id); return lotWizardHtml(); }

function viewSettings() {
  return shell('settings', `<h1>${esc(t('settings'))}</h1>
  <span class="fieldlbl">${esc(t('language'))}</span><div>
  ${[['auto', t('auto')], ['ko', '한국어'], ['en', 'English']].map(([v, n]) => `<button class="pill ${langPref === v ? 'on' : ''}" data-act="setlang" data-v="${v}">${esc(n)}</button>`).join('')}</div>
  <h2>${esc(t('data'))}</h2><p class="muted">${esc(t('dataNote'))}</p>
  <div class="actions"><button class="btn ghost sm" data-act="export">${esc(t('export'))}</button>
  <label class="btn ghost sm" for="imp">${esc(t('import'))}</label><input class="photoin" id="imp" type="file" accept="application/json,.json">
  <button class="btn ghost sm" data-act="prefetch" id="pfbtn">${esc(t('prefetch'))}</button>
  <button class="btn danger sm" data-act="wipe">${esc(t('wipe'))}</button></div>
  ${L() === 'ko' ? `<footer class="foot"><a href="/ko/">소개</a><span>·</span><a href="/privacy/">개인정보</a><span>·</span><a href="https://tinalinkeom.vercel.app/" target="_blank" rel="noopener">나두Ai</a></footer>` : `<footer class="foot"><a href="/en/">About</a><span>·</span><a href="/privacy/">Privacy</a><span>·</span><a href="https://tinalinkeom.vercel.app/" target="_blank" rel="noopener">NadooAi</a></footer>`}`);
}

function rerenderWizard() { const y = window.scrollY; $root.innerHTML = lotWizardHtml(); window.scrollTo(0, y); }
function render() {
  clearInterval(tick);
  document.documentElement.lang = L();
  const r = route();
  const prevDraftScreen = r[0] === 'save';
  if (!prevDraftScreen) { /* keep draft until saved or cancelled */ }
  let html;
  if (r[0] === 'save') html = viewSave();
  else if (r[0] === 'lots') { lotForm = null; html = viewLots(); }
  else if (r[0] === 'lot') html = viewLotEdit(r[1] === 'new' ? null : r[1]);
  else if (r[0] === 'settings') html = viewSettings();
  else html = viewHome();
  $root.innerHTML = html;
  if (r[0] === '') tick = setInterval(() => document.querySelectorAll('[data-ts]').forEach((el) => { el.textContent = ago(+el.dataset.ts); }), 30000);
  if (r[0] === 'save' && draft && draft.step === 'number') focusFree(false);
}
function focusFree(sel) { const f = document.getElementById('free'); if (f && sel) f.focus(); }
function rerenderPanel() {
  const p = document.getElementById('panel'); if (!p) return;
  p.innerHTML = panelHtml(draft);
  document.querySelectorAll('.tile').forEach((el) => el.classList.toggle('on', el.dataset.f === draft.step));
  document.querySelectorAll('.tile').forEach((el) => { el.querySelector('b').textContent = draft[el.dataset.f] || '·'; });
}

/* ---------- actions ---------- */
function nextStep() { const map = draft.kind === 'tower' ? { level: 'number', number: 'zone', zone: null } : { level: 'zone', zone: 'number', number: null }; draft.step = map[draft.step] || null; }
const actions = {
  lang() { langPref = L() === 'ko' ? 'en' : 'ko'; LS.set('oh.lang', langPref); render(); },
  setlang(el) { langPref = el.dataset.v; LS.set('oh.lang', langPref); render(); },
  hintoff() { LS.set('oh.hintOff', true); render(); },
  async install() { if (deferredInstall) { deferredInstall.prompt(); await deferredInstall.userChoice.catch(() => {}); deferredInstall = null; render(); } },
  new() { draft = newDraft(); go('#/save'); },
  async found() { const c = current(); if (!c) return; c.found = true; c.foundTs = Date.now(); await DB.put(c); render(); },
  zoom(el) { const r = S.records.find((x) => x.id === el.dataset.id); if (r && r.photo) lightbox(r.photo); },
  zoomdraft() { if (draft && draft.photo) lightbox(draft.photo); },
  rec(el) { showRecord(el.dataset.id); },
  lotmenu(el) { showLotMenu(el.dataset.id); },
  cancel() { draft = null; go('#/'); },
  kind(el) { draft.kind = el.dataset.k; draft.step = 'level'; render(); },
  step(el) { draft.step = el.dataset.f; rerenderPanel(); if (draft.step) focusFree(false); },
  pick(el) { draft[el.dataset.f] = el.dataset.v; nextStep(); rerenderPanel(); },
  stepnext() { nextStep(); rerenderPanel(); },
  key(el) {
    const k = el.dataset.k; const inp = document.getElementById('free'); if (!inp) return;
    inp.value = k === '⌫' ? inp.value.slice(0, -1) : inp.value + k; draft.number = inp.value;
    document.querySelector('.tile[data-f="number"] b').textContent = draft.number || '·';
  },
  lot(el) {
    const prev = lotById(draft.lotId); draft.lotId = el.dataset.id || null; const lot = lotById(draft.lotId);
    if (!draft.place || (prev && draft.place === prev.name)) draft.place = lot ? lot.name : '';
    if (lot && lot.lat != null && draft.lat == null) { draft.lat = lot.lat; draft.lon = lot.lon; }
    draft.level = ''; draft.zone = ''; draft.number = ''; draft.step = 'level';
    draft.kind = lot && lot.kind === 'tower' ? 'tower' : 'regular';
    render();
    document.querySelectorAll('[data-act="lot"]').forEach((b) => b.classList.toggle('on', b.dataset.id === (draft.lotId || '')));
  },
  async gps() {
    const msg = document.getElementById('gpsmsg'); msg.textContent = t('gpsBusy');
    let c; try { c = await geo(); } catch (e) { msg.textContent = e && e.code === 1 ? t('gpsDenied') : t('gpsOffline'); return; }
    draft.lat = +c.latitude.toFixed(6); draft.lon = +c.longitude.toFixed(6); msg.textContent = t('gpsSaved');
    try { const name = await reverse(draft.lat, draft.lon); if (name) { draft.place = name; document.getElementById('place').value = name; msg.textContent = '📍 ' + name; } }
    catch { msg.textContent = t('gpsOffline'); }
  },
  async commit() {
    if (!draft.level && !draft.zone && !draft.number) return toast(t('needOne'));
    const rec = { id: uid(), ts: Date.now(), level: draft.level.trim(), zone: draft.zone.trim(), number: draft.number.trim(), kind: draft.kind === 'tower' ? 'tower' : 'regular', lotId: draft.lotId, place: draft.place.trim(), memo: draft.memo.trim(), lat: draft.lat, lon: draft.lon, photo: draft.photo, found: false };
    for (const r of S.records) if (!r.found) { r.found = true; r.foundTs = rec.ts; await DB.put(r); }
    await DB.put(rec); S.records.push(rec); draft = null; toast(t('saved')); go('#/');
  },
  addlot() { lotForm = null; go('#/lot/new'); },
  editlot(el) { lotForm = null; go('#/lot/' + el.dataset.id); },
  uselot(el) { draft = newDraft(el.dataset.id); const l = lotById(el.dataset.id); draft.place = l.name; if (l.lat != null) { draft.lat = l.lat; draft.lon = l.lon; } go('#/save'); },
  lotprev() {
    const f = lotForm; if (!f || f.step === 'name') { lotForm = null; go('#/lots'); return; }
    if (f.step === 'zones') f.step = 'levels'; else f.step = f.step === 'quick' ? 'name' : 'quick';
    rerenderWizard(); window.scrollTo(0, 0);
  },
  lotback() { lotForm = null; go('#/lots'); },
  lotnext() {
    const f = lotForm;
    if (f.step === 'name') { if (!f.name.trim()) { toast(t('nameNeeded')); return; } f.step = 'quick'; }
    else if (f.step === 'levels') f.step = 'zones';
    rerenderWizard(); window.scrollTo(0, 0);
  },
  lotkind(el) { const f = lotForm; f.kind = el.dataset.k; f.step = f.kind === 'tower' ? 'units' : 'levels'; rerenderWizard(); },
  lotcustom() { const f = lotForm; f.step = f.kind === 'tower' ? 'units' : 'levels'; rerenderWizard(); window.scrollTo(0, 0); },
  lotpreset(el) {
    const pr = QUICK_PRESETS().find((x) => x.k === el.dataset.k); const f = lotForm;
    f.kind = pr.kind;
    if (pr.kind === 'tower') { f.units = pr.units.slice(); }
    else {
      f.lvStyle = pr.levels[0].startsWith('B') ? 'b' : 'f'; f.levels = pr.levels.slice();
      f.znStyle = pr.zones.length ? 'az' : 'default'; f.zones = pr.zones.slice();
    }
    actions.lotsave();
  },
  lotskip() {
    const f = lotForm;
    if (f.step === 'units') { actions.lotsave(); }
    else if (f.step === 'levels') { if (!f.lvStyle) f.lvStyle = 'default'; f.step = 'zones'; rerenderWizard(); }
    else actions.lotsave();
    window.scrollTo(0, 0);
  },
  lotstyle(el) {
    const kind = el.dataset.kind, k = el.dataset.k; const f = lotForm;
    const isLv = kind === 'lvStyle';
    f[kind] = k;
    const listKey = isLv ? 'levels' : 'zones';
    if (k === 'default' || k === 'none') f[listKey] = [];
    else if (k === 'custom') f[listKey] = (isLv ? f.lvCustom : f.znCustom).slice();
    else f[listKey] = []; // user taps the ones that exist
    rerenderWizard();
  },
  lottog(el) {
    const key = el.dataset.kind, v = el.dataset.v; const arr = lotForm[key];
    if (key === 'units') lotForm.unitsTouched = true;
    const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else {
      // keep pool order
      const styles = key === 'levels' ? LV_STYLES() : ZN_STYLES(); const st = key === 'levels' ? lotForm.lvStyle : lotForm.znStyle;
      const pool = key === 'units' ? defaultUnits() : (st && styles[st] ? styles[st].cands : []);
      arr.push(v); arr.sort((a, b) => { const ia = pool.indexOf(a), ib = pool.indexOf(b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib); });
    }
    rerenderWizard();
  },
  lotaddshow(el) { const k = el.dataset.kind; lotForm[k === 'units' ? 'addOpenU' : k === 'levels' ? 'addOpenL' : 'addOpenZ'] = true; rerenderWizard(); const row = document.getElementById('addrow-' + k); if (row) row.querySelector('input').focus(); },
  lotaddok(el) {
    const k = el.dataset.kind; const inp = document.getElementById('addtxt-' + k); const v = inp.value.trim(); if (!v) return;
    if (k === 'units') { if (!lotForm.units.includes(v)) lotForm.units.push(v); lotForm.unitsTouched = true; rerenderWizard(); return; }
    const custom = k === 'levels' ? lotForm.lvCustom : lotForm.znCustom;
    if (!custom.includes(v)) custom.push(v);
    if (!lotForm[k].includes(v)) lotForm[k].push(v);
    rerenderWizard();
  },
  async lotsave() {
    const f = lotForm; if (!f.name.trim()) { f.step = 'name'; rerenderWizard(); return toast(t('nameNeeded')); }
    const lot = { id: f.id || uid(), name: f.name.trim(), levels: lotLevelsOut(f), zones: lotZonesOut(f), zoneNone: f.znStyle === 'none', numMin: null, numMax: null, kind: f.kind === 'tower' ? 'tower' : 'regular', units: f.kind === 'tower' ? f.units : [], lat: f.lat ?? null, lon: f.lon ?? null };
    const i = S.lots.findIndex((l) => l.id === lot.id); if (i >= 0) S.lots[i] = lot; else S.lots.push(lot);
    saveLots(); lotForm = null; toast(t('lotSaved')); go('#/lots');
  },
  lotdel() { if (!confirm(t('confirmDelLot'))) return; S.lots = S.lots.filter((l) => l.id !== lotForm.id); saveLots(); lotForm = null; go('#/lots'); },
  export() {
    const blob = new Blob([JSON.stringify({ app: 'oh-there', version: 1, exportedAt: new Date().toISOString(), lots: S.lots, records: S.records })], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'oh-there-backup.json'; document.body.appendChild(a); a.click(); a.remove();
  },
  async prefetch(el) {
    el.textContent = t('prefetchBusy'); el.disabled = true;
    try { await prefetchOcr(); toast(t('prefetchDone')); } catch { toast(t('prefetchFail')); }
    el.textContent = t('prefetch'); el.disabled = false;
  },
  async wipe() { if (!confirm(t('confirmWipe'))) return; await DB.clear(); S.records = []; S.lots = []; saveLots(); toast(t('wiped')); render(); }
};
function showLotMenu(id) {
  const l = lotById(id); if (!l) return;
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><p class="snm">${esc(l.name)}</p><div class="actions">
    <button class="btn" data-m="edit">${esc(t('lotEdit'))}</button>
    <button class="btn danger" data-m="del">${esc(t('lotDelete'))}</button>
    <button class="btn ghost" data-m="close">${esc(t('close2'))}</button></div></div>`;
  m.addEventListener('click', (e) => {
    const a = e.target.closest('[data-m]');
    if (!a && e.target !== m) return;
    const k = a && a.dataset.m;
    if (k === 'del' && !confirm(t('confirmDelLot'))) return;
    m.remove();
    if (k === 'edit') { lotForm = null; go('#/lot/' + id); }
    if (k === 'del') { S.lots = S.lots.filter((x) => x.id !== id); saveLots(); render(); }
  });
  document.body.appendChild(m);
}
function showRecord(id) {
  const r = S.records.find((x) => x.id === id); if (!r) return;
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="sheet"><div class="spot" style="font-size:3.4rem;text-align:center">${esc(fmtSpot(r))}</div><p style="text-align:center;margin:0"><b>${esc(r.place)}</b><br><span class="muted">${esc(new Date(r.ts).toLocaleString(L()))}</span></p>
  ${r.memo ? `<p style="text-align:center">“${esc(r.memo)}”</p>` : ''}${r.photo ? `<img class="thumb" alt="${esc(t('photoAlt'))}" src="${r.photo}">` : ''}
  <div class="actions">${r.found ? `<button class="btn sm" data-m="react">${esc(t('reactivate'))}</button>` : ''}<button class="btn danger sm" data-m="del">${esc(t('delete'))}</button><button class="btn ghost sm" data-m="close">${esc(t('close'))}</button></div></div>`;
  m.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-m]'); if (!a && e.target !== m) return;
    const k = a && a.dataset.m;
    if (k === 'react') { for (const o of S.records) if (!o.found) { o.found = true; await DB.put(o); } r.found = false; r.ts = Date.now(); await DB.put(r); }
    if (k === 'del') { if (!confirm(t('confirmDelRec'))) return; await DB.del(r.id); S.records = S.records.filter((x) => x.id !== r.id); }
    m.remove(); render();
  });
  document.body.appendChild(m);
}

const buzz = () => { try { if (navigator.vibrate) navigator.vibrate(12); } catch {} };
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]'); if (el && $root.contains(el)) buzz(); if (!el || !$root.contains(el)) return;
  const fn = actions[el.dataset.act]; if (fn) fn(el);
});
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.dataset.bind && draft) { draft[el.dataset.bind] = el.value; const tl = document.querySelector(`.tile[data-f="${el.dataset.bind}"] b`); if (tl) tl.textContent = el.value || '·'; }
  if (el.dataset.lf && lotForm) { lotForm[el.dataset.lf] = el.value; const nb = document.getElementById('lotnext'); if (nb && lotForm.step === 'name') nb.disabled = !lotForm.name.trim(); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('lotcard')) { showLotMenu(e.target.dataset.id); return; }
  if (e.key !== 'Enter') return;
  if (e.target.id === 'free') { e.preventDefault(); actions.stepnext(); }
  if (e.target.id === 'lname') { e.preventDefault(); actions.lotnext(); }
  if (e.target.id && e.target.id.startsWith('addtxt-')) { e.preventDefault(); actions.lotaddok({ dataset: { kind: e.target.id.slice(7) } }); }
});
document.addEventListener('change', async (e) => {
  const el = e.target;
  if (el.id === 'photo' && el.files[0]) await handlePhoto(el.files[0]);
  if (el.id === 'imp' && el.files[0]) {
    try {
      const j = JSON.parse(await el.files[0].text()); if (j.app !== 'oh-there') throw 0;
      for (const l of j.lots || []) { const i = S.lots.findIndex((x) => x.id === l.id); if (i >= 0) S.lots[i] = l; else S.lots.push(l); }
      saveLots();
      for (const r of j.records || []) { await DB.put(r); const i = S.records.findIndex((x) => x.id === r.id); if (i >= 0) S.records[i] = r; else S.records.push(r); }
      toast(t('importDone')); render();
    } catch { toast(t('importFail')); }
  }
});

async function handlePhoto(file) {
  const msg = () => document.getElementById('ocrmsg');
  try {
    const bmp = await loadBitmap(file);
    draft.photo = await compress(bmp, 900, 0.62);
    draft.ocr = t('ocrLoading'); render();
    if (draft.kind === 'tower') {
      const tk = await runOcrTower(bmp);
      if (tk.unit && !draft.level) draft.level = tk.unit;
      if (tk.ticket) draft.number = tk.ticket;
      draft.ocr = (tk.unit || tk.ticket) ? t('ocrDone') + '  [' + fmtSpot({ kind: 'tower', level: draft.level, number: draft.number }) + ']' : t('ocrNone');
      draft.step = !draft.level ? 'level' : !draft.number ? 'number' : null;
      if (route()[0] === 'save') render();
      return;
    }
    const { levels, zones } = labels();
    const res = await runOcr(bmp, { levels, zones });
    if (res.score) {
      const r = res.r; if (r.level) draft.level = r.level; if (r.zone) draft.zone = r.zone; if (r.number) draft.number = r.number;
      draft.ocr = t('ocrDone') + '  [' + fmtSpot(r) + ']';
      draft.step = !draft.level ? 'level' : !draft.zone ? 'zone' : !draft.number ? 'number' : null;
    } else { draft.ocr = t('ocrNone'); draft.step = 'level'; }
  } catch (err) { console.warn(err); draft.ocr = t('ocrFail'); draft.step = draft.step || 'level'; }
  if (route()[0] === 'save') { render(); }
}

/* ---------- boot ---------- */
(async () => {
  try { S.records = await DB.all(); } catch (e) { console.warn('idb', e); S.records = []; }
  if (route()[0] === 'save' && !draft) draft = newDraft();
  render();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
})();
window.__oh = { S, parse: OhParse };
})();
