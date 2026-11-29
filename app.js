let language = 'vi';
const UI_EN = {
  'GuardDog AI Cam':'GuardDog AI Cam', '📷 GuardDog AI Cam':'📷 GuardDog AI Cam',
  'Biến điện thoại cũ thành vệ sĩ AI gác cửa 24/7':'Turn your old phone into a 24/7 AI-powered door guard', 'Chưa bật':'Not started',
  '▶ Bật camera':'▶ Start Camera', '▶ Bật camera (chỉ chuyển động)':'▶ Start camera (motion only)', '⏳ Đang tải AI...':'⏳ Loading AI...', 'Đang tải AI...':'Loading AI...', '⚠ Chưa có AI':'⚠ AI unavailable', '■ Dừng':'■ Stop',
  'Mô hình AI đang tải lần đầu. Thời gian phụ thuộc vào mạng.':'The AI model is loading for the first time. Time depends on your connection.',
  'Tiếp tục không dùng AI':'Continue without AI',
  'Chế độ này chỉ phát hiện chuyển động, không nhận diện người. Bóng đổ, ánh sáng hoặc TV cũng có thể kích hoạt cảnh báo.':'This mode detects motion only; it does not recognize people. Shadows, lighting changes, or TVs may also trigger alerts.',
  'Đã chọn chế độ phát hiện chuyển động.':'Motion-detection mode selected.',
  'Đang ở chế độ không AI':'Motion-only mode',
  '🔄 Thử tải AI lại':'🔄 Retry AI',
  '🔄 Trước/Sau':'🔄 Front/Back', '🌑 Màn hình đen':'🌑 Black Screen', '🔄 Tải lại':'🔄 Reload',
  'Chọn camera cụ thể (camera thường, góc rộng, zoom)':'Select a camera (main, wide-angle, zoom)', 'Mặc định':'Default',
  'Lật ngang hình (tự bật với camera trước)':'Mirror image (automatic for front camera)',
  'Tự chuyển sang màn hình đen sau 30 giây không chạm':'Switch to black screen after 30 seconds of inactivity',
  '🔋 Tiết kiệm pin: TẮT':'🔋 Battery saver: OFF', '🔋 Tiết kiệm pin: BẬT':'🔋 Battery saver: ON',
  'Giảm số khung hình camera và kiểm tra thưa hơn. Báo có thể trễ thêm khoảng nửa giây đến một giây.':'Reduces camera frame rate and checks less often. Alerts may be delayed by about 0.5 to 1 second.',
  'Vùng giám sát':'Monitoring Zones', '➕ Vẽ vùng canh':'➕ Draw monitoring zone', '🚫 Vẽ vùng bỏ qua':'🚫 Draw exclusion zone',
  '↩ Xóa vùng cuối':'↩ Undo last zone', '🗑 Xóa hết':'🗑 Clear all',
  'Bật camera, bấm một nút vẽ rồi kéo ngón tay trên hình để khoanh vùng. Có vùng canh (xanh) thì chỉ canh trong vùng đó. Vùng bỏ qua (đỏ) dùng cho TV, gương, đường đi ngoài cổng.':'Turn on the camera, choose a drawing mode, then drag on the image to mark an area. If a green monitoring zone exists, only that area is monitored. Use red exclusion zones for TVs, mirrors, or areas outside the gate.',
  '🎯 Phát hiện':'🎯 Detection', '🔓 Tích để chỉnh phần Phát hiện (bỏ tích là khóa)':'🔓 Check to edit Detection settings (uncheck to lock)',
  'Chỉ báo khi là NGƯỜI':'Alert only when a PERSON is detected', 'Độ tin cậy nhận diện người: từ':'Person detection confidence: at least', '% trở lên mới báo':'% to alert',
  'Độ nhạy chuyển động:':'Motion sensitivity:', '% pixel thay đổi (càng nhỏ càng nhạy)':'% changed pixels (lower is more sensitive)',
  'Thời gian chờ giữa 2 lần báo:':'Alert cooldown:', 'giây':'seconds',
  '🔔 Âm thanh & cảnh báo':'🔔 Sound & Alerts', '🔓 Tích để chỉnh phần Âm thanh & cảnh báo (bỏ tích là khóa)':'🔓 Check to edit Sound & Alerts (uncheck to lock)',
  '🔊 Âm thanh: BẬT':'🔊 Sound: ON', '🔇 Âm thanh: TẮT':'🔇 Sound: OFF', 'Âm lượng:':'Volume:', 'Kiểu âm báo':'Alert sound',
  'Giọng nói: "Kính chào quý khách"':'Voice: “Welcome” (Vietnamese)', 'Còi báo trộm xâm nhập':'Intruder alarm siren',
  'Chuông cổng':'Doorbell', 'Chuông nhắc nhở':'Reminder chime', 'Chuông tin nhắn ting ting':'Message chime', '🔊 Thử âm báo':'🔊 Test alert sound',
  'Không phát được giọng nói trên máy này, app dùng chuông thay.':'Speech is unavailable on this device; a chime will be used instead.',
  'Rung khi phát hiện':'Vibrate on detection',
  'Cài đặt ảnh chụp':'Snapshot settings', 'Ảnh đã chụp':'Captured photos', 'Chạm vào ảnh để tải về':'Tap a photo to download', '🔓 Tích để chỉnh phần Ảnh chụp (bỏ tích là khóa)':'🔓 Check to edit Snapshots (uncheck to lock)',
  'Số ảnh giữ lại:':'Snapshots to keep:', '(ảnh cũ nhất bị đè khi vượt)':'(oldest are removed when the limit is exceeded)',
  '⚙ Khác':'⚙ Other', 'Thông tin ứng dụng':'App information',
  'Ứng dụng: GuardDog AI Cam':'App: GuardDog AI Cam',
  'Tác giả: Chưa cập nhật':'Author: Not provided', 'Mẹo: cắm sạc, đặt máy cố định, giữ màn hình sáng. Trang cần chạy trên HTTPS. Cài đặt và vùng giám sát được tự lưu trên máy này.':'Tip: plug in the device, keep it steady, and keep the screen on. This page requires HTTPS. Settings and monitoring zones are saved on this device.',
  '♻ Đặt lại toàn bộ cài đặt':'♻ Reset all settings', 'Xóa mọi cài đặt và vùng giám sát đã lưu rồi tải lại trang. Ảnh chụp đang hiện trên trang cũng mất.':'Deletes saved settings and monitoring zones, then reloads the page. Visible snapshots will also be lost.',
  'Đang giám sát':'Monitoring', 'Chạm vào màn hình để thoát':'Tap the screen to exit', 'Giảm':'Decrease', 'Tăng':'Increase',
  'Giao diện sáng hoặc tối':'Light or dark theme', 'Chế độ tiết kiệm pin':'Battery saver', 'Bật/tắt âm thanh':'Toggle sound',
  '⚠ Có chuyển động':'⚠ Motion detected', 'Có chuyển động':'Motion detected', 'Có người nhưng nằm ngoài vùng giám sát':'Person detected outside the monitoring zone',
  'Có chuyển động, không phải người':'Motion detected, but no person', 'Đã dừng':'Stopped', 'Đang giám sát...':'Monitoring...',
  'Đang tải mô hình AI... (cần mạng)':'Loading AI model... (internet required)', 'Đã sẵn sàng. Bấm Bật camera':'Ready. Tap Start Camera',
  'Hãy bật camera trước khi vẽ vùng':'Turn on the camera before drawing a zone', 'Báo lần cuối:':'Last alert:',
  'Không tải được app.js. Kiểm tra đã upload đúng tên file chưa.':'Could not load app.js. Check that the file was uploaded with the correct name.'
};
Object.assign(UI_EN, {
  'Chưa tải được thư viện AI. Bạn vẫn có thể bấm nút chạy chế độ chỉ phát hiện chuyển động, hoặc kết nối mạng rồi thử lại.':'The AI library could not be loaded. You can still start in motion-only mode, or connect to the internet and try again.',
  'Chưa tải được AI. Bạn có thể bỏ tích "Chỉ báo khi là NGƯỜI" để dùng phát hiện chuyển động, hoặc kết nối mạng rồi bật lại để thử.':'AI could not be loaded. Uncheck "Alert only when a PERSON is detected" to use motion detection, or reconnect and turn it back on to retry.',
  'Đang giám sát chuyển động (AI chưa sẵn sàng)':'Monitoring motion only (AI unavailable)',
  'Xóa toàn bộ cài đặt và vùng giám sát đã lưu?':'Delete all saved settings and monitoring zones?',
  'Tải lại trang sẽ xóa các ảnh chụp đang hiển thị. Tiếp tục?':'Reloading will clear the snapshots currently shown. Continue?',
  'Thiếu file sounds.js nên không có âm báo. Hãy upload đủ 3 file.':'sounds.js is missing, so alerts have no sound. Upload all three files.',
  'Rung (thiết bị/trình duyệt này không hỗ trợ, iPhone không có)':'Vibration (not supported by this device/browser; unavailable on iPhone)',
  'CANH':'MONITOR', 'BỎ QUA':'IGNORE', 'Chọn ngôn ngữ':'Choose language', 'Tiếng Việt':'Vietnamese'
});
const UI_VI = Object.fromEntries(Object.entries(UI_EN).map(([vi, en]) => [en, vi]));
function translateText(value) {
  if (typeof value !== 'string') return value;
  const dict = language === 'en' ? UI_EN : UI_VI;
  if (dict[value]) return dict[value];
  const patterns = language === 'en' ? [
    [/^Yên tĩnh \((.*)\)$/, 'Quiet ($1)'], [/^Thấy người (\d+)% \(dưới ngưỡng (\d+)%\)$/, 'Person detected at $1% (below the $2% threshold)'],
    [/^Phát hiện NGƯỜI \((\d+)%\)$/, 'PERSON detected ($1%)'], [/^⚠ Phát hiện NGƯỜI \((\d+)%\)$/, '⚠ PERSON detected ($1%)'],
    [/^Lỗi nhận diện: (.*)$/, 'Detection error: $1'], [/^Lỗi chụp ảnh: (.*)$/, 'Snapshot error: $1'],
    [/^Không mở được camera: (.*)$/, 'Could not open camera: $1'], [/^Lỗi: (.*) \(dòng (\d+)\)$/, 'Error: $1 (line $2)'],
    [/^Lỗi: (.*)$/, 'Error: $1'], [/^Camera (\d+)$/, 'Camera $1'], [/^Báo lần cuối: (.*)$/, 'Last alert: $1']
  ] : [
    [/^Quiet \((.*)\)$/, 'Yên tĩnh ($1)'], [/^Person detected at (\d+)% \(below the (\d+)% threshold\)$/, 'Thấy người $1% (dưới ngưỡng $2%)'],
    [/^PERSON detected \((\d+)%\)$/, 'Phát hiện NGƯỜI ($1%)'], [/^⚠ PERSON detected \((\d+)%\)$/, '⚠ Phát hiện NGƯỜI ($1%)'],
    [/^Detection error: (.*)$/, 'Lỗi nhận diện: $1'], [/^Snapshot error: (.*)$/, 'Lỗi chụp ảnh: $1'],
    [/^Could not open camera: (.*)$/, 'Không mở được camera: $1'], [/^Error: (.*) \(line (\d+)\)$/, 'Lỗi: $1 (dòng $2)'],
    [/^Error: (.*)$/, 'Lỗi: $1'], [/^Camera (\d+)$/, 'Camera $1'], [/^Last alert: (.*)$/, 'Báo lần cuối: $1']
  ];
  for (const [pattern, replacement] of patterns) if (pattern.test(value)) return value.replace(pattern, replacement);
  return value;
}
let lastStatusText = 'Chưa bật';
function applyLanguage() {
  document.documentElement.lang = language;
  document.title = translateText('GuardDog AI Cam');
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const raw = node.nodeValue, core = raw.trim();
    if (core) node.nodeValue = raw.slice(0, raw.indexOf(core)) + translateText(core) + raw.slice(raw.indexOf(core) + core.length);
  }
  for (const el of document.querySelectorAll('[aria-label], [title], [placeholder]')) {
    for (const attr of ['aria-label', 'title', 'placeholder']) if (el.hasAttribute(attr)) el.setAttribute(attr, translateText(el.getAttribute(attr)));
  }

  const viButton = document.getElementById('btnLangVi'), enButton = document.getElementById('btnLangEn');
  if (viButton) { viButton.classList.toggle('active', language === 'vi'); viButton.setAttribute('aria-pressed', String(language === 'vi')); }
  if (enButton) { enButton.classList.toggle('active', language === 'en'); enButton.setAttribute('aria-pressed', String(language === 'en')); }
  if (typeof statusEl !== 'undefined' && statusEl) { statusEl.textContent = translateText(lastStatusText); $('stext').textContent = translateText(lastStatusText); }
  if (typeof renderLastAlertTime === 'function') renderLastAlertTime();
  if (typeof updateStartButton === 'function') updateStartButton();
  if (typeof setMute === 'function') setMute(muted);
  if (typeof setEco === 'function') setEco(eco);
}
// Hiện lỗi JavaScript (nếu có) ngay trên khung trạng thái để dễ biết nguyên nhân trên từng máy
window.addEventListener('error', e => {
  const s = document.getElementById('status');
  if (s) { s.textContent = translateText('Lỗi: ' + e.message + ' (dòng ' + e.lineno + ')'); s.style.color = '#ff4d4d'; }
});
window.addEventListener('unhandledrejection', e => {
  const s = document.getElementById('status');
  if (s) { s.textContent = translateText('Lỗi: ' + ((e.reason && e.reason.message) || e.reason)); s.style.color = '#ff4d4d'; }
});
const $ = id => document.getElementById(id);
const video = $('video'), box = $('box'), statusEl = $('status'), stage = $('stage');
const W = 320, H = 240;
const small = document.createElement('canvas'); small.width = W; small.height = H;
const sctx = small.getContext('2d', { willReadFrequently: true });

