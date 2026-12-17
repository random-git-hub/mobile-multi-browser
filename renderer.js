const DEFAULTS = {
  panelCount: 10,
  width: 390,
  height: 844,
  mode: 'mobile', // 'mobile' | 'desktop'
  preset: 'iphone-14',
  globalUrl: 'https://ya.ru/',
  syncControl: false,
  syncText: true,
  topbarHidden: false,
  orientation: 'portrait', // 'portrait' | 'landscape'
  phoneFrame: true,
  uiScale: 100,
  perPanelDevice: true, // different UA profiles, same screen size
  quickLinks: []
};

const PRESETS = {
  'iphone-se': { width: 375, height: 667, label: 'iPhone SE', ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1' },
  'iphone-12': { width: 390, height: 844, label: 'iPhone 12/13', ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1' },
  'iphone-14': { width: 390, height: 844, label: 'iPhone 14', ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  'iphone-15-pro': { width: 393, height: 852, label: 'iPhone 15 Pro', ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1' },
  'iphone-14-pro-max': { width: 430, height: 932, label: 'iPhone 14 Pro Max', ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3 Mobile/15E148 Safari/604.1' },
  'iphone-15-pro-max': { width: 430, height: 932, label: 'iPhone 15 Pro Max', ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  'pixel-6': { width: 412, height: 915, label: 'Pixel 6', ua: 'Mozilla/5.0 (Linux; Android 13; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36' },
  'pixel-7': { width: 412, height: 915, label: 'Pixel 7', ua: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36' },
  'pixel-8-pro': { width: 412, height: 915, label: 'Pixel 8 Pro', ua: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36' },
  'galaxy-s20': { width: 360, height: 800, label: 'Galaxy S20', ua: 'Mozilla/5.0 (Linux; Android 13; SM-G981B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36' },
  'galaxy-s22': { width: 360, height: 780, label: 'Galaxy S22', ua: 'Mozilla/5.0 (Linux; Android 14; SM-S901B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36' },
  'galaxy-s23': { width: 360, height: 780, label: 'Galaxy S23', ua: 'Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36' },
  'galaxy-a54': { width: 412, height: 915, label: 'Galaxy A54', ua: 'Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36' },
  'xiaomi-13': { width: 393, height: 873, label: 'Xiaomi 13', ua: 'Mozilla/5.0 (Linux; Android 13; 2211133G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36' },
  'redmi-note-12': { width: 393, height: 873, label: 'Redmi Note 12', ua: 'Mozilla/5.0 (Linux; Android 13; 23021RAAEG) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Mobile Safari/537.36' },
  'poco-x5': { width: 393, height: 873, label: 'POCO X5 Pro', ua: 'Mozilla/5.0 (Linux; Android 13; 22101320G) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36' },
  'huawei-p30': { width: 360, height: 780, label: 'Huawei P30', ua: 'Mozilla/5.0 (Linux; Android 10; ELE-L29) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36' },
  'oneplus-11': { width: 412, height: 919, label: 'OnePlus 11', ua: 'Mozilla/5.0 (Linux; Android 14; CPH2449) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36' },
  'ipad-mini': { width: 768, height: 1024, label: 'iPad Mini', ua: 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  'ipad-air': { width: 820, height: 1180, label: 'iPad Air', ua: 'Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1' }
};

const DEVICE_PROFILES = [
  { key: 'iphone-14', label: 'iPhone 14', ua: PRESETS['iphone-14'].ua },
  { key: 'pixel-7', label: 'Pixel 7', ua: PRESETS['pixel-7'].ua },
  { key: 'galaxy-s23', label: 'Galaxy S23', ua: PRESETS['galaxy-s23'].ua },
  { key: 'iphone-15-pro', label: 'iPhone 15 Pro', ua: PRESETS['iphone-15-pro'].ua },
  { key: 'xiaomi-13', label: 'Xiaomi 13', ua: PRESETS['xiaomi-13'].ua },
  { key: 'galaxy-a54', label: 'Galaxy A54', ua: PRESETS['galaxy-a54'].ua },
  { key: 'iphone-se', label: 'iPhone SE', ua: PRESETS['iphone-se'].ua },
  { key: 'pixel-8-pro', label: 'Pixel 8 Pro', ua: PRESETS['pixel-8-pro'].ua },
  { key: 'galaxy-s22', label: 'Galaxy S22', ua: PRESETS['galaxy-s22'].ua },
  { key: 'iphone-12', label: 'iPhone 12/13', ua: PRESETS['iphone-12'].ua },
  { key: 'redmi-note-12', label: 'Redmi Note 12', ua: PRESETS['redmi-note-12'].ua },
  { key: 'pixel-6', label: 'Pixel 6', ua: PRESETS['pixel-6'].ua },
  { key: 'iphone-14-pro-max', label: 'iPhone 14 Pro Max', ua: PRESETS['iphone-14-pro-max'].ua },
  { key: 'oneplus-11', label: 'OnePlus 11', ua: PRESETS['oneplus-11'].ua },
  { key: 'galaxy-s20', label: 'Galaxy S20', ua: PRESETS['galaxy-s20'].ua },
  { key: 'poco-x5', label: 'POCO X5 Pro', ua: PRESETS['poco-x5'].ua },
  { key: 'iphone-15-pro-max', label: 'iPhone 15 Pro Max', ua: PRESETS['iphone-15-pro-max'].ua },
  { key: 'huawei-p30', label: 'Huawei P30', ua: PRESETS['huawei-p30'].ua },
  { key: 'ipad-mini', label: 'iPad Mini', ua: PRESETS['ipad-mini'].ua },
  { key: 'ipad-air', label: 'iPad Air', ua: PRESETS['ipad-air'].ua }
];

const MOBILE_UA = DEVICE_PROFILES[0].ua;

const STORAGE_KEY = 'mobile-multi-browser-state-v1';
const SYNC_PREFIX = '__MMSYNC__';

const grid = document.getElementById('grid');
const template = document.getElementById('panelTemplate');
const panelCountInput = document.getElementById('panelCount');
const devicePresetSelect = document.getElementById('devicePreset');
const panelWidthInput = document.getElementById('panelWidth');
const panelHeightInput = document.getElementById('panelHeight');
const orientationSelect = document.getElementById('orientationSelect');
const modeSelect = document.getElementById('modeSelect');
const syncControlInput = document.getElementById('syncControl');
const syncTextInput = document.getElementById('syncText');
const phoneFrameToggle = document.getElementById('phoneFrameToggle');
const uiScaleInput = document.getElementById('uiScale');
const applyLayoutBtn = document.getElementById('applyLayout');
const globalUrlInput = document.getElementById('globalUrl');
const applyAllBtn = document.getElementById('applyAll');
const reloadAllBtn = document.getElementById('reloadAll');
const resetPanelsBtn = document.getElementById('resetPanels');
const syncSelectAllBtn = document.getElementById('syncSelectAll');
const syncSelectNoneBtn = document.getElementById('syncSelectNone');
const saveHint = document.getElementById('saveHint');
const hideTopbarBtn = document.getElementById('hideTopbarBtn');
const showTopbarFloatingBtn = document.getElementById('showTopbarFloating');

let state = loadState();
let saveTimer = null;
let lastTopbarHotkeyAt = 0;
const navSyncSuppressUntil = new Map(); // index -> timestamp

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function normalizeUrl(value) {
  const raw = (value || '').trim();
  if (!raw) return DEFAULTS.globalUrl;
  if (/^(javascript|vbscript|data):/i.test(raw)) return DEFAULTS.globalUrl;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.startsWith('//')) return 'https:' + raw;
  if (/^(localhost|127\.0\.0\.1)([:/]|$)/i.test(raw)) return 'http://' + raw;
  // If it looks like a scheme we don't support, fall back safely.
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw)) return DEFAULTS.globalUrl;
  return 'https://' + raw;
}

function looksLikeUrl(value) {
  const raw = (value || '').trim();
  if (!raw) return false;
  if (/^https?:\/\//i.test(raw)) return true;
  if (raw.startsWith('//')) return true;
  if (/^(localhost|127\.0\.0\.1)([:/]|$)/i.test(raw)) return true;
  if (/\s/.test(raw)) return false;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw)) return true;
  return /^[^\s]+\.[^\s]{2,}(\/.*)?$/.test(raw);
}

function toNavigableUrlOrSearch(value) {
  const raw = (value || '').trim();
  if (!raw) return DEFAULTS.globalUrl;
  if (looksLikeUrl(raw)) return normalizeUrl(raw);
  return 'https://ya.ru/search/?text=' + encodeURIComponent(raw);
}

function showSaveHint(text) {
  saveHint.textContent = text;
  window.clearTimeout(showSaveHint._t);
  showSaveHint._t = window.setTimeout(() => {
    saveHint.textContent = 'Настройки сохраняются автоматически';
  }, 1200);
}

function deviceProfileForIndex(index) {
  return DEVICE_PROFILES[index % DEVICE_PROFILES.length];
}

function defaultState() {
  return {
    ...DEFAULTS,
    panelUrls: Array.from({ length: DEFAULTS.panelCount }, () => DEFAULTS.globalUrl),
    panelLabels: Array.from({ length: DEFAULTS.panelCount }, () => ''),
    panelSyncEnabled: Array.from({ length: DEFAULTS.panelCount }, () => true),
    panelDevices: Array.from({ length: DEFAULTS.panelCount }, (_, i) => deviceProfileForIndex(i).key),
    quickLinks: []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const panelCount = clamp(Number(parsed.panelCount) || DEFAULTS.panelCount, 1, 99);
    let width = clamp(Number(parsed.width) || DEFAULTS.width, 280, 1400);
    let height = clamp(Number(parsed.height) || DEFAULTS.height, 400, 1400);
    const mode = parsed.mode === 'desktop' ? 'desktop' : 'mobile';
    const preset = typeof parsed.preset === 'string' && (parsed.preset === 'custom' || PRESETS[parsed.preset])
      ? parsed.preset
      : 'custom';
    // Keep the size fields in sync with the selected preset (old saves had 390x780
    // while the default iPhone 14 preset is actually 390x844).
    if (preset !== 'custom' && PRESETS[preset]) {
      width = PRESETS[preset].width;
      height = PRESETS[preset].height;
    }
    const globalUrl = normalizeUrl(parsed.globalUrl || DEFAULTS.globalUrl);
    const syncControl = Boolean(parsed.syncControl);
    const syncText = parsed.syncText === undefined ? true : Boolean(parsed.syncText);
    const topbarHidden = Boolean(parsed.topbarHidden);
    const orientation = parsed.orientation === 'landscape' ? 'landscape' : 'portrait';
    const phoneFrame = parsed.phoneFrame !== false;
    const uiScale = clamp(Number(parsed.uiScale) || DEFAULTS.uiScale, 40, 120);
    const perPanelDevice = parsed.perPanelDevice !== false; // different UA profiles, same screen size
    const panelUrlsRaw = Array.isArray(parsed.panelUrls) ? parsed.panelUrls : [];
    const panelLabelsRaw = Array.isArray(parsed.panelLabels) ? parsed.panelLabels : [];
    const panelSyncRaw = Array.isArray(parsed.panelSyncEnabled) ? parsed.panelSyncEnabled : [];
    const panelDevicesRaw = Array.isArray(parsed.panelDevices) ? parsed.panelDevices : [];
    const panelUrls = Array.from({ length: panelCount }, (_, i) => normalizeUrl(panelUrlsRaw[i] || globalUrl));
    const panelLabels = Array.from({ length: panelCount }, (_, i) => {
      const v = panelLabelsRaw[i];
      return typeof v === 'string' ? v.slice(0, 60) : '';
    });
    const panelSyncEnabled = Array.from({ length: panelCount }, (_, i) => panelSyncRaw[i] !== false);
    const panelDevices = Array.from({ length: panelCount }, (_, i) => {
      const v = panelDevicesRaw[i];
      return (typeof v === 'string' && PRESETS[v]) ? v : deviceProfileForIndex(i).key;
    });
    const quickLinksRaw = Array.isArray(parsed.quickLinks) ? parsed.quickLinks : DEFAULTS.quickLinks;
    const quickLinks = quickLinksRaw
      .filter(x => x && typeof x === 'object')
      .map(x => ({ name: String(x.name || '').slice(0, 30), url: normalizeUrl(String(x.url || '')) }))
      .filter(x => x.name && x.url)
      .slice(0, 20);
    return { panelCount, width, height, mode, preset, globalUrl, syncControl, syncText, topbarHidden, orientation, phoneFrame, uiScale, perPanelDevice, panelUrls, panelLabels, panelSyncEnabled, panelDevices, quickLinks };
  } catch {
    return defaultState();
  }
}

function saveStateNow() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {
    // Storage can be unavailable (private mode / quota) — don't break the UI.
  }
}

function scheduleSave() {
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    saveStateNow();
    showSaveHint('Сохранено');
  }, 250);
}

function getBaseDevice() {
  const preset = PRESETS[state.preset];
  if (preset) return { width: preset.width, height: preset.height, key: state.preset, ua: preset.ua, label: preset.label };
  return { width: clamp(Number(state.width) || DEFAULTS.width, 280, 1400), height: clamp(Number(state.height) || DEFAULTS.height, 400, 1400), key: 'custom', ua: MOBILE_UA, label: 'Custom' };
}

function getPanelDevice(index) {
  const base = getBaseDevice();
  if (!state.perPanelDevice) return base;
  const key = state.panelDevices && state.panelDevices[index];
  const preset = (typeof key === 'string' && PRESETS[key]) ? PRESETS[key] : deviceProfileForIndex(index);
  // Same size for all panels, but different UA/profile for detection.
  return {
    width: base.width,
    height: base.height,
    key: (typeof key === 'string' && PRESETS[key]) ? key : deviceProfileForIndex(index).key,
    ua: preset.ua || base.ua || MOBILE_UA,
    label: preset.label || preset.key
  };
}

function getEffectiveSizeForPanel(index) {
  // Same size for all panels (as requested), regardless of UA profile.
  return getEffectiveSize();
}

function getEffectiveSize() {
  const d = getBaseDevice();
  let w = clamp(Number(d.width) || DEFAULTS.width, 280, 1400);
  let h = clamp(Number(d.height) || DEFAULTS.height, 400, 1400);
  if (state.orientation === 'landscape') [w, h] = [h, w];
  return { width: w, height: h };
}

function getSystemInfoSafe() {
  try {
    if (window.appSystem && typeof window.appSystem.getSystemInfo === 'function') {
      return window.appSystem.getSystemInfo();
    }
  } catch (_) {}
  return {
    totalMemGb: Number(navigator.deviceMemory) || 8,
    freeMemGb: null,
    cpuCores: navigator.hardwareConcurrency || 4,
    platform: 'unknown'
  };
}

function getRecommendedPanelCount() {
  const sys = getSystemInfoSafe();
  const totalMem = Number(sys.totalMemGb) || Number(navigator.deviceMemory) || 8;
  const freeMem = (typeof sys.freeMemGb === 'number' && Number.isFinite(sys.freeMemGb)) ? sys.freeMemGb : null;
  const cores = Number(sys.cpuCores) || Number(navigator.hardwareConcurrency) || 4;

  // Heuristic for Electron webviews (each panel is a separate webview/site context).
  // Uses free RAM when available; recommendation is "comfortable", maximum is "risky upper bound".
  const effectiveMem = freeMem != null ? Math.max(0, freeMem - 2.0) : Math.max(0, totalMem * 0.45);
  const byMemRecommended = Math.floor(effectiveMem / 0.6); // comfortable
  const byMemMax = Math.floor((freeMem != null ? Math.max(0, freeMem - 1.0) : Math.max(0, totalMem * 0.70)) / 0.35);

  const byCpuRecommended = Math.floor(cores * 1.0);
  const byCpuMax = Math.floor(cores * 2.0);

  const recommended = clamp(Math.min(byMemRecommended, byCpuRecommended, 99), 2, 99);
  const maximum = clamp(Math.min(byMemMax, byCpuMax, 99), recommended, 99);

  return { recommended, maximum, totalMem, freeMem, cores };
}

function updatePanelRecommendation() {
  const el = document.getElementById('panelRecommendation');
  if (!el) return;
  const { recommended, maximum, totalMem, freeMem, cores } = getRecommendedPanelCount();
  const current = clamp(Number(panelCountInput.value) || state.panelCount || 1, 1, 99)
  let note = '\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u0435\u0442\u0441\u044F: ' + recommended + ' \u2022 \u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C (\u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440): ' + maximum;
  if (freeMem != null) note += ' \u2022 RAM \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E: ~' + freeMem.toFixed(1) + ' GB';
  else note += ' \u2022 RAM \u0432\u0441\u0435\u0433\u043E: ~' + Number(totalMem).toFixed(1) + ' GB';
  note += ' \u2022 \u042F\u0434\u0440\u0430: ' + cores;
  if (current > maximum) note += ' \u2022 \u0421\u0435\u0439\u0447\u0430\u0441 ' + current + ': \u0432\u044B\u0441\u043E\u043A\u0438\u0439 \u0440\u0438\u0441\u043A \u0437\u0430\u0432\u0438\u0441\u0430\u043D\u0438\u044F';
  else if (current > recommended) note += ' \u2022 \u0421\u0435\u0439\u0447\u0430\u0441 ' + current + ': \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u0440\u043C\u043E\u0437\u0438\u0442\u044C';
  else note += ' \u2022 \u0421\u0435\u0439\u0447\u0430\u0441 ' + current + ': \u043E\u043A';
  if (current >= 10) note += ' \u2022 \u0421\u043E\u0432\u0435\u0442: \u0435\u0441\u043B\u0438 \u0442\u043E\u0440\u043C\u043E\u0437\u0438\u0442, \u0443\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u043A\u043E\u043B-\u0432\u043E \u044D\u043A\u0440\u0430\u043D\u043E\u0432';
  el.textContent = note;
  el.style.borderColor = current > maximum ? '#fca5a5' : (current > recommended ? '#fcd34d' : '#bfdbfe');
  el.style.background = current > maximum ? '#fef2f2' : (current > recommended ? '#fffbeb' : '#f8fbff');
}

function getVisibleTopbarHeight() {
  if (state.topbarHidden) return 0;
  const topbar = document.getElementById('topbar');
  return topbar ? topbar.offsetHeight : 0;
}

function applyUiScale() {
  const scale = clamp(Number(state.uiScale) || 100, 40, 120) / 100;
  const topbarHeight = getVisibleTopbarHeight();
  document.documentElement.style.setProperty('--topbar-height', `${topbarHeight}px`);
  // Keep the scaled grid visually inside the window. Transform doesn't change
  // layout size, so compensate both width and height manually.
  const availableHeight = Math.max(240, window.innerHeight - topbarHeight);
  grid.style.transformOrigin = 'top left';
  grid.style.transform = scale === 1 ? '' : `scale(${scale})`;
  grid.style.width = scale === 1 ? '' : `${100 / scale}%`;
  grid.style.height = `${Math.round(availableHeight / scale)}px`;
}

function syncControlsFromState() {
  panelCountInput.value = String(state.panelCount);
  panelWidthInput.value = String(state.width);
  panelHeightInput.value = String(state.height);
  orientationSelect.value = state.orientation;
  modeSelect.value = state.mode;
  devicePresetSelect.value = state.preset;
  globalUrlInput.value = state.globalUrl;
  syncControlInput.checked = Boolean(state.syncControl);
  if (syncTextInput) syncTextInput.checked = Boolean(state.syncText);
  phoneFrameToggle.checked = Boolean(state.phoneFrame);
  uiScaleInput.value = String(state.uiScale);
  
  const perPanelDeviceToggle = document.getElementById('perPanelDevice');
  if (perPanelDeviceToggle) perPanelDeviceToggle.checked = Boolean(state.perPanelDevice);
}

function applyTopbarVisibility() {
  document.body.classList.toggle('topbar-hidden', Boolean(state.topbarHidden));
}

function applyPhoneFrameMode() {
  document.body.classList.toggle('phone-frame-off', !state.phoneFrame);
}

function setTopbarHidden(hidden) {
  state.topbarHidden = Boolean(hidden);
  applyTopbarVisibility();
  applyUiScale();
  saveStateNow();
  showSaveHint(state.topbarHidden ? 'Верхняя панель скрыта' : 'Верхняя панель показана');
}

function toggleTopbarHotkey() {
  // Both the page keydown handler and the main-process IPC can fire for one
  // keypress — ignore duplicates within a short window.
  const now = Date.now();
  if (now - lastTopbarHotkeyAt < 200) return;
  lastTopbarHotkeyAt = now;
  setTopbarHidden(!state.topbarHidden);
}

function readLayoutFromControls() {
  state.panelCount = clamp(Number(panelCountInput.value) || DEFAULTS.panelCount, 1, 99);
  state.width = clamp(Number(panelWidthInput.value) || DEFAULTS.width, 280, 1400);
  state.height = clamp(Number(panelHeightInput.value) || DEFAULTS.height, 400, 1400);
  state.orientation = orientationSelect.value === 'landscape' ? 'landscape' : 'portrait';
  state.mode = modeSelect.value === 'desktop' ? 'desktop' : 'mobile';
  state.preset = devicePresetSelect.value;
  // Manual size input overrides a preset; otherwise the preset would silently win.
  if (state.preset !== 'custom' && PRESETS[state.preset]) {
    const p = PRESETS[state.preset];
    if (state.width !== p.width || state.height !== p.height) state.preset = 'custom';
  }
  state.globalUrl = toNavigableUrlOrSearch(globalUrlInput.value);
  globalUrlInput.value = state.globalUrl;
  state.syncControl = Boolean(syncControlInput.checked);
  state.syncText = Boolean(syncTextInput && syncTextInput.checked);
  state.phoneFrame = Boolean(phoneFrameToggle.checked);
  state.uiScale = clamp(Number(uiScaleInput.value) || DEFAULTS.uiScale, 40, 120);
  
  const perPanelDeviceToggle = document.getElementById('perPanelDevice');
  if (perPanelDeviceToggle) state.perPanelDevice = Boolean(perPanelDeviceToggle.checked);
  syncControlsFromState();
}

function setStatus(panel, text) {
  const el = panel.querySelector('.status-text');
  if (el) el.textContent = text;
}

function isPanelSyncEnabled(index) {
  return state.panelSyncEnabled[index] !== false;
}

function canBroadcastSync(sourceIndex) {
  return Boolean(state.syncControl) && isPanelSyncEnabled(sourceIndex);
}

function forEachOtherSyncWebview(sourceIndex, fn) {
  grid.querySelectorAll('.panel').forEach((panel) => {
    const idx = Number(panel.dataset.index);
    if (Number.isNaN(idx) || idx === sourceIndex) return;
    if (!isPanelSyncEnabled(idx)) return;
    const wv = panel.querySelector('.device-webview');
    if (wv) fn(wv, idx, panel);
  });
}

function showClickRipple(panel, x, y) {
  const frame = panel.querySelector('.device-frame');
  if (!frame) return;
  const ripple = document.createElement('div');
  ripple.className = 'sync-click-ripple';
  const clampedX = Math.max(0, Math.min(Number(x) || 0, frame.clientWidth - 1));
  const clampedY = Math.max(0, Math.min(Number(y) || 0, frame.clientHeight - 1));
  ripple.style.left = clampedX + 'px';
  ripple.style.top = clampedY + 'px';
  frame.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 750);
}

function updatePanelSyncVisual(panel, index) {
  const enabled = isPanelSyncEnabled(index);
  panel.classList.toggle('sync-enabled', enabled);
  panel.classList.toggle('sync-disabled', !enabled);
  const checkbox = panel.querySelector('.panel-sync-toggle');
  if (checkbox) checkbox.checked = enabled;
}

function refreshAllPanelSyncVisuals() {
  grid.querySelectorAll('.panel').forEach((panel) => {
    const idx = Number(panel.dataset.index);
    if (!Number.isNaN(idx)) updatePanelSyncVisual(panel, idx);
  });
  document.body.classList.toggle('sync-mode', Boolean(state.syncControl));
}

function getSyncScript() {
  // Runs inside the webview page. Sends scroll/click/input events to host via console.log.
  return `(function(){
    if (window.__mmSyncInstalled) return;
    window.__mmSyncInstalled = true;
    window.__mmSyncApplying = false;
    function send(payload){
      try { console.log('${SYNC_PREFIX}' + JSON.stringify(payload)); } catch(e) {}
    }

    function cssPath(el){
      if (!el || !el.tagName) return '';
      if (el.id) return '#' + CSS.escape(el.id);
      const parts = [];
      let cur = el;
      while (cur && cur.nodeType === 1 && parts.length < 5) {
        let part = cur.tagName.toLowerCase();
        if (cur.classList && cur.classList.length) {
          const cls = Array.from(cur.classList).slice(0,2).map(c => '.' + CSS.escape(c)).join('');
          part += cls;
        }
        const parent = cur.parentElement;
        if (parent) {
          const siblings = Array.from(parent.children).filter(n => n.tagName === cur.tagName);
          if (siblings.length > 1) {
            const idx = siblings.indexOf(cur) + 1;
            part += ':nth-of-type(' + idx + ')';
          }
        }
        parts.unshift(part);
        if (cur.id) break;
        cur = cur.parentElement;
        if (cur && cur.tagName && cur.tagName.toLowerCase() === 'body') { parts.unshift('body'); break; }
      }
      return parts.join(' > ');
    }

    let scrollTimer = null;
    let lastScrollSent = 0;
    function sendWindowScroll(){
      if (window.__mmSyncApplying) return;
      const now = Date.now();
      const delay = (now - lastScrollSent > 120) ? 0 : 80;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function(){
        lastScrollSent = Date.now();
        send({ type: 'scroll', x: window.scrollX, y: window.scrollY });
      }, delay);
    }
    window.addEventListener('scroll', sendWindowScroll, { passive: true });
    window.addEventListener('wheel', function(){ sendWindowScroll(); }, { passive: true });
    window.addEventListener('touchmove', function(){ sendWindowScroll(); }, { passive: true });
    window.addEventListener('touchend', function(){ setTimeout(sendWindowScroll, 30); setTimeout(sendWindowScroll, 180); }, { passive: true });
    window.addEventListener('scrollend', function(){ sendWindowScroll(); }, { passive: true });

    // Sync scroll inside inner containers (carousels/lists)
    let innerTimer = null;
    document.addEventListener('scroll', function(e){
      if (window.__mmSyncApplying) return;
      const t = e.target;
      if (!t || t === document || t === document.documentElement || t === document.body) return;
      if (!(t instanceof Element)) return;
      clearTimeout(innerTimer);
      innerTimer = setTimeout(function(){
        send({
          type: 'scrollElement',
          selector: cssPath(t),
          left: t.scrollLeft || 0,
          top: t.scrollTop || 0
        });
      }, 80);
    }, true);

    function isTextLike(el){
      if (!el) return false;
      const tag = (el.tagName || '').toLowerCase();
      if (tag === 'textarea') return true;
      if (tag === 'select') return false;
      if (tag === 'input') {
        const type = (el.getAttribute('type') || 'text').toLowerCase();
        return !['button','submit','reset','checkbox','radio','file','range','color','image'].includes(type);
      }
      return !!el.isContentEditable;
    }

    function inputPayload(el){
      const tag = (el.tagName || '').toLowerCase();
      const inputType = tag === 'input' ? (el.getAttribute('type') || 'text').toLowerCase() : tag;
      let value = '';
      let checked = null;
      if (tag === 'input' && (inputType === 'checkbox' || inputType === 'radio')) {
        checked = !!el.checked;
        value = el.value ?? '';
      } else if (tag === 'select') {
        value = el.value ?? '';
      } else if (el.isContentEditable) {
        value = (el.innerText ?? '').toString();
      } else {
        value = (el.value ?? '').toString();
      }
      const payload = {
        type: 'input',
        selector: cssPath(el),
        tag,
        inputType,
        value,
        checked
      };
      try {
        if (typeof el.selectionStart === 'number') payload.selectionStart = el.selectionStart;
        if (typeof el.selectionEnd === 'number') payload.selectionEnd = el.selectionEnd;
      } catch(e) {}
      return payload;
    }

    let inputTimer = null;
    let lastInputSig = '';
    function sendInputEvent(target){
      if (window.__mmSyncApplying) return;
      if (!target || !(target instanceof Element)) return;
      const tag = (target.tagName || '').toLowerCase();
      const isField = isTextLike(target) || tag === 'select' || (tag === 'input' && ['checkbox','radio'].includes((target.getAttribute('type')||'').toLowerCase()));
      if (!isField) return;
      clearTimeout(inputTimer);
      const el = target;
      inputTimer = setTimeout(function(){
        try {
          const p = inputPayload(el);
          const sig = [p.selector, p.value, p.checked, p.selectionStart, p.selectionEnd].join('|');
          if (sig === lastInputSig) return;
          lastInputSig = sig;
          send(p);
        } catch(e) {}
      }, 30);
    }

    document.addEventListener('input', function(e){ sendInputEvent(e.target); }, true);
    document.addEventListener('change', function(e){ sendInputEvent(e.target); }, true);

    function shouldIgnoreClick(el){
      if (!el) return true;
      // Don't sync clicks on text-like inputs to avoid focus jumps; text sync handles content.
      if (isTextLike(el)) return true;
      return false;
    }

    let lastClickSig = '';
    let lastClickAt = 0;
    document.addEventListener('click', function(e){
      if (window.__mmSyncApplying) return;
      if (e.button !== 0) return;
      const t = e.target;
      if (shouldIgnoreClick(t)) return;
      const selector = cssPath(t);
      const text = (t && (t.innerText || t.textContent) || '').trim().slice(0, 80);
      const sig = [Math.round(e.clientX), Math.round(e.clientY), selector, text].join('|');
      const now = Date.now();
      if (sig === lastClickSig && (now - lastClickAt) < 350) return; // dedupe
      lastClickSig = sig;
      lastClickAt = now;
      send({
        type: 'click',
        x: e.clientX,
        y: e.clientY,
        selector: selector,
        text: text,
        tag: (t.tagName || '').toLowerCase()
      });
    }, true);
  })();`;
}

function injectSyncScript(webview) {
  if (!webview) return;
  try {
    const script = getSyncScript();
    const p = webview.executeJavaScript(script);
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch (_) {}
}

function createWebview(url, index, options = {}) {
  const webview = document.createElement('webview');
  webview.className = 'device-webview';
  webview.setAttribute('allowpopups', '');
  // Stable partition per panel slot so Yandex login session persists after app restart.
  webview.setAttribute('partition', `persist:mobile-panel-${index + 1}`);
  if (state.mode === 'mobile') {
    const d = getPanelDevice(index);
    webview.setAttribute('useragent', d.ua || MOBILE_UA);
  }
  if (options.deferLoad) {
    // Don't load about:blank: its navigate/stop events would overwrite the saved URL.
    webview.dataset.pendingSrc = url;
  } else {
    webview.dataset.loaded = '1';
    webview.src = url;
  }
  return webview;
}

function handleSyncMessage(sourceIndex, message) {
  if (!canBroadcastSync(sourceIndex)) return;
  if (typeof message !== 'string' || !message.startsWith(SYNC_PREFIX)) return;

  let payload;
  try {
    payload = JSON.parse(message.slice(SYNC_PREFIX.length));
  } catch {
    return;
  }
  if (!payload || typeof payload !== 'object') return;

  if (payload.type === 'scroll') {
    const x = Number(payload.x) || 0;
    const y = Number(payload.y) || 0;
    forEachOtherSyncWebview(sourceIndex, (wv) => {
      const js = `(function(){ window.__mmSyncApplying = true; window.scrollTo(${x}, ${y}); setTimeout(()=>{window.__mmSyncApplying=false;}, 120); })();`;
      wv.executeJavaScript(js).catch(() => {});
    });
    return;
  }

  if (payload.type === 'scrollElement') {
    const selector = typeof payload.selector === 'string' ? payload.selector : '';
    if (!selector) return;
    const top = Number(payload.top) || 0;
    const left = Number(payload.left) || 0;
    const safeSelector = JSON.stringify(selector);
    forEachOtherSyncWebview(sourceIndex, (wv) => {
      const js = `(function(){
        window.__mmSyncApplying = true;
        let el = null;
        try { el = document.querySelector(${safeSelector}); } catch(e) {}
        if (el) {
          try { if (typeof el.scrollTo === 'function') el.scrollTo({ left: ${left}, top: ${top}, behavior: 'auto' }); else { el.scrollLeft = ${left}; el.scrollTop = ${top}; } } catch(e) {}
        }
        setTimeout(()=>{ window.__mmSyncApplying = false; }, 120);
      })();`;
      wv.executeJavaScript(js).catch(() => {});
    });
    return;
  }

  if (payload.type === 'input') {
    if (!state.syncText) return;
    const selector = typeof payload.selector === 'string' ? payload.selector : '';
    if (!selector) return;
    const value = typeof payload.value === 'string' ? payload.value : (payload.value == null ? '' : String(payload.value));
    const checked = typeof payload.checked === 'boolean' ? payload.checked : null;
    const inputType = typeof payload.inputType === 'string' ? payload.inputType : '';
    const tag = typeof payload.tag === 'string' ? payload.tag : '';
    const selStart = Number.isInteger(payload.selectionStart) ? payload.selectionStart : null;
    const selEnd = Number.isInteger(payload.selectionEnd) ? payload.selectionEnd : null;
    const safeSelector = JSON.stringify(selector);
    const safeValue = JSON.stringify(value);
    const safeType = JSON.stringify(inputType);
    const safeTag = JSON.stringify(tag);
    const safeChecked = checked === null ? 'null' : (checked ? 'true' : 'false');
    const safeStart = selStart === null ? 'null' : String(selStart);
    const safeEnd = selEnd === null ? 'null' : String(selEnd);

    forEachOtherSyncWebview(sourceIndex, (wv) => {
      const js = `(function(){
        window.__mmSyncApplying = true;
        try {
          var el = null;
          try { el = document.querySelector(${safeSelector}); } catch(e) {}
          if (!el) return;
          var tag = ${safeTag};
          var inputType = ${safeType};
          var value = ${safeValue};
          var checked = ${safeChecked};
          if (tag === 'input' && (inputType === 'checkbox' || inputType === 'radio')) {
            if (checked !== null && el.checked !== checked) {
              el.checked = checked;
              el.dispatchEvent(new Event('input', { bubbles: true }));
              el.dispatchEvent(new Event('change', { bubbles: true }));
            }
          } else if (tag === 'select') {
            if (el.value !== value) {
              el.value = value;
              el.dispatchEvent(new Event('input', { bubbles: true }));
              el.dispatchEvent(new Event('change', { bubbles: true }));
            }
          } else if (el.isContentEditable) {
            if ((el.innerText || '') !== value) {
              el.focus && el.focus();
              el.innerText = value;
              try {
                var range = document.createRange();
                range.selectNodeContents(el);
                range.collapse(false);
                var sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(range);
              } catch(e) {}
              el.dispatchEvent(new Event('input', { bubbles: true }));
            }
          } else {
            if ((el.value ?? '') !== value) {
              var setter = null;
              try {
                var proto = el.tagName && el.tagName.toLowerCase() === 'textarea' ? window.HTMLTextAreaElement && window.HTMLTextAreaElement.prototype : window.HTMLInputElement && window.HTMLInputElement.prototype;
                var desc = proto && Object.getOwnPropertyDescriptor(proto, 'value');
                setter = desc && desc.set;
              } catch(e) {}
              if (setter) setter.call(el, value); else el.value = value;
              try {
                var s = ${safeStart};
                var e2 = ${safeEnd};
                if (s !== null && e2 !== null && el.setSelectionRange) el.setSelectionRange(s, e2);
              } catch(e) {}
              el.dispatchEvent(new Event('input', { bubbles: true }));
              el.dispatchEvent(new Event('change', { bubbles: true }));
            }
          }
        } finally {
          setTimeout(function(){ window.__mmSyncApplying = false; }, 30);
        }
      })();`;
      wv.executeJavaScript(js).catch(() => {});
    });
    return;
  }

  if (payload.type === 'click') {
    const x = Number(payload.x) || 0;
    const y = Number(payload.y) || 0;
    const selector = typeof payload.selector === 'string' ? payload.selector : '';
    const text = typeof payload.text === 'string' ? payload.text : '';
    const safeSelector = JSON.stringify(selector);
    const safeText = JSON.stringify(text);
    const js = `(function(){
      window.__mmSyncApplying = true;
      function visible(el){
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      }
      function fire(el){
        if(!el) return false;
        const r = el.getBoundingClientRect();
        const cx = Math.min(Math.max(0, (r.left + r.width/2)), window.innerWidth-1);
        const cy = Math.min(Math.max(0, (r.top + r.height/2)), window.innerHeight-1);
        const opts = { bubbles:true, cancelable:true, view:window, clientX:cx, clientY:cy, button:0 };
        try { el.dispatchEvent(new PointerEvent('pointerdown', Object.assign({}, opts, { pointerType:'mouse' }))); } catch(e) {}
        try { el.dispatchEvent(new MouseEvent('mousedown', opts)); } catch(e) {}
        try { el.dispatchEvent(new PointerEvent('pointerup', Object.assign({}, opts, { pointerType:'mouse' }))); } catch(e) {}
        try { el.dispatchEvent(new MouseEvent('mouseup', opts)); } catch(e) {}
        try { el.dispatchEvent(new MouseEvent('click', opts)); } catch(e) { try { el.click(); } catch(_) {} }
        return true;
      }
      let el = null;
      try { if (${safeSelector}) el = document.querySelector(${safeSelector}); } catch(e) {}
      if (el && !visible(el)) el = null;
      if (!el && ${safeText}) {
        try {
          const candidates = Array.from(document.querySelectorAll('a,button,[role="button"],input[type="submit"],[onclick]'));
          el = candidates.find(n => visible(n) && ((n.innerText||n.textContent||'').trim().slice(0,80)) === ${safeText}) || null;
        } catch(e) {}
      }
      if (!el) {
        try { el = document.elementFromPoint(${x}, ${y}); } catch(e) {}
      }
      fire(el);
      setTimeout(()=>{ window.__mmSyncApplying = false; }, 140);
    })();`;

    const sourcePanel = grid.querySelector(`.panel[data-index="${sourceIndex}"]`);
    if (sourcePanel) showClickRipple(sourcePanel, x, y);

    forEachOtherSyncWebview(sourceIndex, (wv, _idx, panel) => {
      showClickRipple(panel, x, y);
      wv.executeJavaScript(js).catch(() => {});
    });
  }
}

function broadcastNavigation(sourceIndex, url) {
  if (!url || !canBroadcastSync(sourceIndex)) return;
  forEachOtherSyncWebview(sourceIndex, (otherWv, otherIndex, otherPanel) => {
    try {
      if (otherWv.getURL() === url) return;
      const otherInput = otherPanel.querySelector('.url-input');
      if (otherInput) otherInput.value = url;
      state.panelUrls[otherIndex] = url;
      navSyncSuppressUntil.set(otherIndex, Date.now() + 1500);
      setStatus(otherPanel, 'Загрузка...');
      otherWv.loadURL(url).catch(() => {});
    } catch (_) {}
  });
}

function attachWebviewEvents(panel, webview, index) {
  const urlInput = panel.querySelector('.url-input');
  const isReady = () => webview.dataset.loaded === '1';

  let lastLoadFailed = false;
  webview.addEventListener('did-start-loading', () => {
    if (!isReady()) return;
    lastLoadFailed = false;
    setStatus(panel, 'Загрузка...');
  });
  webview.addEventListener('did-stop-loading', () => {
    if (!isReady()) return;
    try {
      const current = webview.getURL();
      if (current) {
        urlInput.value = current;
        state.panelUrls[index] = current;
        scheduleSave();
      }
    } catch (_) {}
    if (!lastLoadFailed) setStatus(panel, 'Готово');
    injectSyncScript(webview);
  });
  webview.addEventListener('dom-ready', () => {
    if (!isReady()) return;
    injectSyncScript(webview);
  });
  webview.addEventListener('did-fail-load', (e) => {
    if (!isReady() || !e.isMainFrame) return;
    if (e.errorCode === -3) return; // aborted
    lastLoadFailed = true;
    setStatus(panel, `Ошибка (${e.errorCode}): ${e.errorDescription}`);
  });
  webview.addEventListener('page-title-updated', (e) => {
    if (!isReady()) return;
    setStatus(panel, e.title ? `Готово: ${e.title}` : 'Готово');
  });
  webview.addEventListener('did-navigate', (e) => {
    if (!isReady() || !e || !e.url) return;
    urlInput.value = e.url;
    state.panelUrls[index] = e.url;
    scheduleSave();
    const suppressUntil = navSyncSuppressUntil.get(index) || 0;
    if (Date.now() < suppressUntil) return;
    navSyncSuppressUntil.set(index, Date.now() + 250);
    broadcastNavigation(index, e.url);
  });
  webview.addEventListener('did-navigate-in-page', (e) => {
    if (!isReady() || !e || !e.isMainFrame || !e.url) return;
    urlInput.value = e.url;
    state.panelUrls[index] = e.url;
    scheduleSave();
    const suppressUntil = navSyncSuppressUntil.get(index) || 0;
    if (Date.now() < suppressUntil) return;
    navSyncSuppressUntil.set(index, Date.now() + 250);
    broadcastNavigation(index, e.url);
  });
  webview.addEventListener('console-message', (e) => {
    if (!isReady()) return;
    handleSyncMessage(index, e.message);
  });
}

function recreateWebview(panel, index, url) {
  const frame = panel.querySelector('.device-frame');
  frame.querySelectorAll('webview').forEach((el) => el.remove());
  const webview = createWebview(url, index);
  frame.appendChild(webview);
  attachWebviewEvents(panel, webview, index);
  return webview;
}

function navigatePanel(panel, index, url, options = {}) {
  const nextUrl = toNavigableUrlOrSearch(url);
  state.panelUrls[index] = nextUrl;
  const urlInput = panel.querySelector('.url-input');
  urlInput.value = nextUrl;
  setStatus(panel, 'Загрузка...');

  let webview = panel.querySelector('.device-webview');
  if (!webview) {
    webview = recreateWebview(panel, index, nextUrl);
  } else {
    webview.dataset.loaded = '1';
    webview.dataset.pendingSrc = nextUrl;
    webview.loadURL(nextUrl).catch(() => {
      recreateWebview(panel, index, nextUrl);
    });
  }

  // Suppress this panel's own did-navigate event so it doesn't broadcast twice.
  navSyncSuppressUntil.set(index, Date.now() + 1500);
  if (!options.fromSync) broadcastNavigation(index, nextUrl);

  scheduleSave();
}

function ensurePanelArraysLength() {
  state.panelUrls = Array.from({ length: state.panelCount }, (_, i) => normalizeUrl(state.panelUrls[i] || state.globalUrl));
  state.panelLabels = Array.from({ length: state.panelCount }, (_, i) => {
    const v = state.panelLabels && typeof state.panelLabels[i] === 'string' ? state.panelLabels[i] : '';
    return v.slice(0, 60);
  });
  state.panelSyncEnabled = Array.from({ length: state.panelCount }, (_, i) => state.panelSyncEnabled?.[i] !== false);
  state.panelDevices = Array.from({ length: state.panelCount }, (_, i) => {
    const v = state.panelDevices && state.panelDevices[i];
    return (typeof v === 'string' && PRESETS[v]) ? v : deviceProfileForIndex(i).key;
  });
}

function applySizeToPanel(panel, index) {
  const frame = panel.querySelector('.device-frame');
  const shell = panel.querySelector('.phone-shell');
  const { width, height } = getEffectiveSizeForPanel(index);
  frame.style.width = width + 'px';
  frame.style.height = height + 'px';
  if (shell) {
    // .phone-shell has 10px border + 10px padding on each side when the frame
    // is on: add 40px so the webview viewport stays exactly `width` px.
    shell.style.width = (width + (state.phoneFrame ? 40 : 0)) + 'px';
  }
}

function createPanel(index, options = {}) {
  const fragment = template.content.cloneNode(true);
  const panel = fragment.querySelector('.panel');
  panel.dataset.index = String(index);

  const indexEl = panel.querySelector('.panel-index');
  const urlInput = panel.querySelector('.url-input');
  const labelInput = panel.querySelector('.panel-label-input');
  const syncToggle = panel.querySelector('.panel-sync-toggle');
  const deviceSelect = panel.querySelector('.panel-device-select');

  indexEl.textContent = String(index + 1);

  const initialUrl = normalizeUrl(state.panelUrls[index] || state.globalUrl);
  state.panelUrls[index] = initialUrl;
  urlInput.value = initialUrl;

  labelInput.value = state.panelLabels[index] || '';
  labelInput.addEventListener('input', () => {
    state.panelLabels[index] = labelInput.value.slice(0, 60);
    scheduleSave();
  });

  if (syncToggle) {
    syncToggle.checked = isPanelSyncEnabled(index);
    syncToggle.addEventListener('change', () => {
      state.panelSyncEnabled[index] = Boolean(syncToggle.checked);
      updatePanelSyncVisual(panel, index);
      saveStateNow();
      showSaveHint(state.panelSyncEnabled[index] ? `Экран ${index + 1}: синхронизация включена` : `Экран ${index + 1}: синхронизация выключена`);
    });
  }

  if (deviceSelect) {
    deviceSelect.innerHTML = '';
    DEVICE_PROFILES.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.key;
      opt.textContent = p.label;
      deviceSelect.appendChild(opt);
    });
    deviceSelect.value = state.panelDevices[index] || deviceProfileForIndex(index).key;
    deviceSelect.disabled = !state.perPanelDevice || state.mode === 'desktop';
    deviceSelect.addEventListener('change', () => {
      state.panelDevices[index] = deviceSelect.value;
      saveStateNow();
      renderPanels();
      showSaveHint(`Экран ${index + 1}: профиль ${PRESETS[deviceSelect.value]?.label || deviceSelect.value}`);
    });
  }

  applySizeToPanel(panel, index);

  const meta = panel.querySelector('.panel-device-meta');
  if (meta) {
    const d = getPanelDevice(index);
    meta.textContent = state.mode === 'mobile'
      ? `Профиль: ${d.label || 'телефон'} (размер общий)`
      : 'Режим: десктоп';
  }

  const webview = createWebview(initialUrl, index, options);
  panel.querySelector('.device-frame').appendChild(webview);
  attachWebviewEvents(panel, webview, index);
  updatePanelSyncVisual(panel, index);

  panel.querySelectorAll('[data-action="go"]').forEach((btn) => btn.addEventListener('click', () => navigatePanel(panel, index, urlInput.value)));
  urlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') navigatePanel(panel, index, urlInput.value);
  });
  panel.querySelectorAll('[data-action="back"]').forEach((btn) => btn.addEventListener('click', () => {
    const wv = panel.querySelector('.device-webview');
    try { if (wv && wv.canGoBack()) wv.goBack(); } catch (_) {}
    if (canBroadcastSync(index)) {
      forEachOtherSyncWebview(index, (other) => { try { if (other.canGoBack()) other.goBack(); } catch (_) {} });
    }
  }));
  panel.querySelectorAll('[data-action="forward"]').forEach((btn) => btn.addEventListener('click', () => {
    const wv = panel.querySelector('.device-webview');
    try { if (wv && wv.canGoForward()) wv.goForward(); } catch (_) {}
    if (canBroadcastSync(index)) {
      forEachOtherSyncWebview(index, (other) => { try { if (other.canGoForward()) other.goForward(); } catch (_) {} });
    }
  }));
  panel.querySelectorAll('[data-action="reload"]').forEach((btn) => btn.addEventListener('click', () => {
    const wv = panel.querySelector('.device-webview');
    if (wv) wv.reload();
    if (canBroadcastSync(index)) {
      forEachOtherSyncWebview(index, (other) => { try { other.reload(); } catch (_) {} });
    }
  }));
  panel.querySelectorAll('[data-action="home"]').forEach((btn) => btn.addEventListener('click', () => {
    navigatePanel(panel, index, state.globalUrl || DEFAULTS.globalUrl);
  }));

  return panel;
}

