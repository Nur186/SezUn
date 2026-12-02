(() => {
  'use strict';

  const words = {
    kk: {
      skip:'Көмекшіге өту',navAssistant:'Көмекші',navHow:'Қалай жұмыс істейді',navSafety:'Қауіпсіздік',siteLanguage:'Сайт тілі',
      eyebrow:'Күнделікті көрініске арналған көмекші',heroTitle:'Көріністі тыңдаңыз.',heroLead:'SezUn камерадағы таныс нысандарды байқап, атауы мен кадрдағы орнын қазақша немесе орысша айтады.',heroCta:'Көмекшіні іске қосу',privacy:'Кадрлар осы құрылғыдағы серверде өңделеді және сақталмайды.',
      liveEyebrow:'Тікелей көмекші',assistantTitle:'Камера көмекшісі',localBadge:'Жергілікті өңдеу',cameraPlaceholder:'Камера әлі қосылған жоқ',cameraHint:'Бастау үшін төмендегі батырманы басыңыз',cameraLive:'Тікелей көрініс',startCamera:'Камераны қосу',switchCamera:'Камераны ауыстыру',stopCamera:'Тоқтату',readText:'Кадрдағы мәтінді оқу',compareModels:'Модельдерді салыстыру',ready:'Дайын. Камераны қосыңыз.',
      latestResult:'Соңғы нәтиже',noObjects:'Әзірге нысан жоқ.',resultHint:'Камера қосылғанда анықталған нысандар осы жерде көрсетіледі.',ocrHint:'Мәтінді оқу үшін камераны қосып, «Кадрдағы мәтінді оқу» батырмасын басыңыз.',settings:'Баптаулар',resetSettings:'Қалпына келтіру',speakObjects:'Нысандарды дауыстап айту',volume:'Дауыс қаттылығы',rate:'Сөйлеу жылдамдығы',speechDetail:'Дауыс хабарламасы',short:'Қысқа',full:'Толық, сенімділігімен',textSize:'Мәтін өлшемі',highContrast:'Жоғары контраст',testVoice:'Дауысты тексеру',compareTitle:'Модельдерді салыстыру',compareHint:'Бір кадрды YOLOv8n, YOLOv8s және YOLO26n модельдерімен салыстырып, әр модель тапқан нысандардың толық тізімін көріңіз. Бұл дәлдік метрикасын алмастырмайды.',
      howEyebrow:'Қарапайым үш қадам',howTitle:'Қалай жұмыс істейді',stepOneTitle:'Камераны қосыңыз',stepOne:'Браузер камераға рұқсат сұрайды. Кадрлар құрылғыдағы серверге ғана жіберіледі.',stepTwoTitle:'Көріністі талдау',stepTwo:'YOLO таныс нысандарды табады, жүйе олардың сол, орта немесе оң жақта екенін белгілейді.',stepThreeTitle:'Нәтижені тыңдаңыз',stepThree:'Нысанның атауы мен орны экранда көрсетіліп, таңдалған тілде айтылады.',safetyTitle:'Маңызды қауіпсіздік ескертуі',safetyText:'SezUn — тәжірибелік прототип. Ол нысандарды қате тануы немесе мүлде байқамауы мүмкін, қашықтық пен қозғалысты өлшемейді. Жолда жүріп, кедергіден өту үшін қолданбаңыз; ақ таяқ пен басқа көмекші құралдарды алмастырмайды. Тек қауіпсіз, жабық ортада сынаңыз.',footer:'Қолжетімді технологияны бірге жасаймыз.',
      voiceTest:'Дауыс тексерісі. Дыбыс деңгейін реттеңіз.',browserNoSpeech:'Бұл браузерде дауыстап айту қолжетімсіз. Chrome немесе Edge қолданып көріңіз.',speaking:'Дауыс ойнатылып жатыр.',voiceMissing:'Таңдалған тілдің жүйелік дауысы табылмады. Браузердің әдепкі дауысы қолданылуы мүмкін.',speechError:'Дауыс ойнатылмады. Құрылғы дыбысын тексеріңіз.',cameraUnsupported:'Камера қолжетімсіз. Сайтты localhost немесе HTTPS арқылы ашыңыз.',cameraDenied:'Камераға рұқсат берілмеді. Браузер баптауынан рұқсат беріңіз.',cameraMissing:'Құрылғыдан камера табылмады.',cameraBusy:'Камера бос емес. Оны қолданып тұрған басқа бағдарламаны жабыңыз.',cameraFailed:'Камера қосылмады. Рұқсатты тексеріп, қайта көріңіз.',cameraSwitching:'Камера ауыстырылып жатыр…',cameraStopped:'Камера тоқтатылды.',languageChanged:'Дауыс тілі: қазақша.',cameraChanged:'Камера қосылды.',scanError:'Серверге қосыла алмады. Жергілікті сервердің қосулы екенін тексеріңіз.',processing:'Көрініс тексеріліп жатыр.',frameChecked:'Кадр тексерілді.',noneFound:'Нысан анықталмады.',noneHint:'Модель COCO санаттарын ғана іздейді (мысалы, адам, орындық, кесе, көлік). Жарықты тексеріп, нысанды кадрға толық түсіріңіз.',foundCount:'{count} нысан табылды.',frameInfo:'{model}; кадр {width}×{height}; өңдеу {time} мс; шек {threshold}%.',ocrWorking:'Кадрдағы мәтін оқылып жатыр…',ocrFailed:'Мәтінді тану мүмкін болмады.',ocrNone:'Кадрдан мәтін табылмады.',ocrReady:'Мәтін танылды. Сенімділік пайызы тек бағдар ретінде берілген.',compareWorking:'Бір кадр үш модельде өңделіп жатыр… (YOLO26n салмағы алғаш рет жүктелсе, күте тұрыңыз)',compareFailed:'Модельдерді салыстыру мүмкін болмады.',compareLine:'{model}: {count} нысан · {time} мс',compareObjects:'Табылған нысандар',compareEmpty:'Нысан табылмады.',compareObject:'{label} · сенімділігі {confidence}% · орны: {position} · жақтау: {box}',confidence:'Сенімділігі {value} пайыз.',speechUnavailable:'Дауыстап айту қолжетімсіз.',menuOpen:'Мәзірді ашу',menuClose:'Мәзірді жабу',
    },
    ru: {
      skip:'Перейти к помощнику',navAssistant:'Помощник',navHow:'Как это работает',navSafety:'Безопасность',siteLanguage:'Язык сайта',
      eyebrow:'Помощник для повседневных сцен',heroTitle:'Слушайте, что вокруг.',heroLead:'SezUn находит знакомые объекты в кадре и называет их и их положение на казахском или русском языке.',heroCta:'Запустить помощника',privacy:'Кадры обрабатываются на сервере этого устройства и не сохраняются.',
      liveEyebrow:'Помощник в реальном времени',assistantTitle:'Камера-помощник',localBadge:'Локальная обработка',cameraPlaceholder:'Камера пока не включена',cameraHint:'Нажмите кнопку ниже, чтобы начать',cameraLive:'Прямой эфир',startCamera:'Включить камеру',switchCamera:'Переключить камеру',stopCamera:'Остановить',readText:'Прочитать текст в кадре',compareModels:'Сравнить модели',ready:'Готово. Включите камеру.',
      latestResult:'Последний результат',noObjects:'Объектов пока нет.',resultHint:'Обнаруженные объекты появятся здесь после включения камеры.',ocrHint:'Чтобы прочитать текст, включите камеру и нажмите «Прочитать текст в кадре».',settings:'Настройки',resetSettings:'Сбросить',speakObjects:'Озвучивать объекты',volume:'Громкость',rate:'Скорость речи',speechDetail:'Сообщение голосом',short:'Кратко',full:'Подробно, с уверенностью',textSize:'Размер текста',highContrast:'Высокая контрастность',testVoice:'Проверить голос',compareTitle:'Сравнение моделей',compareHint:'Сравните один кадр с YOLOv8n, YOLOv8s и YOLO26n и просмотрите все найденные объекты. Это не заменяет оценку метрик точности.',
      howEyebrow:'Три простых шага',howTitle:'Как это работает',stepOneTitle:'Включите камеру',stepOne:'Браузер запросит доступ к камере. Кадры отправляются только на сервер устройства.',stepTwoTitle:'Анализ сцены',stepTwo:'YOLO находит знакомые объекты, а система определяет, где они находятся: слева, по центру или справа.',stepThreeTitle:'Прослушайте результат',stepThree:'Название и положение объекта показываются на экране и произносятся на выбранном языке.',safetyTitle:'Важное предупреждение о безопасности',safetyText:'SezUn — экспериментальный прототип. Он может ошибаться или пропускать объекты, не измеряет расстояние и движение. Не используйте его при ходьбе или для обхода препятствий. Он не заменяет белую трость и другие средства помощи. Проверяйте его только в безопасном помещении.',footer:'Создаём доступные технологии вместе.',
      voiceTest:'Проверка речи. Настройте громкость.',browserNoSpeech:'Этот браузер не поддерживает озвучивание. Попробуйте Chrome или Edge.',speaking:'Воспроизводится речь.',voiceMissing:'Системный голос для выбранного языка не найден. Возможно, будет использован голос браузера.',speechError:'Не удалось воспроизвести речь. Проверьте звук устройства.',cameraUnsupported:'Камера недоступна. Откройте сайт через localhost или HTTPS.',cameraDenied:'Нет доступа к камере. Разрешите его в настройках браузера.',cameraMissing:'Камера не найдена.',cameraBusy:'Камера занята. Закройте приложение, которое её использует.',cameraFailed:'Не удалось включить камеру. Проверьте разрешение и попробуйте снова.',cameraSwitching:'Переключение камеры…',cameraStopped:'Камера остановлена.',languageChanged:'Язык речи: русский.',cameraChanged:'Камера включена.',scanError:'Нет связи с сервером. Проверьте, запущен ли локальный сервер.',processing:'Анализируем сцену.',frameChecked:'Кадр проверен.',noneFound:'Объект не найден.',noneHint:'Модель распознаёт только классы COCO (например, человека, стул, чашку, автомобиль). Проверьте освещение и целиком наведите камеру на объект.',foundCount:'Найдено объектов: {count}.',frameInfo:'{model}; кадр {width}×{height}; обработка {time} мс; порог {threshold}%.',ocrWorking:'Читаем текст в кадре…',ocrFailed:'Не удалось распознать текст.',ocrNone:'Текст в кадре не найден.',ocrReady:'Текст распознан. Процент уверенности дан только для ориентира.',compareWorking:'Обрабатываем кадр тремя моделями… (при первой загрузке YOLO26n подождите)',compareFailed:'Не удалось сравнить модели.',compareLine:'{model}: объектов {count} · {time} мс',compareObjects:'Найденные объекты',compareEmpty:'Объекты не найдены.',compareObject:'{label} · уверенность {confidence}% · положение: {position} · рамка: {box}',confidence:'Уверенность {value} процентов.',speechUnavailable:'Озвучивание недоступно.',menuOpen:'Открыть меню',menuClose:'Закрыть меню',
    }
  };

  const $ = (selector) => document.querySelector(selector);
  const languageSelect = $('#language');
  const safeGet = (key) => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const safeSet = (key, value) => { try { localStorage.setItem(key, value); } catch (_) { /* Settings still work for this visit. */ } };
  const getLanguage = () => languageSelect.value === 'ru' ? 'ru' : 'kk';
  const tr = (key, values = {}) => Object.entries(values).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), words[getLanguage()][key] || key);

  const video = $('#camera'), start = $('#start'), stop = $('#stop'), switchCamera = $('#switch-camera');
  const compareButton = $('#compare'), readTextButton = $('#read-text'), status = $('#status');
  const result = $('#result'), detail = $('#detail'), announcer = $('#announcer'), placeholder = $('#placeholder'), live = $('#live');
  const voice = $('#voice'), voiceTest = $('#voice-test'), comparison = $('#comparison'), ocrResult = $('#ocr-result');
  const volumeControl = $('#speech-volume'), rateControl = $('#speech-rate'), detailControl = $('#speech-detail');
  const textScale = $('#text-scale'), textScaleValue = $('#text-scale-value'), contrastControl = $('#high-contrast');
  const canvas = document.createElement('canvas'), overlay = $('#overlay'), overlayContext = overlay.getContext('2d');
  let stream = null, timer = null, busy = false, lastDetectionAt = 0, lastAnnouncementKey = null, facingMode = 'environment', currentObjects = [];
  const lastSpeechByMessage = new Map(), speechQueue = [], speechCooldownMs = 7000;
  let currentSpeechPriority = 99, audioContext = null;

  languageSelect.value = safeGet('sezun-language') === 'ru' ? 'ru' : 'kk';
  for (const [control, key, fallback] of [[volumeControl,'volume','0.8'],[rateControl,'rate','1'],[detailControl,'detail','short']]) {
    const stored = safeGet(`sezun-${key}`);
    const hasValue = !control.options?.length || Array.from(control.options).some(option => option.value === stored);
    if (stored !== null && hasValue) control.value = stored;
    else control.value = fallback;
  }
  const storedScale = Number(safeGet('sezun-text-scale'));
  textScale.value = storedScale >= 100 && storedScale <= 140 ? String(storedScale) : '100';
  contrastControl.checked = safeGet('sezun-high-contrast') === 'true';
  voice.checked = safeGet('sezun-speak') !== 'false';
  document.body.classList.toggle('high-contrast', contrastControl.checked);

  function updateTextScale() {
    const size = Number(textScale.value);
    document.documentElement.style.setProperty('--font-scale', String(size / 100));
    textScaleValue.value = `${size}%`;
    safeSet('sezun-text-scale', String(size));
  }
  function updateSettingLabels() {
    $('#volume-value').value = `${Math.round(Number(volumeControl.value) * 100)}%`;
    $('#rate-value').value = `${Number(rateControl.value).toFixed(2).replace(/0$/, '')}×`;
    updateTextScale();
  }
  function localizePage() {
    const language = getLanguage();
    document.documentElement.lang = language;
    document.title = language === 'ru' ? 'SezUn — помощник по зрению' : 'SezUn — көру көмекшісі';
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const value = words[language][element.dataset.i18n];
      if (value) element.textContent = value;
    });
    $('#hero-title').textContent = tr('heroTitle');
    $('#language').setAttribute('aria-label', language === 'ru' ? 'Язык сайта и речи' : 'Сайт және дауыс тілі');
    $('#camera').setAttribute('aria-label', language === 'ru' ? 'Прямое видео с камеры' : 'Камерадан тікелей көрініс');
    $('#assistant').setAttribute('aria-label', language === 'ru' ? 'Камера-помощник' : 'Камера көмекшісі');
    document.querySelector('.main-nav').setAttribute('aria-label', language === 'ru' ? 'Основная навигация' : 'Негізгі навигация');
    document.querySelector('.camera-panel').setAttribute('aria-label', language === 'ru' ? 'Изображение с камеры' : 'Камера көрінісі');
    $('#results-panel')?.setAttribute('aria-label', language === 'ru' ? 'Результаты распознавания и настройки' : 'Анықтау нәтижелері мен баптаулар');
    $('#menu-toggle').setAttribute('aria-label', $('#menu-toggle').getAttribute('aria-expanded') === 'true' ? tr('menuClose') : tr('menuOpen'));
    safeSet('sezun-language', language);
    updateCameraLabel();
  }
  function updateCameraLabel() {
    switchCamera.textContent = facingMode === 'environment'
      ? (getLanguage() === 'ru' ? 'Переключить камеру' : 'Камераны ауыстыру')
      : (getLanguage() === 'ru' ? 'Вернуться к основной камере' : 'Негізгі камераға қайту');
  }
  function setStatus(text, isError = false) {
    status.textContent = text;
    status.dataset.state = isError ? 'error' : 'info';
  }
  function clearSpeechQueue() {
    speechQueue.length = 0;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    currentSpeechPriority = 99;
  }

  updateSettingLabels();
  localizePage();
  for (const [control, key] of [[volumeControl,'volume'],[rateControl,'rate'],[detailControl,'detail']]) {
    control.addEventListener('input', () => { safeSet(`sezun-${key}`, control.value); updateSettingLabels(); });
  }
  textScale.addEventListener('input', updateTextScale);
  contrastControl.addEventListener('change', () => {
    document.body.classList.toggle('high-contrast', contrastControl.checked);
    safeSet('sezun-high-contrast', String(contrastControl.checked));
  });
  $('#reset-settings').addEventListener('click', () => {
    for (const key of ['volume','rate','detail','text-scale','high-contrast','speak']) {
      try { localStorage.removeItem(`sezun-${key}`); } catch (_) { /* Ignore unavailable storage. */ }
    }
    volumeControl.value = '0.8'; rateControl.value = '1'; detailControl.value = 'short';
    textScale.value = '100'; contrastControl.checked = false; voice.checked = true; languageSelect.value = 'kk';
    document.body.classList.remove('high-contrast'); localizePage(); updateSettingLabels();
  });
  languageSelect.addEventListener('change', () => {
    localizePage(); lastSpeechByMessage.clear(); lastAnnouncementKey = null; clearSpeechQueue();
    setStatus(tr('languageChanged'));
    if (stream) scan();
    else { currentObjects = []; result.textContent = tr('noObjects'); detail.textContent = tr('resultHint'); }
  });
  voice.addEventListener('change', () => { safeSet('sezun-speak', String(voice.checked)); if (!voice.checked) clearSpeechQueue(); });
  $('#menu-toggle').addEventListener('click', () => {
    const isOpen = $('#menu-toggle').getAttribute('aria-expanded') !== 'true';
    $('#menu-toggle').setAttribute('aria-expanded', String(isOpen));
    $('#menu-toggle').setAttribute('aria-label', tr(isOpen ? 'menuClose' : 'menuOpen'));
    $('.topbar').classList.toggle('nav-open', isOpen);
  });
  document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
    $('.topbar').classList.remove('nav-open'); $('#menu-toggle').setAttribute('aria-expanded', 'false');
    $('#menu-toggle').setAttribute('aria-label', tr('menuOpen'));
  }));

  function drawBoxes(objects) {
    const rect = overlay.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    overlay.width = Math.round(rect.width * dpr); overlay.height = Math.round(rect.height * dpr);
    overlayContext.setTransform(dpr, 0, 0, dpr, 0, 0); overlayContext.clearRect(0, 0, rect.width, rect.height);
    if (!video.videoWidth || !video.videoHeight) return;
    const scale = Math.min(rect.width / video.videoWidth, rect.height / video.videoHeight);
    const offsetX = (rect.width - video.videoWidth * scale) / 2, offsetY = (rect.height - video.videoHeight * scale) / 2;
    objects.forEach(item => {
      const [x1, y1, x2, y2] = item.box.map(Number), x = offsetX + x1 * scale, y = offsetY + y1 * scale, w = (x2 - x1) * scale, h = (y2 - y1) * scale;
      overlayContext.strokeStyle = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#c5f36b';
      overlayContext.lineWidth = Math.max(3, 2.5 * dpr); overlayContext.strokeRect(x, y, w, h);
      const tag = `${item.label} · ${Math.round(item.confidence * 100)}%`, fontSize = 15;
      overlayContext.font = `700 ${fontSize}px system-ui`; const labelWidth = overlayContext.measureText(tag).width + 12;
      overlayContext.fillStyle = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#c5f36b';
      overlayContext.fillRect(x, Math.max(offsetY, y - 25), labelWidth, 23);
      overlayContext.fillStyle = getComputedStyle(document.body).getPropertyValue('--accent-ink').trim() || '#142017';
      overlayContext.fillText(tag, x + 6, Math.max(offsetY + 17, y - 8));
    });
  }
  if ('ResizeObserver' in window) new ResizeObserver(() => drawBoxes(currentObjects)).observe($('#assistant'));

  function say(text, force = false) {
    if (!force && !voice.checked) return false;
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      setStatus(tr('browserNoSpeech'), true); return false;
    }
    const language = getLanguage(), prefix = language === 'ru' ? 'ru' : 'kk';
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'ru' ? 'ru-RU' : 'kk-KZ';
    utterance.rate = Number(rateControl.value); utterance.volume = Number(volumeControl.value);
    const selectedVoice = speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith(prefix));
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.onstart = () => setStatus(selectedVoice ? tr('speaking') : tr('voiceMissing'));
    utterance.onerror = () => setStatus(tr('speechError'), true);
    speechSynthesis.resume(); speechSynthesis.speak(utterance); return utterance;
  }
  function unlockAudio() {
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === 'suspended') audioContext.resume();
    } catch (_) { /* Browser may not support Web Audio. */ }
  }
  function playPriorityTone(priority) {
    if (priority > 2) return;
    try {
      unlockAudio();
      const oscillator = audioContext.createOscillator(), gain = audioContext.createGain();
      oscillator.frequency.value = priority === 1 ? 880 : 660;
      gain.gain.value = Math.min(0.12, Number(volumeControl.value) * 0.12);
      oscillator.connect(gain); gain.connect(audioContext.destination); oscillator.start(); oscillator.stop(audioContext.currentTime + 0.1);
    } catch (_) { /* Speech still works if Web Audio is unavailable. */ }
  }
  function speakNext() {
    if (!('speechSynthesis' in window)) { speechQueue.length = 0; return; }
    if (!voice.checked || !speechQueue.length || speechSynthesis.speaking) return;
    const next = speechQueue.shift(); currentSpeechPriority = next.priority; playPriorityTone(next.priority);
    const utterance = say(next.text);
    if (!utterance) { currentSpeechPriority = 99; return; }
    utterance.onend = () => { currentSpeechPriority = 99; speakNext(); };
    utterance.onerror = () => { currentSpeechPriority = 99; speakNext(); };
  }
  function queueSpeech(objects) {
    if (!voice.checked) return;
    const now = Date.now();
    const eligible = objects.map(item => ({...item, priority:Number(item.priority) || 4}))
      .filter(item => now - (lastSpeechByMessage.get(`${item.class_name}|${item.position}`) || 0) >= speechCooldownMs)
      .sort((a,b) => a.priority - b.priority || b.confidence - a.confidence);
    for (const item of eligible.slice(0, 3)) {
      const key = `${item.class_name}|${item.position}`;
      if (speechQueue.some(queued => queued.key === key)) continue;
      const confidenceText = tr('confidence', {value:Math.round(item.confidence * 100)});
      const phrase = detailControl.value === 'full' ? `${item.message} ${confidenceText}` : item.message;
      if (item.priority < currentSpeechPriority && speechSynthesis.speaking) {
        speechSynthesis.cancel(); speechQueue.unshift({key, priority:item.priority, text:phrase}); currentSpeechPriority = item.priority;
      } else speechQueue.push({key, priority:item.priority, text:phrase});
      lastSpeechByMessage.set(key, now);
    }
    speechQueue.sort((a,b) => a.priority - b.priority); speakNext();
  }
  voiceTest.addEventListener('click', () => { unlockAudio(); clearSpeechQueue(); say(tr('voiceTest'), true); });

  function captureFrame(quality = .78) {
    if (!video.videoWidth || !video.videoHeight) throw new Error(tr('cameraFailed'));
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    canvas.getContext('2d', {willReadFrequently:false}).drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', quality);
  }
  async function postFrame(path, body) {
    const response = await fetch(path, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || (getLanguage() === 'ru' ? 'Запрос не выполнен.' : 'Сұрау орындалмады.'));
    return data;
  }
  function renderResults(objects, meta) {
    currentObjects = objects;
    if (!objects.length) {
      result.textContent = tr('noneFound');
      detail.textContent = tr('noneHint');
      if (meta) detail.textContent += ` ${tr('frameInfo',{model:meta.model,width:meta.frame_width,height:meta.frame_height,time:meta.inference_ms,threshold:Math.round(meta.confidence_threshold * 100)})}`;
      return;
    }
    result.textContent = objects.slice(0, 5).map(item => `${item.message} (${Math.round(item.confidence * 100)}%)`).join(' ');
    detail.textContent = `${tr('foundCount',{count:objects.length})} ${meta ? tr('frameInfo',{model:meta.model,width:meta.frame_width,height:meta.frame_height,time:meta.inference_ms,threshold:Math.round(meta.confidence_threshold * 100)}) : ''}`;
  }
  function announceScene(objects) {
    const key = objects.slice(0, 3).map(item => `${item.class_name}|${item.position}`).join(';') || 'none';
    if (key === lastAnnouncementKey) return false;
    lastAnnouncementKey = key;
    announcer.textContent = objects.length
      ? objects.slice(0, 3).map(item => item.message).join(' ')
      : tr('noneFound');
    return true;
  }
  readTextButton.addEventListener('click', async () => {
    if (!stream || busy || video.readyState < 2) return;
    busy = true; readTextButton.disabled = true; ocrResult.textContent = tr('ocrWorking'); setStatus(tr('ocrWorking'));
    try {
      const data = await postFrame('/read-text', {image:captureFrame(.82)});
      ocrResult.textContent = data.lines?.length ? data.lines.map(line => `${line.text} · ${Math.round(line.confidence * 100)}%`).join('\n') : tr('ocrNone');
      if (data.text) { say(data.text.slice(0, 220)); setStatus(tr('ocrReady')); }
      else setStatus(tr('ocrNone'));
    } catch (error) { ocrResult.textContent = error.message || tr('ocrFailed'); setStatus(error.message || tr('ocrFailed'), true); }
    finally { busy = false; readTextButton.disabled = !stream; }
  });
  compareButton.addEventListener('click', async () => {
    if (!stream || busy || video.readyState < 2) return;
    busy = true; compareButton.disabled = true; comparison.replaceChildren(); const waiting = document.createElement('p'); waiting.className = 'result-detail'; waiting.textContent = tr('compareWorking'); comparison.append(waiting);
    try {
      const data = await postFrame('/compare', {image:captureFrame(.72),language:getLanguage()});
      comparison.replaceChildren();
      data.models.forEach(item => {
        const card = document.createElement('section'); card.className = 'comparison-card';
        const title = document.createElement('h4'); title.textContent = item.model; card.append(title);
        const summary = document.createElement('p'); summary.className = 'comparison-card-summary'; summary.textContent = tr('compareLine',{model:item.model,count:item.count,time:item.inference_ms}); card.append(summary);
        const heading = document.createElement('p'); heading.className = 'comparison-card-summary'; heading.textContent = tr('compareObjects'); card.append(heading);
        if (!item.objects.length) { const empty = document.createElement('p'); empty.className = 'comparison-empty'; empty.textContent = tr('compareEmpty'); card.append(empty); }
        else { const list = document.createElement('ul'); list.className = 'comparison-list'; item.objects.forEach(object => { const row = document.createElement('li'); row.textContent = tr('compareObject',{label:object.label,confidence:Math.round(object.confidence*100),position:object.position,box:object.box.join(', ')}); list.append(row); }); card.append(list); }
        comparison.append(card);
      });
    } catch (error) { comparison.textContent = error.message || tr('compareFailed'); }
    finally { busy = false; compareButton.disabled = !stream; }
  });

  async function scan() {
    if (!stream || busy || video.readyState < 2) return;
    busy = true;
    try {
      const data = await postFrame('/detect', {image:captureFrame(.72),language:getLanguage()});
      const objects = data.objects || []; drawBoxes(objects); renderResults(objects, data);
      const sceneChanged = announceScene(objects);
      if (!objects.length) {
        if (Date.now() - lastDetectionAt > 5000) lastSpeechByMessage.clear();
        if (sceneChanged) setStatus(tr('frameChecked'));
        return;
      }
      lastDetectionAt = Date.now(); queueSpeech(objects);
    } catch (error) { setStatus(error.message || tr('scanError'), true); }
    finally { busy = false; }
  }
  function stopCamera({message = true} = {}) {
    clearInterval(timer); timer = null; lastSpeechByMessage.clear(); lastDetectionAt = 0; clearSpeechQueue();
    if (stream) stream.getTracks().forEach(track => track.stop());
    stream = null; video.srcObject = null; video.classList.remove('active'); placeholder.hidden = false; live.hidden = true;
    currentObjects = []; lastAnnouncementKey = null; announcer.textContent = ''; overlayContext.clearRect(0, 0, overlay.width, overlay.height);
    start.disabled = false; stop.disabled = true; switchCamera.disabled = true; compareButton.disabled = true; readTextButton.disabled = true;
    if (message) setStatus(tr('cameraStopped'));
  }
  async function openCamera() {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error(tr('cameraUnsupported'));
    const requestedMode = facingMode;
    const nextStream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:requestedMode},width:{ideal:1280},height:{ideal:720}},audio:false});
    stream = nextStream;
    const track = stream.getVideoTracks()[0];
    track?.addEventListener('ended', () => { if (stream?.getVideoTracks().includes(track)) stopCamera({message:false}), setStatus(tr('cameraMissing'), true); }, {once:true});
    video.srcObject = stream;
    try { await video.play(); } catch (error) { stopCamera({message:false}); throw error; }
    video.classList.add('active'); placeholder.hidden = true; live.hidden = false;
    start.disabled = true; stop.disabled = false; switchCamera.disabled = false; compareButton.disabled = false; readTextButton.disabled = false;
    updateCameraLabel(); setStatus(tr('cameraChanged')); timer = setInterval(scan, 1300); scan();
  }
  start.addEventListener('click', async () => {
    unlockAudio(); start.disabled = true; setStatus(getLanguage() === 'ru' ? 'Подключаем камеру…' : 'Камераға қосылып жатыр…');
    try { await openCamera(); }
    catch (error) {
      start.disabled = false;
      const messages = {NotAllowedError:tr('cameraDenied'),NotFoundError:tr('cameraMissing'),NotReadableError:tr('cameraBusy'),OverconstrainedError:tr('cameraFailed')};
      setStatus(messages[error.name] || error.message || tr('cameraFailed'), true);
    }
  });
  switchCamera.addEventListener('click', async () => {
    const previousMode = facingMode;
    clearInterval(timer); timer = null; clearSpeechQueue();
    if (stream) stream.getTracks().forEach(track => track.stop());
    stream = null; video.srcObject = null; switchCamera.disabled = true; stop.disabled = true; compareButton.disabled = true; readTextButton.disabled = true;
    setStatus(tr('cameraSwitching')); facingMode = previousMode === 'environment' ? 'user' : 'environment';
    try { await openCamera(); }
    catch (error) {
      facingMode = previousMode; start.disabled = false; video.classList.remove('active'); placeholder.hidden = false; live.hidden = true;
      switchCamera.disabled = true; stop.disabled = true; compareButton.disabled = true; readTextButton.disabled = true;
      setStatus(tr('cameraFailed'), true);
    }
  });
  stop.addEventListener('click', () => stopCamera());
  window.addEventListener('pagehide', () => { clearInterval(timer); if (stream) stream.getTracks().forEach(track => track.stop()); if ('speechSynthesis' in window) speechSynthesis.cancel(); });
})();