let stream = null, timer = null, prev = null, facing = 'environment';
let model = null, loadingModel = false, detecting = false;
let lastAlert = 0, wakeLock = null, audioCtx = null;

function renderLastAlertTime() {
  const el = $('slast');
  if (!el || !lastAlert) return;
  const locale = language === 'en' ? 'en-US' : 'vi-VN';
  el.textContent = translateText('Báo lần cuối:') + ' ' + new Date(lastAlert).toLocaleTimeString(locale);
}

$('sens').oninput = e => $('vSens').textContent = Number(e.target.value).toFixed(1);
$('cool').oninput = e => $('vCool').textContent = e.target.value;
$('conf').oninput = e => $('vConf').textContent = e.target.value;

let lastStatusKey = '';
function setStatus(t, color) {
  const key = t + '|' + color;
  if (key === lastStatusKey) return;
  lastStatusKey = key; lastStatusText = t;
  const shown = translateText(t);
  statusEl.textContent = shown; statusEl.style.color = color || '#fff';
  $('stext').textContent = shown;
  $('sdot').style.background = color === '#ff4d4d' || color === '#ffb84d' ? color : '#1d5c35';
}

let modelError = '';

// Nếu AI chưa sẵn sàng, cho phép người dùng chọn chạy chế độ chuyển động.
function updateStartButton() {
  const needsAi = $('chkPerson').checked && !model;
  const fallback = needsAi && !!modelError;
  const b = $('btnStart');
  b.disabled = needsAi && !fallback;
  b.textContent = translateText(fallback ? '▶ Bật camera (chỉ chuyển động)' : needsAi ? '⏳ Đang tải AI...' : '▶ Bật camera');
  $('motionOnlyModeLabel').style.display = $('chkPerson').checked ? 'none' : 'block';
$('btnRetryAi').style.display = $('chkPerson').checked ? 'none' : 'block';
}