function renderPanels() {
  ensurePanelArraysLength();
  grid.innerHTML = '';
  const frag = document.createDocumentFragment();
  const defer = state.panelCount > 1;
  for (let i = 0; i < state.panelCount; i++) {
    frag.appendChild(createPanel(i, { deferLoad: defer && i > 0 }));
  }
  grid.appendChild(frag);
  refreshAllPanelSyncVisuals();
  if (!defer) return;
  // Load panels gradually to reduce freezes when many webviews start at once.
  const panels = Array.from(grid.querySelectorAll('.panel')).slice(1);
  let i = 0;
  const batchSize = state.panelCount > 12 ? 2 : 3;
  const step = () => {
    const slice = panels.slice(i, i + batchSize);
    if (!slice.length) return;
    slice.forEach((panel) => {
      const index = Number(panel.dataset.index);
      const wv = panel.querySelector('.device-webview');
      const target = toNavigableUrlOrSearch(
        wv.dataset.pendingSrc || state.panelUrls[index] || state.globalUrl || DEFAULTS.globalUrl
      );
      state.panelUrls[index] = target;
      if (!wv) return;
      try {
        if (wv.dataset.loaded !== '1') {
          wv.dataset.loaded = '1';
          wv.src = target;
        }
      } catch (_) {
        try { wv.loadURL(target); } catch (_) {}
      }
    });
    i += batchSize;
    if (i < panels.length) setTimeout(step, 250);
  };
  setTimeout(step, 150);
}