function setAiLoadingScreen(show) {
  const screen = $('aiLoading');
  if (!screen) return;
  screen.classList.toggle('show', show);
  screen.setAttribute('aria-hidden', String(!show));
}

let aiLibrariesPromise = null;
function loadExternalScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => { script.remove(); reject(new Error('AI library download failed')); };
    document.head.appendChild(script);
  });
}

async function ensureAiLibraries() {
  if (window.cocoSsd) return;
  if (!aiLibrariesPromise) {
    aiLibrariesPromise = (async () => {
      if (!window.tf) await loadExternalScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
      if (!window.cocoSsd) await loadExternalScript('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js');
    })().catch(e => { aiLibrariesPromise = null; throw e; });
  }
  return aiLibrariesPromise;
}

async function loadModel() {
  if (model || loadingModel || modelError) return;
  modelError = '';
  loadingModel = true; updateStartButton(); setAiLoadingScreen(true);
  setStatus('Đang tải mô hình AI... (cần mạng)', '#ffb84d');
  try {
    await ensureAiLibraries();
    model = await window.cocoSsd.load({ base: 'lite_mobilenet_v2' });
    if ($('chkPerson').checked) setStatus(stream ? 'Đang giám sát...' : 'Đã sẵn sàng. Bấm Bật camera', '#35c46a');
  } catch (e) {
    modelError = 'Chưa tải được AI. Bạn có thể bỏ tích "Chỉ báo khi là NGƯỜI" để dùng phát hiện chuyển động, hoặc kết nối mạng rồi bật lại để thử.';
    if ($('chkPerson').checked) setStatus(modelError, '#ffb84d');
  } finally {
    loadingModel = false;
    setAiLoadingScreen(false);
    updateStartButton();
  }
}

function createAudioContextIfNeeded() {
  if (audioCtx) return audioCtx;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  try {
    audioCtx = new AudioContextClass();
  } catch (e) { audioCtx = null; }
  return audioCtx;
}

let audioTypeOverride = null;   // chỉ đặt giá trị khi chạy thử #debug
function setPlaybackAudioSession() {
  try { if (navigator.audioSession && 'type' in navigator.audioSession) navigator.audioSession.type = audioTypeOverride || 'playback'; } catch (e) {}
}

async function recoverAudioOutput(restartRunning = false) {
  setPlaybackAudioSession();
  if (!audioCtx || audioCtx.state === 'closed') return;
  try {
    if (audioCtx.state === 'interrupted') {
      try { await audioCtx.suspend(); } catch (e) {}
      try { await audioCtx.resume(); } catch (e) {}
    } else if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    } else if (restartRunning && audioCtx.state === 'running') {
      await audioCtx.suspend();
      await audioCtx.resume();
    }
  } catch (e) {}
}

async function prepareAudioOutput() {
  setPlaybackAudioSession();
  createAudioContextIfNeeded();
  await recoverAudioOutput();
}

function resetCameraState() {
  clearInterval(timer);
  timer = null;
  if (stream) stream.getTracks().forEach(track => { try { track.stop(); } catch (e) {} });
  stream = null;
  try { video.pause(); } catch (e) {}
  video.srcObject = null;
  video.style.visibility = '';
  stage.classList.remove('camera-on');
  prev = null;
  if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
  box.style.display = 'none';
  stage.classList.remove('alert');
  $('btnStart').style.display = '';
  $('btnStop').style.display = 'none';
  updateStartButton();
}

async function start() {
  const motionOnlyFallback = $('chkPerson').checked && !model && !!modelError;
  resetCameraState();
  try {
    // Khởi tạo/đánh thức bộ phát trong thao tác chạm, trước khi mở camera.
    unlockSoundEls();   // phải chạy trước mọi await để còn nằm trong thao tác chạm
    if ($('sndStyle').value === 'welcome' && !SOUNDS.welcome) unlockSpeech();
    await prepareAudioOutput();
    const vc = { width: { ideal: 1280 }, height: { ideal: 720 } };
    if (deviceId) vc.deviceId = { exact: deviceId }; else vc.facingMode = facing;
    if (eco) vc.frameRate = { ideal: 10 };      // tiết kiệm pin: khoảng 10 khung hình/giây
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: vc, audio: false });
    } catch (e1) {
      if (!vc.frameRate) throw e1;
      delete vc.frameRate;                       // máy không nhận giới hạn khung hình: mở lại bình thường
      stream = await navigator.mediaDevices.getUserMedia({ video: vc, audio: false });
    }
    video.srcObject = stream;
    await video.play();
    stage.classList.add('camera-on');
    setPlaybackAudioSession();
    await recoverAudioOutput();
    await listCameras();
    const st = stream.getVideoTracks()[0].getSettings();
    const lbl = (stream.getVideoTracks()[0].label || '').toLowerCase();
    const isFront = st.facingMode === 'user' || /front|user|trước|truoc/.test(lbl);
    $('chkMirror').checked = isFront;
    applyMirror();
    redrawZones();
    Object.keys(SOUNDS).forEach(k => loadSound(k).then(updateVoiceHint));
    try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) {}
    if (motionOnlyFallback) {
      $('chkPerson').checked = false;
      saveSettings();
      updateStartButton();
    }
    $('btnStart').style.display = 'none'; $('btnStop').style.display = '';
    setStatus(motionOnlyFallback ? 'Đang giám sát chuyển động (AI chưa sẵn sàng)' : 'Đang giám sát...', motionOnlyFallback ? '#ffb84d' : '#35c46a');
    timer = setInterval(tick, eco ? 500 : 250);   // tiết kiệm pin: kiểm tra 2 lần/giây thay vì 4
    // iOS đổi kênh âm sau khi camera bật làm âm báo nhỏ: khởi động lại kênh phát (giống lúc quay lại app) để âm báo to lại
    [400, 1500].forEach(ms => setTimeout(() => { if (stream) recoverAudioOutput(true); }, ms));
    if ($('chkPerson').checked && !model) setTimeout(() => { if (stream && $('chkPerson').checked) loadModel(); }, 100);
  } catch (e) {
    resetCameraState();
    const message = e && e.message ? e.message : String(e);
    setStatus('Không mở được camera: ' + message, '#ff4d4d');
    if (deviceId) { deviceId = null; const camSelectEl = $('camSelect'); if (camSelectEl) camSelectEl.value = ''; saveSettings(); }
    updateStartButton();
  }
}

function stop() {
  resetCameraState();
  setStatus('Đã dừng');
}

function motionRatio() {
  sctx.drawImage(video, 0, 0, W, H);
  const d = sctx.getImageData(0, 0, W, H).data;
  const gray = grayBufs[grayIdx];            // dùng lại 2 bộ đệm, không tạo mảng mới mỗi lần
  for (let i = 0, j = 0; i < d.length; i += 4, j++) gray[j] = (d[i] * 77 + d[i+1] * 150 + d[i+2] * 29) >> 8;
  let changed = 0;
  if (prev) for (let j = 0; j < gray.length; j++) if (mask[j] && Math.abs(gray[j] - prev[j]) > 25) changed++;
  const ratio = prev && maskCount ? changed / maskCount * 100 : 0;
  prev = gray;
  grayIdx ^= 1;
  return ratio;
}
const grayBufs = [new Uint8Array(W * H), new Uint8Array(W * H)];
let grayIdx = 0, lastDetect = 0, detectErrors = 0;