function applyLayout() {
  readLayoutFromControls();
  ensurePanelArraysLength();
  applyPhoneFrameMode();
  applyUiScale();
  renderPanels(); // rebuilds webviews so mode/size/count/orientation changes apply reliably
  saveStateNow();
  showSaveHint(state.syncControl ? 'Применено (синхронное управление включено)' : 'Применено');
}

function applyGlobalUrl() {
  state.globalUrl = toNavigableUrlOrSearch(globalUrlInput.value);
  globalUrlInput.value = state.globalUrl;
  const panels = Array.from(grid.querySelectorAll('.panel'));
  panels.forEach((panel, index) => {
    const nextUrl = state.globalUrl;
    state.panelUrls[index] = nextUrl;
    navSyncSuppressUntil.set(index, Date.now() + 1500);
    const input = panel.querySelector('.url-input');
    if (input) input.value = nextUrl;
    const wv = panel.querySelector('.device-webview');
    setStatus(panel, 'Загрузка...');
    if (wv) {
      wv.dataset.loaded = '1';
      wv.dataset.pendingSrc = nextUrl;
      wv.loadURL(nextUrl).catch(() => recreateWebview(panel, index, nextUrl));
    } else {
      recreateWebview(panel, index, nextUrl);
    }
  });
  saveStateNow();
  showSaveHint('Адрес применён ко всем');
}