async function tick() {
  if (!stream || video.readyState < 2 || detecting) return;
  const ratio = motionRatio();
  const thr = Number($('sens').value);
  if (ratio < thr) { box.style.display = 'none'; stage.classList.remove('alert'); setStatus('Yên tĩnh (' + ratio.toFixed(2) + '%)', '#35c46a'); return; }

  if (!$('chkPerson').checked) { trigger('Có chuyển động', null); return; }
  if (!model) { await loadModel(); return; }

  if (Date.now() - lastDetect < (eco ? 1000 : 500)) return;   // chạy AI tối đa ~2 lần/giây để đỡ nóng máy, tốn pin
  lastDetect = Date.now();
  detecting = true;
  try {
    const preds = await model.detect(video, 20, 0.3);   // 0.3 để thanh độ tin cậy xuống được dưới 50%
    detectErrors = 0;
    const thr = Number($('conf').value) / 100;
    const people = preds.filter(x => x.class === 'person');
    const persons = people.filter(x => x.score >= thr);
    const p = persons.filter(x => bboxInZone(x.bbox)).sort((a, b) => b.score - a.score)[0];
    if (p) trigger('Phát hiện NGƯỜI (' + Math.round(p.score * 100) + '%)', p.bbox);
    else {
      box.style.display = 'none'; stage.classList.remove('alert');
      const best = people.length ? Math.max(...people.map(x => x.score)) : 0;
      setStatus(persons.length ? 'Có người nhưng nằm ngoài vùng giám sát'
        : best ? 'Thấy người ' + Math.round(best * 100) + '% (dưới ngưỡng ' + Math.round(thr * 100) + '%)'
        : 'Có chuyển động, không phải người', '#ffb84d');
    }
  } catch (e) {
    setStatus('Lỗi nhận diện: ' + (e && e.message || e), '#ffb84d');
    // Máy yếu hoặc WebGL lỗi: sau 3 lần lỗi liên tiếp thì chuyển sang chạy bằng CPU
    if (++detectErrors >= 3 && window.tf && tf.getBackend && tf.getBackend() !== 'cpu') {
      detectErrors = 0;
      try { await tf.setBackend('cpu'); await tf.ready(); } catch (e2) {}
    }
  }
  detecting = false;
}

function applyMirror() {
  video.style.transform = $('chkMirror').checked ? 'scaleX(-1)' : 'none';
}
$('chkMirror').onchange = () => { applyMirror(); redrawZones(); };

function drawBox(b) {
  if (!b) { box.style.display = 'none'; return; }
  const k = video.clientWidth / video.videoWidth;
  const x = $('chkMirror').checked ? video.videoWidth - b[0] - b[2] : b[0];
  box.style.display = 'block';
  box.style.left = x * k + 'px'; box.style.top = b[1] * k + 'px';
  box.style.width = b[2] * k + 'px'; box.style.height = b[3] * k + 'px';
}

function trigger(msg, bbox) {
  drawBox(bbox);
  stage.classList.add('alert');
  setStatus('⚠ ' + msg, '#ff4d4d');
  const now = Date.now();
  if (now - lastAlert < Number($('cool').value) * 1000) return;
  lastAlert = now;
  renderLastAlertTime();
  // Chụp ảnh trước, và mỗi hành động chạy độc lập: một cái lỗi không được chặn các cái còn lại
  try { snapshot(msg); } catch (e) { setStatus('Lỗi chụp ảnh: ' + (e && e.message || e), '#ffb84d'); }
  try { beep(); } catch (e) {}   // beep() tự im khi công tắc Âm thanh đang TẮT
  try { if ($('chkVibe').checked && navigator.vibrate) navigator.vibrate([250, 120, 250]); } catch (e) {}
}

function tone(freq, at, dur, type, vol) {
  const t0 = audioCtx.currentTime + at;
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.03);          // vào nhẹ
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);   // tắt dần
  o.connect(g); g.connect(audioCtx.destination);
  o.start(t0); o.stop(t0 + dur + 0.05);
}

let muted = false;
function setMute(m) {
  muted = m;
  const b = $('btnMute');
  b.classList.toggle('sw-on', !muted);
  b.setAttribute('aria-checked', String(!muted));
  $('muteLabel').textContent = translateText(muted ? '🔇 Âm thanh: TẮT' : '🔊 Âm thanh: BẬT');



}

async function beep() {
  if (muted) return;
  if (IS_IOS) {   // iPhone: ưu tiên thẻ <audio>
    const ok = await playViaElement($('sndStyle').value);
    dbg('âm báo: thẻ audio ' + (ok ? 'đã phát' : 'lỗi ' + lastElErr));
    if (ok) return;
  }
  if (!createAudioContextIfNeeded()) return;
  if (audioCtx.state !== 'running') await recoverAudioOutput();
  const v = 1; // Âm lượng do thiết bị điều khiển
  const style = $('sndStyle').value;
  if (await playSound(style, v)) { dbg('âm báo: Web Audio'); return; }
  // Dự phòng khi không giải mã được file
  if (style === 'welcome') speak(v); else { tone(784, 0, 1.2, 'sine', 0.35 * v); tone(988, 0.35, 1.4, 'sine', 0.35 * v); }
}

/* Các file âm báo được nhúng sẵn trong trang (mp3 dạng base64), nên tải cùng trang
   và chạy giống nhau trên mọi máy, kể cả khi mất mạng. */
const SOUNDS = window.APP_SOUNDS || {};   // lấy từ file sounds.js
const sndBuf = {}, sndPromise = {};   // khóa -> AudioBuffer đã giải mã

/* iPhone: phát âm báo bằng thẻ <audio> thay vì Web Audio. Khi camera bật, iOS làm âm Web Audio nhỏ đi,
   còn thẻ <audio> đi đường phát media thông thường nên thường to hơn. Web Audio vẫn là dự phòng. */
const IS_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const sndEl = {};   // khóa -> thẻ <audio>
let dbg = () => {}, lastElErr = '';   // dbg chỉ hoạt động khi mở trang với #debug