function reloadAll() {
  grid.querySelectorAll('.device-webview').forEach((wv) => {
    try { wv.reload(); } catch (_) {}
  });
}

function resetPanels() {
  state.panelUrls = Array.from({ length: state.panelCount }, () => normalizeUrl(state.globalUrl));
  renderPanels();
  saveStateNow();
  showSaveHint('Панели сброшены');
}

function onPresetChange() {
  const preset = devicePresetSelect.value;
  state.preset = preset;
  if (preset !== 'custom' && PRESETS[preset]) {
    panelWidthInput.value = String(PRESETS[preset].width);
    panelHeightInput.value = String(PRESETS[preset].height);
  }
}

function prepareYandexAccounts() {
  // Pre-fill panels for separate logins. Each panel keeps its own session/partition.
  readLayoutFromControls();
  ensurePanelArraysLength();
  const target = toNavigableUrlOrSearch(globalUrlInput.value || state.globalUrl || DEFAULTS.globalUrl);
  state.globalUrl = target;
  globalUrlInput.value = target;
  state.panelUrls = Array.from({ length: state.panelCount }, () => target);
  state.panelLabels = Array.from({ length: state.panelCount }, (_, i) => state.panelLabels[i] || `Аккаунт ${i + 1}`);
  renderPanels();
  saveStateNow();
  showSaveHint('Экраны подготовлены для входа в аккаунты');
}

function renderQuickLinks() {
  const list = document.getElementById('quickLinksList');
  if (!list) return;
  list.innerHTML = '';
  (state.quickLinks || []).forEach((item, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'quick-link-wrap';

    const btn = document.createElement('button');
    btn.className = 'btn tiny';
    btn.type = 'button';
    btn.textContent = item.name || item.url;
    btn.title = item.url;
    btn.addEventListener('click', () => {
      globalUrlInput.value = item.url;
      applyGlobalUrl();
    });

    const del = document.createElement('button');
    del.className = 'quick-link-del';
    del.type = 'button';
    del.textContent = '×';
    del.title = 'Удалить ссылку';
    del.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.quickLinks = (state.quickLinks || []).filter((_, i) => i !== idx);
      renderQuickLinks();
      saveStateNow();
      showSaveHint('Быстрая ссылка удалена');
    });

    wrap.appendChild(btn);
    wrap.appendChild(del);
    list.appendChild(wrap);
  });
}

function addQuickLinkFromInputs() {
  const nameInput = document.getElementById('quickLinkNameInput');
  const urlInput = document.getElementById('quickLinkUrlInput');
  const name = String(nameInput?.value || '').trim().slice(0, 30);
  const urlRaw = String(urlInput?.value || '').trim();
  if (!name) {
    showSaveHint('Введите название ссылки');
    nameInput?.focus();
    return;
  }
  if (!urlRaw) {
    showSaveHint('Введите ссылку или запрос');
    urlInput?.focus();
    return;
  }
  const url = toNavigableUrlOrSearch(urlRaw);
  state.quickLinks = Array.isArray(state.quickLinks) ? state.quickLinks : [];
  if (state.quickLinks.length >= 20) {
    showSaveHint('Максимум 20 быстрых ссылок — удалите одну');
    return;
  }
  state.quickLinks.push({ name, url });
  if (nameInput) nameInput.value = '';
  if (urlInput) urlInput.value = '';
  renderQuickLinks();
  saveStateNow();
  showSaveHint('Быстрая ссылка добавлена');
}