function getSoundEl(key) {
  if (!SOUNDS[key]) return null;
  if (!sndEl[key]) {
    try {
      const bin = atob(SOUNDS[key]), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const el = new Audio(URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' })));
      el.preload = 'auto';
      sndEl[key] = el;
    } catch (e) { return null; }
  }
  return sndEl[key];
}

// Gọi ngay trong thao tác chạm (trước mọi await): phát tắt tiếng rồi dừng để iOS cho phép phát lại sau này mà không cần chạm
function unlockSoundEls() {
  if (!IS_IOS) return;
  Object.keys(SOUNDS).forEach(key => {
    const el = getSoundEl(key);
    if (!el) return;
    el.muted = true;
    const done = () => { try { el.pause(); el.currentTime = 0; } catch (e) {} el.muted = false; };
    try { const pr = el.play(); if (pr && pr.then) pr.then(done, done); else done(); } catch (e) { done(); }
  });
}

async function playViaElement(key) {
  const el = getSoundEl(key);
  if (!el) return false;
  try { el.muted = false; el.currentTime = 0; await el.play(); return true; } catch (e) { lastElErr = (e && e.name) || String(e); return false; }
}

function loadSound(key) {
  if (!SOUNDS[key] || !audioCtx) return Promise.resolve(null);
  if (!sndPromise[key]) sndPromise[key] = (async () => {
    try {
      const bin = atob(SOUNDS[key]), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      sndBuf[key] = await audioCtx.decodeAudioData(bytes.buffer);
    } catch (e) {}
    return sndBuf[key] || null;
  })();
  return sndPromise[key];
}

async function playSound(key, v) {
  const buf = await loadSound(key);
  if (!buf || !audioCtx) return false;
  if (audioCtx.state !== 'running') await recoverAudioOutput();
  if (audioCtx.state !== 'running') return false;
  const src = audioCtx.createBufferSource(), g = audioCtx.createGain(), comp = audioCtx.createDynamicsCompressor();
  // Khuếch đại lên tới 2.8x + compressor để bù suy giảm âm lượng trên iPhone khi mở camera mà không bị vỡ tiếng
  src.buffer = buf; g.gain.value = v * 2.8;
  comp.threshold.value = -12; comp.knee.value = 12; comp.ratio.value = 8;
  comp.attack.value = 0.003; comp.release.value = 0.15;
  src.connect(g); g.connect(comp); comp.connect(audioCtx.destination); src.start();
  return true;
}
let viVoice = null;
const VOICE_STYLES = ['welcome'];

function updateVoiceHint() {
  const hasClip = !!sndBuf.welcome;
  $('voiceHint').style.display = (VOICE_STYLES.includes($('sndStyle').value) && !viVoice && !hasClip) ? 'block' : 'none';
}
// Trình duyệt máy tính nạp danh sách giọng chậm, nên phải nghe sự kiện voiceschanged
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices().filter(x => (x.lang || '').toLowerCase().replace('_', '-').startsWith('vi'));
  viVoice = vs.find(x => /natural|online/i.test(x.name)) || vs[0] || null;
  updateVoiceHint();
}
if ('speechSynthesis' in window) {
  try { pickVoice(); } catch (e) {}
  try {
    // Safari cũ không có addEventListener cho speechSynthesis, phải dùng onvoiceschanged
    if (typeof speechSynthesis.addEventListener === 'function') speechSynthesis.addEventListener('voiceschanged', pickVoice);
    else speechSynthesis.onvoiceschanged = pickVoice;
  } catch (e) {}
}
$('sndStyle').addEventListener('change', updateVoiceHint);

function speak(v, text) {
  if (!('speechSynthesis' in window) || !viVoice) {
    // Không có giọng tiếng Việt: không đọc bằng giọng tiếng Anh, dùng chuông thay thế
    tone(784, 0, 1.2, 'sine', 0.35 * v); tone(988, 0.35, 1.4, 'sine', 0.35 * v);
    return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text || 'Kính chào quý khách');
  u.voice = viVoice; u.lang = viVoice.lang;
  u.volume = v; u.rate = 0.9;
  speechSynthesis.speak(u);
}
// iPhone cần "mở khóa" giọng nói bằng một lần bấm của người dùng
function unlockSpeech() {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(' ');
  u.volume = 0;
  speechSynthesis.speak(u);
}


$('btnTest').onclick = beep;
$('btnMute').onclick = () => { setMute(!muted); saveSettings(); };
$('muteLabel').onclick = () => $('btnMute').click();

function snapshot(msg) {
  if (!video.videoWidth) return;
  const c = document.createElement('canvas');
  c.width = video.videoWidth; c.height = video.videoHeight;
  const cx = c.getContext('2d');
  if ($('chkMirror').checked) { cx.translate(c.width, 0); cx.scale(-1, 1); }
  cx.drawImage(video, 0, 0);

  const capturedAt = new Date();
  const pad = value => String(value).padStart(2, '0');
  const stamp = capturedAt.getFullYear() +
    pad(capturedAt.getMonth() + 1) + pad(capturedAt.getDate()) + '-' +
    pad(capturedAt.getHours()) + pad(capturedAt.getMinutes()) +
    pad(capturedAt.getSeconds()) + '-' +
    String(capturedAt.getMilliseconds()).padStart(3, '0');
  const fileName = 'camera-' + stamp + '.jpg';
  const imageUrl = c.toDataURL('image/jpeg', 0.7);

  const fig = document.createElement('figure');
  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = fileName;
  link.title = translateText('Chạm vào ảnh để tải về') + ': ' + fileName;
  const img = new Image();
  img.src = imageUrl;
  img.alt = fileName;
  link.appendChild(img);

  const cap = document.createElement('figcaption');
  const name = document.createElement('strong');
  name.textContent = fileName;
  const details = document.createElement('small');
  details.textContent = capturedAt.toLocaleTimeString(language === 'en' ? 'en-US' : 'vi-VN') +
    ' - ' + translateText(msg);
  cap.append(name, details);
  fig.append(link, cap);
  $('log').prepend(fig);
  trimShots(); // giữ đúng số ảnh mới nhất theo thanh kéo
}

if (!navigator.vibrate) {
  $('chkVibe').checked = false;
  $('chkVibe').disabled = true;
  $('vibeRow').style.opacity = '0.4';
  $('vibeText').textContent = 'Rung (thiết bị/trình duyệt này không hỗ trợ, iPhone không có)';
}
$('chkVibe').onchange = e => { if (e.target.checked && navigator.vibrate) navigator.vibrate(200); };

let saverOn = false, idleTimer = null;

function enterSaver() {
  if (!stream) return;
  saverOn = true;
  video.style.visibility = 'hidden';
  clearTimeout(idleTimer);
  $('saver').style.display = 'flex';
  document.documentElement.style.overflow = 'hidden';   // khóa cuộn trang phía sau lớp đen
  document.body.style.overflow = 'hidden';
}
function exitSaver() {
  saverOn = false;
  video.style.visibility = '';
  $('saver').style.display = 'none';
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
  armIdle();
}
$('saver').addEventListener('touchmove', e => e.preventDefault(), { passive: false });
function armIdle() {
  clearTimeout(idleTimer);
  if ($('chkAuto').checked && stream && !saverOn) idleTimer = setTimeout(enterSaver, 30000);
}

$('btnSave').onclick = enterSaver;
$('saver').onclick = exitSaver;
$('chkAuto').onchange = armIdle;
['touchstart', 'click'].forEach(ev => document.addEventListener(ev, armIdle, { passive: true }));

$('btnStart').onclick = async () => { await start(); armIdle(); };
$('btnStop').onclick = () => { stop(); exitSaver(); };
let deviceId = null;

async function listCameras() {
  try {
    const cams = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput');
    const cur = stream && stream.getVideoTracks()[0].getSettings().deviceId;
    const sel = $('camSelect');
    if (!sel) return;
    sel.innerHTML = '';
    cams.forEach((c, i) => {
      const o = document.createElement('option');
      o.value = c.deviceId;
      o.textContent = c.label || ('Camera ' + (i + 1));
      sel.appendChild(o);
    });
    if (cur) sel.value = cur;
  } catch (e) {}
}

const camSelectEl = $('camSelect');
if (camSelectEl) camSelectEl.onchange = e => { deviceId = e.target.value || null; if (stream) start(); };
$('btnSwitch').onclick = () => {
  facing = facing === 'environment' ? 'user' : 'environment';
  deviceId = null;
  saveSettings();
  if (stream) start();
};

let audioReturnTimer = null;
function scheduleAudioRecoveryAfterReturn() {
  if (document.visibilityState !== 'visible' || !stream) return;
  clearTimeout(audioReturnTimer);
  audioReturnTimer = setTimeout(async () => {
    audioReturnTimer = null;
    if (document.visibilityState !== 'visible' || !stream) return;
    await recoverAudioOutput(true);
    if ('wakeLock' in navigator) {
      try { wakeLock = await navigator.wakeLock.request('screen'); } catch (e) {}
    }
  }, 900); // iOS cần thời gian khôi phục audio route sau khi quay lại ứng dụng
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') scheduleAudioRecoveryAfterReturn();
  else { clearTimeout(audioReturnTimer); audioReturnTimer = null; }
});
window.addEventListener('pageshow', scheduleAudioRecoveryAfterReturn);

/* ===== Vùng giám sát (toạ độ chuẩn hoá 0..1 trên hình gốc, không lật) ===== */
let zones = [], drawMode = null, drawing = null, drawStart = null;
let mask = new Uint8Array(W * H).fill(1), maskCount = W * H;
const zc = $('zc');

const inside = (z, nx, ny) => nx >= z.x && nx <= z.x + z.w && ny >= z.y && ny <= z.y + z.h;

function buildMask() {
  const inc = zones.filter(z => z.t === 'in'), exc = zones.filter(z => z.t === 'out');
  maskCount = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const nx = (x + 0.5) / W, ny = (y + 0.5) / H;
    const ok = (inc.length ? inc.some(z => inside(z, nx, ny)) : true) && !exc.some(z => inside(z, nx, ny)) ? 1 : 0;
    mask[y * W + x] = ok; maskCount += ok;
  }
}

// Người được tính nếu chạm vùng canh (nếu có) và tâm không nằm trong vùng bỏ qua
function bboxInZone(b) {
  const vw = video.videoWidth, vh = video.videoHeight;
  const x0 = b[0] / vw, y0 = b[1] / vh, x1 = (b[0] + b[2]) / vw, y1 = (b[1] + b[3]) / vh;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const inc = zones.filter(z => z.t === 'in'), exc = zones.filter(z => z.t === 'out');
  // Người tính là "trong vùng canh" khi chân (giữa đáy khung) hoặc tâm nằm trong vùng
  const fx = cx, fy = y1;
  const hit = inc.length ? inc.some(z => inside(z, fx, fy) || inside(z, cx, cy)) : true;
  return hit && !exc.some(z => inside(z, cx, cy));
}

function redrawZones() {
  const w = video.clientWidth, h = video.clientHeight;
  if (!w || !h) return;
  zc.width = w; zc.height = h;
  const ctx = zc.getContext('2d'), mir = $('chkMirror').checked;
  ctx.font = '13px system-ui'; ctx.lineWidth = 2;
  zones.concat(drawing ? [drawing] : []).forEach(z => {
    const x = (mir ? 1 - z.x - z.w : z.x) * w, y = z.y * h, zw = z.w * w, zh = z.h * h;
    const col = z.t === 'in' ? '53,196,106' : '255,77,77';
    ctx.fillStyle = 'rgba(' + col + ',.22)'; ctx.strokeStyle = 'rgb(' + col + ')';
    ctx.fillRect(x, y, zw, zh); ctx.strokeRect(x, y, zw, zh);
    ctx.fillStyle = 'rgb(' + col + ')';
    ctx.fillText(translateText(z.t === 'in' ? 'CANH' : 'BỎ QUA'), x + 6, y + 16);
  });
}

function setDrawMode(m) {
  if (m && !stream) { setStatus('Hãy bật camera trước khi vẽ vùng', '#ffb84d'); return; }
  drawMode = (drawMode === m) ? null : m;
  $('btnZoneIn').classList.toggle('on', drawMode === 'in');
  $('btnZoneOut').classList.toggle('on', drawMode === 'out');
  zc.style.pointerEvents = drawMode ? 'auto' : 'none';
  zc.style.touchAction = drawMode ? 'none' : 'auto';
}

function relPos(e) {
  const r = zc.getBoundingClientRect();
  let nx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  const ny = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  if ($('chkMirror').checked) nx = 1 - nx;
  return [nx, ny];
}

zc.onpointerdown = e => {
  if (!drawMode) return;
  zc.setPointerCapture(e.pointerId);
  drawStart = relPos(e);
  drawing = { x: drawStart[0], y: drawStart[1], w: 0, h: 0, t: drawMode };
};
zc.onpointermove = e => {
  if (!drawing) return;
  const p = relPos(e);
  drawing.x = Math.min(drawStart[0], p[0]); drawing.y = Math.min(drawStart[1], p[1]);
  drawing.w = Math.abs(p[0] - drawStart[0]); drawing.h = Math.abs(p[1] - drawStart[1]);
  redrawZones();
};
zc.onpointerup = zc.onpointercancel = () => {
  if (!drawing) return;
  if (drawing.w > 0.02 && drawing.h > 0.02) zones.push(drawing);
  drawing = null;
  buildMask(); redrawZones(); saveSettings();
};

$('btnZoneIn').onclick = () => setDrawMode('in');
$('btnZoneOut').onclick = () => setDrawMode('out');
$('btnZoneUndo').onclick = () => { zones.pop(); buildMask(); redrawZones(); saveSettings(); };
$('btnZoneClear').onclick = () => { zones = []; buildMask(); redrawZones(); saveSettings(); };

video.addEventListener('loadedmetadata', redrawZones);
window.addEventListener('resize', redrawZones);
try { if (window.ResizeObserver) new ResizeObserver(redrawZones).observe(stage); } catch (e) {}

/* ===== Lưu / đọc cài đặt ===== */
const SAVE_KEY = 'camSettings.v1';
const SAVE_VALUES = ['sens', 'cool', 'sndStyle', 'shots', 'conf'];
const SAVE_CHECKS = ['chkPerson', 'chkVibe', 'chkAuto', 'chkEditDetect', 'chkEditSound', 'chkEditShots'];

function saveSettings() {
  try {
    const s = {};
    SAVE_VALUES.forEach(id => s[id] = $(id).value);
    SAVE_CHECKS.forEach(id => { if (!(id === 'chkVibe' && !navigator.vibrate)) s[id] = $(id).checked; });

    s.muted = muted; s.facing = facing; s.deviceId = deviceId; s.zones = zones;
    s.light = document.documentElement.classList.contains('light');
    s.eco = eco; s.language = language;
    localStorage.setItem(SAVE_KEY, JSON.stringify(s));
  } catch (e) {}
}

function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!s) return;
    if (s.language === 'en' || s.language === 'vi') language = s.language;
    SAVE_VALUES.forEach(id => { if (s[id] !== undefined) $(id).value = s[id]; });
    if (!$('sndStyle').value) $('sndStyle').selectedIndex = 0;
    SAVE_CHECKS.forEach(id => {
      if (s[id] !== undefined && !(id === 'chkVibe' && !navigator.vibrate)) $(id).checked = s[id];
    });

    $('vSens').textContent = Number($('sens').value).toFixed(1);
    $('vCool').textContent = $('cool').value;
    $('vConf').textContent = $('conf').value;

    if (typeof s.light === 'boolean') setTheme(s.light);
    if (typeof s.eco === 'boolean') setEco(s.eco);
    setMute(!!s.muted || s.chkSound === false);   // cài đặt cũ đã bỏ tích 'Phát âm báo' thì coi như tắt tiếng
    if (s.facing === 'user' || s.facing === 'environment') facing = s.facing;
    deviceId = s.deviceId || null;
    if (Array.isArray(s.zones)) {
      zones = s.zones.filter(z => z && (z.t === 'in' || z.t === 'out') && [z.x, z.y, z.w, z.h].every(Number.isFinite));
    }
  } catch (e) {}
}

document.addEventListener('change', saveSettings);
document.addEventListener('input', saveSettings);
$('btnReset').onclick = () => {
  if (!confirm(translateText('Xóa toàn bộ cài đặt và vùng giám sát đã lưu?'))) return;
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  location.reload();
};

$('btnReload').onclick = () => {
  if ($('log').children.length && !confirm(translateText('Tải lại trang sẽ xóa các ảnh chụp đang hiển thị. Tiếp tục?'))) return;
  location.reload();
};