function bindQuickLinks() {
  renderQuickLinks();
  const addBtn = document.getElementById('addQuickLinkBtn');
  if (addBtn) addBtn.addEventListener('click', addQuickLinkFromInputs);
  ['quickLinkNameInput', 'quickLinkUrlInput'].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.addEventListener('keydown', (e) => { if (e.key === 'Enter') addQuickLinkFromInputs(); });
  });

  const prepareBtn = document.getElementById('prepareAccountsBtn');
  if (prepareBtn) prepareBtn.addEventListener('click', prepareYandexAccounts);
}

function bindEvents() {
  applyLayoutBtn.addEventListener('click', applyLayout);
  applyAllBtn.addEventListener('click', applyGlobalUrl);
  reloadAllBtn.addEventListener('click', reloadAll);
  resetPanelsBtn.addEventListener('click', resetPanels);
  devicePresetSelect.addEventListener('change', onPresetChange);

  syncControlInput.addEventListener('change', () => {
    state.syncControl = Boolean(syncControlInput.checked);
    document.body.classList.toggle('sync-mode', state.syncControl);
    saveStateNow();
    showSaveHint(state.syncControl ? 'Синхронное управление включено' : 'Синхронное управление выключено');
  });

  if (syncTextInput) {
    syncTextInput.addEventListener('change', () => {
      state.syncText = Boolean(syncTextInput.checked);
      saveStateNow();
      showSaveHint(state.syncText ? 'Синхронизация текста включена' : 'Синхронизация текста выключена');
    });
  }

  phoneFrameToggle.addEventListener('change', () => {
    state.phoneFrame = Boolean(phoneFrameToggle.checked);
    applyPhoneFrameMode();
    // Re-render to recalc shell widths cleanly
    renderPanels();
    saveStateNow();
    showSaveHint(state.phoneFrame ? 'Рамка телефона включена' : 'Рамка телефона выключена');
  });

  uiScaleInput.addEventListener('change', () => {
    state.uiScale = clamp(Number(uiScaleInput.value) || DEFAULTS.uiScale, 40, 120);
    uiScaleInput.value = String(state.uiScale);
    applyUiScale();
    saveStateNow();
    showSaveHint(`Масштаб: ${state.uiScale}%`);
  });

  hideTopbarBtn.addEventListener('click', () => setTopbarHidden(true));
  showTopbarFloatingBtn.addEventListener('click', () => setTopbarHidden(false));
  if (syncSelectAllBtn) syncSelectAllBtn.addEventListener('click', () => setAllPanelSync(true));
  if (syncSelectNoneBtn) syncSelectNoneBtn.addEventListener('click', () => setAllPanelSync(false));

  panelCountInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyLayout(); });
  panelCountInput.addEventListener('input', updatePanelRecommendation);
  panelCountInput.addEventListener('change', updatePanelRecommendation);
  const applyRecommendedBtn = document.getElementById('applyRecommendedCount');
  if (applyRecommendedBtn) {
    applyRecommendedBtn.addEventListener('click', () => {
      const { recommended } = getRecommendedPanelCount();
      panelCountInput.value = String(recommended);
      updatePanelRecommendation();
      applyLayout();
    });
  }

  const perPanelDeviceToggle = document.getElementById('perPanelDevice');
  if (perPanelDeviceToggle) {
    perPanelDeviceToggle.addEventListener('change', () => {
      state.perPanelDevice = Boolean(perPanelDeviceToggle.checked);
      saveStateNow();
      renderPanels();
      showSaveHint(state.perPanelDevice ? 'Разные профили устройств включены (размер общий)' : 'Одинаковый профиль для всех экранов');
    });
  }
  [panelWidthInput, panelHeightInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (devicePresetSelect.value !== 'custom') devicePresetSelect.value = 'custom';
    });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyLayout(); });
  });
  uiScaleInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyLayout(); });
  globalUrlInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') applyGlobalUrl(); });

  // Save manual URL edits in panel inputs (without forcing navigation).
  grid.addEventListener('change', (e) => {
    const input = e.target.closest('.url-input');
    if (!input) return;
    const panel = e.target.closest('.panel');
    if (!panel) return;
    const index = Number(panel.dataset.index);
    if (!Number.isNaN(index) && index >= 0) {
      state.panelUrls[index] = toNavigableUrlOrSearch(input.value);
      input.value = state.panelUrls[index];
      scheduleSave();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyB') {
      e.preventDefault();
      toggleTopbarHotkey();
    }
  });

  if (window.appSystem && typeof window.appSystem.onToggleTopbar === 'function') {
    window.appSystem.onToggleTopbar(toggleTopbarHotkey);
  }
  window.addEventListener('resize', applyUiScale);
  const topbar = document.getElementById('topbar');
  if (topbar && typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => applyUiScale()).observe(topbar);
  }

  window.addEventListener('beforeunload', () => {
    try { saveStateNow(); } catch (_) {}
  });
}

function updatePhoneTimes() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const text = `${hh}:${mm}`;
  document.querySelectorAll('.phone-time').forEach((el) => { el.textContent = text; });
}

function setAllPanelSync(enabled) {
  ensurePanelArraysLength();
  state.panelSyncEnabled = Array.from({ length: state.panelCount }, () => Boolean(enabled));
  refreshAllPanelSyncVisuals();
  saveStateNow();
  showSaveHint(enabled ? 'Синхронизация включена для всех экранов' : 'Синхронизация выключена для всех экранов');
}

function init() {
  syncControlsFromState();
  applyTopbarVisibility();
  applyPhoneFrameMode();
  applyUiScale();
  document.body.classList.toggle('sync-mode', Boolean(state.syncControl));
  bindQuickLinks();
  bindEvents();
  renderPanels();
  updatePanelRecommendation();
  updatePhoneTimes();
  window.setInterval(updatePhoneTimes, 30000);
  window.setInterval(updatePanelRecommendation, 5000);
  window.addEventListener('focus', updatePanelRecommendation);
  saveStateNow();
}

init();