let eco = false;
function setEco(on) {
  eco = on;
  $('btnEco').classList.toggle('sw-on', eco);
  $('btnEco').setAttribute('aria-checked', String(eco));
  $('ecoLabel').textContent = translateText(eco ? '🔋 Tiết kiệm pin: BẬT' : '🔋 Tiết kiệm pin: TẮT');
}
$('btnEco').onclick = () => {
  setEco(!eco);
  saveSettings();
  if (stream) start();      // mở lại camera để áp dụng số khung hình mới
};
$('ecoLabel').onclick = () => $('btnEco').click();

function trimShots() {
  const n = Number($('shots').value);
  $('vShots').textContent = n;
  while ($('log').children.length > n) $('log').lastChild.remove();
}
$('shots').addEventListener('input', trimShots);

function setTheme(light) {
  document.documentElement.classList.toggle('light', light);
  $('btnTheme').classList.toggle('sw-on', light);
  $('btnTheme').setAttribute('aria-checked', String(light));
}
$('btnTheme').onclick = () => {
  setTheme(!document.documentElement.classList.contains('light'));
  saveSettings();
};
// Mặc định theo giao diện của điện thoại, nếu bạn đã chọn thì dùng lựa chọn đã lưu
try { setTheme(!!(window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches)); } catch (e) {}

/* ===== Thanh trượt mới =====
   Chỉ kéo được khi chạm đúng vào núm tròn; chạm hay vuốt lên thanh để cuộn trang không làm nhảy số.
   Có nút − và + để chỉnh từng nấc. Ô <input type="range"> gốc được giữ (ẩn) làm nơi lưu giá trị. */
function enhanceRange(input) {
  const min = Number(input.min), max = Number(input.max), step = Number(input.step) || 1;
  const dec = (String(input.step).split('.')[1] || '').length;
  const w = document.createElement('div');
  w.className = 'rs';
  w.innerHTML = '<button type="button" class="rs-b" aria-label="Giảm">−</button>' +
    '<div class="rs-track"><div class="rs-bar"></div><div class="rs-fill"></div>' +
    '<div class="rs-thumb" role="slider" tabindex="0"><i></i></div></div>' +
    '<button type="button" class="rs-b" aria-label="Tăng">+</button>';
  input.style.display = 'none';
  input.after(w);
  const minus = w.querySelectorAll('.rs-b')[0], plus = w.querySelectorAll('.rs-b')[1];
  const track = w.querySelector('.rs-track'), thumb = w.querySelector('.rs-thumb');
  const clamp = v => Math.min(max, Math.max(min, v));
  const snap = v => Number((Math.round((clamp(v) - min) / step) * step + min).toFixed(dec));

  function sync() {
    const v = clamp(Number(input.value));
    w.style.setProperty('--p', (v - min) / (max - min));
    thumb.setAttribute('aria-valuemin', min);
    thumb.setAttribute('aria-valuemax', max);
    thumb.setAttribute('aria-valuenow', v);
  }
  function setVal(v, final) {
    v = snap(v);
    if (v !== Number(input.value)) { input.value = v; input.dispatchEvent(new Event('input', { bubbles: true })); }
    if (final) input.dispatchEvent(new Event('change', { bubbles: true }));
    sync();
  }

  // Ô gốc đang bị khóa (disabled) thì mọi cách chỉnh, kể cả bàn phím, đều không có tác dụng
  minus.onclick = () => { if (!input.disabled) setVal(Number(input.value) - step, true); };
  plus.onclick = () => { if (!input.disabled) setVal(Number(input.value) + step, true); };

  let dragging = false, grab = 0;
  thumb.addEventListener('pointerdown', e => {
    if (input.disabled) return;
    dragging = true;
    const tb = thumb.getBoundingClientRect();
    grab = e.clientX - (tb.left + tb.width / 2);   // chạm lệch tâm núm bao nhiêu thì giữ nguyên độ lệch, núm không giật
    try { thumb.setPointerCapture(e.pointerId); } catch (err) {}
    thumb.classList.add('on');
    e.preventDefault();
  });
  thumb.addEventListener('pointermove', e => {
    if (!dragging) return;
    const r = track.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - grab - r.left - 18) / (r.width - 36)));
    setVal(min + p * (max - min), false);
  });
  const end = () => {
    if (!dragging) return;
    dragging = false;
    thumb.classList.remove('on');
    setVal(Number(input.value), true);
  };
  thumb.addEventListener('pointerup', end);
  thumb.addEventListener('pointercancel', end);
  thumb.addEventListener('keydown', e => {
    const dir = (e.key === 'ArrowRight' || e.key === 'ArrowUp') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowDown') ? -1 : 0;
    if (dir && !input.disabled) { e.preventDefault(); setVal(Number(input.value) + dir * step, true); }
  });

  input._sync = sync;
  sync();
}
function syncRanges() {
  document.querySelectorAll('input[type=range]').forEach(i => { if (i._sync) i._sync(); });
}
['sens', 'conf', 'cool', 'shots'].forEach(id => enhanceRange($(id)));

// Khóa/mở khóa phần Phát hiện: có tích mới chỉnh được, bỏ tích thì mọi ô trong khung bị khóa
function applyDetectLock() {
  const editable = $('chkEditDetect').checked;
  ['chkPerson', 'conf', 'sens', 'cool'].forEach(id => { $(id).disabled = !editable; });
  $('detectCard').classList.toggle('locked', !editable);
}
$('chkEditDetect').addEventListener('change', applyDetectLock);

// Khóa/mở khóa phần Âm thanh & cảnh báo: bỏ tích thì cả khung mờ đi, không chạm và không dùng bàn phím được
function applyInertLock(cardId, chkId) {
  const card = $(cardId), editable = $(chkId).checked;
  card.classList.toggle('locked', !editable);
  [...card.children].forEach(c => {
    if (c.tagName === 'B' || c.tagName === 'SUMMARY' || c.classList.contains('keep')) return;   // tiêu đề và ô mở khóa vẫn dùng được
    if (editable) c.removeAttribute('inert'); else c.setAttribute('inert', '');
  });
}
function applySoundLock() { applyInertLock('soundCard', 'chkEditSound'); }
function applyShotsLock() { applyInertLock('shotsCard', 'chkEditShots'); }
$('chkEditSound').addEventListener('change', applySoundLock);
$('chkEditShots').addEventListener('change', applyShotsLock);

function setLanguage(next, persist = true) {
  language = next === 'en' ? 'en' : 'vi';
  applyLanguage();
  if (persist) saveSettings();
}
$('btnLangVi').onclick = () => setLanguage('vi');
$('btnLangEn').onclick = () => setLanguage('en');
loadSettings();
syncRanges();
applyDetectLock();
applySoundLock();
applyShotsLock();
buildMask();
trimShots();
updateVoiceHint();

$('chkPerson').addEventListener('change', () => {
  $('chkPerson').checked && ($('aiMotionNote').style.display = 'none');
  if ($('chkPerson').checked && !model) { modelError = ''; loadModel(); } else updateStartButton();
});
applyLanguage();
window.addEventListener('online', () => { if ($('chkPerson').checked && !model) { modelError = ''; loadModel(); } });
updateStartButton();
if ($('chkPerson').checked) setTimeout(() => loadModel(), 120);
$('btnSkipAiLoad').onclick = () => {
  $('chkPerson').checked = false;
  saveSettings();
  setAiLoadingScreen(false);
  updateStartButton();
  setStatus('Đã chọn chế độ phát hiện chuyển động.', '#ffb84d');
  $('aiMotionNote').style.display = 'block';
};
$('btnRetryAi').onclick = () => {
  $('chkPerson').checked = true;
  $('aiMotionNote').style.display = 'none';
  modelError = '';
  saveSettings();
  updateStartButton();
  if (!model) loadModel();
};

if (!window.APP_SOUNDS) setStatus('Thiếu file sounds.js nên không có âm báo. Hãy upload đủ 3 file.', '#ffb84d');

/* ===== Chẩn đoán âm thanh: mở trang với #debug (ví dụ giam-sat-camera.html#debug) ===== */
(function () {
  if (location.hash !== '#debug') return;
  const box = document.createElement('div');
  box.style.cssText = 'margin:10px 0;padding:10px;background:#000;color:#7CFC00;border-radius:8px;font:11px/1.45 monospace';
  const btns = document.createElement('div');
  const out = document.createElement('div');
  out.style.cssText = 'white-space:pre-wrap;word-break:break-all;margin-top:8px;max-height:260px;overflow:auto';
  box.append(btns, out);
  document.body.insertBefore(box, $('saver'));
  const lines = [], t0 = Date.now();
  dbg = msg => {
    lines.push(((Date.now() - t0) / 1000).toFixed(1) + 's ' + msg);
    if (lines.length > 80) lines.shift();
    out.textContent = lines.join('\n');
    out.scrollTop = out.scrollHeight;
  };
  const as = navigator.audioSession;
  const info = () => [
    'ctx=' + (audioCtx ? audioCtx.state : 'chưa tạo'),
    'sess.type=' + (as ? as.type : 'không có'),
    'sess.state=' + (as ? as.state : '-'),
    'vis=' + document.visibilityState,
    'cam=' + (stream ? (stream.getVideoTracks()[0].muted ? 'muted' : 'chạy') : 'tắt')
  ].join(' ');
  dbg('build 89-debug | ' + navigator.userAgent.replace(/^Mozilla\/5\.0 /, ''));
  dbg(info());
  let last = '';
  setInterval(() => { try { const t = info(); if (t !== last) { last = t; dbg(t); } } catch (e) {} }, 1000);
  try { if (as) as.addEventListener('statechange', () => dbg('audioSession statechange: ' + as.state)); } catch (e) {}
  const add = (label, fn) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    b.style.cssText = 'background:#333;font-size:12px;padding:8px 10px;margin:2px';
    b.onclick = async () => { try { await fn(); } catch (e) { dbg('lỗi: ' + (e && e.message || e)); } };
    btns.appendChild(b);
  };
  const setType = t => () => { if (!as) return dbg('máy không có audioSession'); as.type = t; dbg('đặt type=' + t + ' → ' + as.type); };
  add('1 Web Audio', async () => {
    createAudioContextIfNeeded(); await recoverAudioOutput();
    const ok = await playSound($('sndStyle').value, 1);
    dbg('Web Audio: ' + (ok ? 'đã phát' : 'không phát được'));
  });
  add('2 Thẻ audio', async () => {
    const ok = await playViaElement($('sndStyle').value);
    dbg('Thẻ audio: ' + (ok ? 'đã phát' : 'lỗi ' + lastElErr));
  });
  add('type=playback', setType('playback'));
  add('type=play-and-record', setType('play-and-record'));
  add('type=auto', setType('auto'));
  add('Reset kênh', async () => { await recoverAudioOutput(true); dbg('đã suspend + resume'); });
  const recreateCtx = async () => {
    if (audioCtx) { try { await audioCtx.close(); } catch (e) {} }
    audioCtx = null;
    Object.keys(sndBuf).forEach(k => delete sndBuf[k]);
    Object.keys(sndPromise).forEach(k => delete sndPromise[k]);
    createAudioContextIfNeeded(); await recoverAudioOutput();
    dbg('đã tạo lại AudioContext: ' + (audioCtx ? audioCtx.state : 'thất bại'));
  };
  add('Tạo lại AudioContext', recreateCtx);

  // Mỗi bước đều khởi động lại camera trước (cùng điều kiện ban đầu), rồi thử một cách phát khác nhau.
  // Người nghe ghi lại bước nào tiếng ra LOA DƯỚI / to.
  add('▶ CHẠY THỬ TỰ ĐỘNG', async () => {
    if (!stream) return dbg('HÃY BẬT CAMERA TRƯỚC rồi bấm lại nút này');
    const key = $('sndStyle').value;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const el = async () => { const ok = await playViaElement(key); dbg('   -> thẻ audio ' + (ok ? 'đã phát' : 'lỗi ' + lastElErr)); };
    const fresh = async ov => { audioTypeOverride = ov; await start(); await wait(2500); };
    const steps = [
      ['Mốc: bật lại camera như bình thường -> thẻ audio', async () => { await fresh(null); await el(); }],
      ['Không ép audioSession.type (auto) trước khi bật camera -> thẻ audio', async () => { await fresh('auto'); await el(); }],
      ['type=play-and-record trước khi bật camera -> thẻ audio', async () => { await fresh('play-and-record'); await el(); }],
      ['Tạm dừng rồi phát lại video xem trước -> thẻ audio', async () => {
        await fresh(null); video.pause(); await video.play(); await wait(500); await el();
      }],
      ['Bật tiếng video xem trước (muted=false), phát lại -> thẻ audio', async () => {
        await fresh(null); video.muted = false; video.pause(); await video.play(); await wait(500); await el(); video.muted = true;
      }],
      ['Phát âm báo bằng thẻ <video> ẩn', async () => {
        await fresh(null);
        const e = getSoundEl(key);
        if (!e) return dbg('   không có file âm');
        const v = document.createElement('video');
        v.setAttribute('playsinline', ''); v.playsInline = true; v.src = e.src;
        v.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none';
        document.body.appendChild(v);
        try { await v.play(); dbg('   -> thẻ video đã phát'); } catch (err) { dbg('   -> thẻ video lỗi ' + (err && err.name)); }
        setTimeout(() => v.remove(), 8000);
      }],
      ['Web Audio -> MediaStream -> thẻ audio srcObject', async () => {
        await fresh(null);
        createAudioContextIfNeeded(); await recoverAudioOutput();
        const dest = audioCtx.createMediaStreamDestination();
        const a = document.createElement('audio');
        a.setAttribute('playsinline', ''); a.srcObject = dest.stream; document.body.appendChild(a);
        try { await a.play(); } catch (err) { dbg('   audio srcObject lỗi ' + (err && err.name)); }
        const buf = await loadSound(key);
        if (!buf) return dbg('   không giải mã được file âm');
        const src = audioCtx.createBufferSource(); src.buffer = buf; src.connect(dest); src.start();
        dbg('   -> đã phát qua MediaStream');
        setTimeout(() => a.remove(), 8000);
      }],
      ['Đọc bằng speechSynthesis "Kính chào quý khách"', async () => {
        await fresh(null);
        if (!('speechSynthesis' in window)) return dbg('   không có speechSynthesis');
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance('Kính chào quý khách');
        u.lang = 'vi-VN'; if (viVoice) u.voice = viVoice; u.volume = 1;
        speechSynthesis.speak(u);
        dbg('   -> đã gọi speechSynthesis (giọng: ' + (viVoice ? viVoice.name : 'mặc định') + ')');
      }]
    ];
    for (let n = 0; n < steps.length; n++) {
      dbg('=== BƯỚC ' + (n + 1) + '/' + steps.length + ': ' + steps[n][0]);
      try { await steps[n][1](); } catch (e) { dbg('   lỗi: ' + (e && e.message || e)); }
      dbg('   ' + info());
      await wait(5000);
    }
    audioTypeOverride = null;
    dbg('=== XONG. Cho mình biết các bước tiếng ra LOA DƯỚI hoặc nghe TO.');
  });
})();
