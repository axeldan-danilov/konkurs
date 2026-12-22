// ===== Данные сказок =====
const stories = {
  kolobok: {
    id: 'kolobok',
    title: 'Колобок',
    country: '🇷🇺 Русская сказка',
    emoji: '🦊',
    preview: 'Жил-был Колобок. Он укатился от бабушки и дедушки. Встретил зайца, волка, медведя… А лиса оказалась хитрее всех!',
    text: `
      <p>Жили-были дед да баба. Попросил дед бабу испечь колобок.</p>
      <p>Баба замесила тесто, испекла колобок и положила на окошко остывать.</p>
      <p>Колобок полежал-полежал — и вдруг покатился! С окошка на лавку, с лавки на пол, а потом и за дверь.</p>
      <p>Катится Колобок по дороге, а навстречу ему зайчик:</p>
      <p>— Колобок, Колобок, я тебя съем!</p>
      <p>— Не ешь меня, зайчик! Я тебе песенку спою!</p>
      <p>И укатился Колобок дальше.</p>
      <p>Встретил он волка, потом медведя — всех обманул песенкой.</p>
      <p>А вот лиса оказалась хитрая. Она попросила Колобка сесть ей на нос… и ам!</p>
      <p>Вот и сказке конец, а кто слушал — молодец!</p>
    `
  },
  teremok: {
    id: 'teremok',
    title: 'Теремок',
    country: '🇷🇺 Русская сказка',
    emoji: '🏠',
    preview: 'В поле стоял маленький теремок. Сначала в него поселилась мышка, потом лягушка, зайчик, лисичка и волк. А потом пришёл медведь…',
    text: `
      <p>Стоит в поле теремок. Прискакала к нему мышка-норушка и спросила:</p>
      <p>— Кто-кто в теремочке живёт?</p>
      <p>Никто не ответил. Мышка и поселилась там.</p>
      <p>Потом прискакала лягушка-квакушка. Потом зайчик-побегайчик, лисичка-сестричка и волчок-серый бочок.</p>
      <p>Все вместе жили-поживали, песни пели.</p>
      <p>А тут идёт мимо медведь косолапый. Залез на крышу — и раздавил теремок!</p>
      <p>Звери испугались, а потом вместе построили новый теремок — ещё лучше прежнего!</p>
      <p>И стали жить-поживать да добра наживать.</p>
    `
  },
  tortoise: {
    id: 'tortoise',
    title: 'Как черепаха перехитрила слона',
    country: '🌍 Африканская сказка',
    emoji: '🐢',
    preview: 'Слон хвастался своей силой. А умная черепаха решила его проучить. Она предложила перетянуть канат…',
    text: `
      <p>Жил в африканской саванне огромный слон. Он очень любил хвастаться:</p>
      <p>— Я самый сильный! Никто меня не победит!</p>
      <p>Маленькая черепаха услышала это и сказала:</p>
      <p>— А давай проверим! Перетянем канат.</p>
      <p>Слон засмеялся, но согласился.</p>
      <p>Черепаха попросила друга-бегемота помочь. Она привязала канат к бегемоту в реке, а другой конец — к слону в саванне.</p>
      <p>Когда слон потянул — бегемот тоже потянул. Оба думали, что тянут черепаху!</p>
      <p>Они тянули так сильно, что оба устали и упали.</p>
      <p>А черепаха спокойно сказала:</p>
      <p>— Видите? Ум важнее силы!</p>
      <p>С тех пор слон стал скромнее.</p>
    `
  },
  momotaro: {
    id: 'momotaro',
    title: 'Момотаро',
    country: '🇯🇵 Японская сказка',
    emoji: '🍑',
    preview: 'Из большого персика появился мальчик Момотаро. Он отправился на остров они, чтобы победить злых демонов, и завёл верных друзей.',
    text: `
      <p>Жили-были старик со старухой. Однажды старуха нашла в реке огромный персик.</p>
      <p>Она принесла его домой, разрезала — а из персика выскочил мальчик!</p>
      <p>— Меня зовут Момотаро! — сказал он. — Я пришёл помочь вам.</p>
      <p>Момотаро быстро вырос. Он решил победить злых они (демонов), которые жили на далёком острове.</p>
      <p>По дороге он встретил собаку, обезьяну и фазана. Он угостил их вкусными лепёшками, и они стали его друзьями.</p>
      <p>Вместе герои добрались до острова, победили они и забрали сокровища.</p>
      <p>Момотаро вернулся домой героем. А собака, обезьяна и фазан остались его лучшими друзьями навсегда!</p>
    `
  },
  goats: {
    id: 'goats',
    title: 'Три козлёнка',
    country: '🇳🇴 Скандинавская сказка',
    emoji: '🐐',
    preview: 'Три козлёнка захотели перейти мост, чтобы поесть свежей травы. Но под мостом жил страшный тролль…',
    text: `
      <p>Жили-были три козлёнка: младший, средний и самый большой.</p>
      <p>Они захотели перейти мост на зелёный луг, где росла самая вкусная трава.</p>
      <p>Но под мостом жил злой тролль. Он рычал:</p>
      <p>— Кто ходит по моему мосту? Я вас съем!</p>
      <p>Сначала пошёл самый маленький козлёнок. Он сказал:</p>
      <p>— Не ешь меня! Подожди старшего брата — он пожирнее!</p>
      <p>Тролль согласился. Потом средний козлёнок сказал то же самое.</p>
      <p>А когда пришёл самый большой козлёнок, он боднул тролля рогами и сбросил его в воду!</p>
      <p>С тех пор козлята спокойно ходили по мосту и ели вкусную траву.</p>
    `
  },
  coyote: {
    id: 'coyote',
    title: 'Койот и звёзды',
    country: '🪶 Сказка индейцев',
    emoji: '🐺',
    preview: 'Койот очень хотел, чтобы на небе было много ярких звёзд. Он решил помочь… но получилось немного по-другому!',
    text: `
      <p>Давным-давно небо было совсем тёмным. Люди и животные грустили по ночам.</p>
      <p>Мудрецы решили разложить на небе красивые узоры из сверкающих камешков-звёзд.</p>
      <p>Они долго и аккуратно раскладывали звёзды.</p>
      <p>А Койот очень торопился. Ему не терпелось увидеть яркое небо!</p>
      <p>— Давайте быстрее! — кричал он.</p>
      <p>И вдруг схватил мешок со звёздами и тряхнул его изо всех сил.</p>
      <p>Звёзды разлетелись по всему небу в беспорядке!</p>
      <p>Сначала все расстроились. Но потом увидели, как красиво мерцают звёзды вразброс.</p>
      <p>— Спасибо, Койот! — сказали все. — Теперь небо стало волшебным!</p>
      <p>С тех пор Койот гордится, что помог создать Млечный Путь.</p>
    `
  }
};

// ===== Звуки (Web Audio API) =====
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playDing() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.frequency.value = 880;
  osc.type = 'sine';
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.3);
}

function playYay() {
  const notes = [523, 659, 784, 1046];
  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.value = freq;
    osc.type = 'triangle';
    const t = audioCtx.currentTime + i * 0.12;
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
    osc.start(t);
    osc.stop(t + 0.3);
  });
}

function playWrong() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.frequency.value = 200;
  osc.type = 'sawtooth';
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.4);
}

// ===== Навигация =====
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  playDing();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Звёздочки =====
let stars = parseInt(localStorage.getItem('skazkiStars') || '0');
const readStories = JSON.parse(localStorage.getItem('skazkiRead') || '[]');

function updateStars() {
  document.getElementById('starsCount').textContent = stars;
  if (stars >= 5) {
    document.getElementById('surpriseModal').classList.remove('hidden');
    playYay();
  }
}

function addStar(storyId) {
  if (!readStories.includes(storyId)) {
    readStories.push(storyId);
    stars = Math.min(stars + 1, 5);
    localStorage.setItem('skazkiStars', stars);
    localStorage.setItem('skazkiRead', JSON.stringify(readStories));
    updateStars();
    return true;
  }
  return false;
}

function closeSurprise() {
  document.getElementById('surpriseModal').classList.add('hidden');
  // Можно сбросить, но оставим как достижение
}

// ===== Рендер карточек =====
function renderStories() {
  const grid = document.getElementById('storiesGrid');
  grid.innerHTML = '';
  Object.values(stories).forEach(s => {
    const card = document.createElement('div');
    card.className = 'story-card';
    card.innerHTML = `
      <div class="story-card-emoji">${s.emoji}</div>
      <div class="story-card-body">
        <div class="story-card-title">${s.title}</div>
        <div class="story-card-country">${s.country}</div>
        <div class="story-card-preview">${s.preview}</div>
        <button class="big-btn" onclick="openStory('${s.id}')">Читать</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===== Открыть сказку =====
function openStory(id) {
  const s = stories[id];
  if (!s) return;
  const content = document.getElementById('storyContent');
  const alreadyRead = readStories.includes(id);
  content.innerHTML = `
    <div class="story-full-emoji">${s.emoji}</div>
    <h2 class="story-full-title">${s.title}</h2>
    <div class="story-full-country">${s.country}</div>
    <div class="story-full-text">${s.text}</div>
    <div class="star-reward">
      ${alreadyRead 
        ? '<p>Ты уже читал эту сказку! ⭐</p>' 
        : `<p>Ты прочитал сказку!</p>
           <div class="big-star">⭐</div>
           <p>Получай звёздочку!</p>
           <button class="big-btn" onclick="claimStar('${id}')">Забрать звёздочку</button>`}
    </div>
  `;
  showSection('story-view');
}

function claimStar(id) {
  if (addStar(id)) {
    playYay();
    openStory(id); // обновить
  }
}

// ===== Случайная сказка =====
function randomStory() {
  const ids = Object.keys(stories);
  const randomId = ids[Math.floor(Math.random() * ids.length)];
  openStory(randomId);
}

// ===== Викторина =====
const quizData = [
  { emoji: '🦊', question: 'Кто хитростью съел Колобка?', options: ['Заяц', 'Лиса', 'Волк'], answer: 1 },
  { emoji: '🏠', question: 'Кто раздавил теремок?', options: ['Волк', 'Медведь', 'Лиса'], answer: 1 },
  { emoji: '🐢', question: 'Кто перехитрил слона?', options: ['Заяц', 'Черепаха', 'Лев'], answer: 1 },
  { emoji: '🍑', question: 'Из чего появился Момотаро?', options: ['Из яблока', 'Из персика', 'Из арбуза'], answer: 1 },
  { emoji: '🐐', question: 'Кто жил под мостом у козлят?', options: ['Дракон', 'Тролль', 'Ведьма'], answer: 1 },
  { emoji: '🐺', question: 'Кто разбросал звёзды по небу?', options: ['Орёл', 'Койот', 'Медведь'], answer: 1 },
  { emoji: '🦊', question: 'Как звали главного героя русской сказки про колобок?', options: ['Пряник', 'Колобок', 'Булочка'], answer: 1 },
  { emoji: '🍑', question: 'Кто помогал Момотаро?', options: ['Собака, обезьяна и фазан', 'Кот и мышка', 'Медведь и волк'], answer: 0 }
];

let currentQuiz = 0;
let quizScore = 0;
let answered = false;

function loadQuiz() {
  answered = false;
  const q = quizData[currentQuiz];
  document.getElementById('quizImage').textContent = q.emoji;
  document.getElementById('quizQuestion').textContent = q.question;
  document.getElementById('quizFeedback').textContent = '';
  document.getElementById('nextQuizBtn').style.display = 'none';
  
  const opts = document.getElementById('quizOptions');
  opts.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(i);
    opts.appendChild(btn);
  });
}

function checkAnswer(idx) {
  if (answered) return;
  answered = true;
  const q = quizData[currentQuiz];
  const buttons = document.querySelectorAll('.quiz-option');
  
  buttons.forEach((btn, i) => {
    if (i === q.answer) btn.classList.add('correct');
    if (i === idx && i !== q.answer) btn.classList.add('wrong');
  });

  if (idx === q.answer) {
    quizScore++;
    document.getElementById('quizScore').textContent = quizScore;
    document.getElementById('quizFeedback').textContent = '🎉 Правильно! Ура!';
    document.getElementById('quizFeedback').style.color = '#6BCB77';
    playYay();
  } else {
    document.getElementById('quizFeedback').textContent = 'Попробуй ещё раз в следующий раз!';
    document.getElementById('quizFeedback').style.color = '#FF6B6B';
    playWrong();
  }
  document.getElementById('nextQuizBtn').style.display = 'inline-block';
}

function nextQuiz() {
  currentQuiz = (currentQuiz + 1) % quizData.length;
  loadQuiz();
  playDing();
}

// ===== Раскраски =====
let currentColor = '#FF6B6B';
let isDrawing = false;

function initCanvas() {
  const canvas = document.getElementById('colorCanvas');
  const ctx = canvas.getContext('2d');
  
  // Адаптивный размер
  function resize() {
    const maxW = Math.min(500, window.innerWidth - 40);
    canvas.style.width = maxW + 'px';
  }
  resize();
  window.addEventListener('resize', resize);

  // Выбор цвета
  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      currentColor = btn.dataset.color;
      playDing();
    });
  });
  document.querySelector('.color-btn').classList.add('selected');

  // Рисование
  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  function start(e) {
    isDrawing = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function draw(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.strokeStyle = currentColor;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function stop() {
    isDrawing = false;
    ctx.beginPath();
  }

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stop);
  canvas.addEventListener('mouseout', stop);
  canvas.addEventListener('touchstart', start, {passive: false});
  canvas.addEventListener('touchmove', draw, {passive: false});
  canvas.addEventListener('touchend', stop);

  loadColoring('kolobok');
}

function loadColoring(type) {
  document.querySelectorAll('.color-select-btn').forEach(b => b.classList.remove('active'));
  event?.target?.classList?.add('active');

  const canvas = document.getElementById('colorCanvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#FFFDF5';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Рисуем контуры персонажей
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (type === 'kolobok') {
    // Колобок
    ctx.beginPath();
    ctx.arc(250, 200, 100, 0, Math.PI * 2);
    ctx.stroke();
    // Глаза
    ctx.beginPath();
    ctx.arc(220, 180, 12, 0, Math.PI * 2);
    ctx.arc(280, 180, 12, 0, Math.PI * 2);
    ctx.stroke();
    // Улыбка
    ctx.beginPath();
    ctx.arc(250, 210, 40, 0.2, Math.PI - 0.2);
    ctx.stroke();
    // Румяна
    ctx.beginPath();
    ctx.arc(195, 210, 15, 0, Math.PI * 2);
    ctx.arc(305, 210, 15, 0, Math.PI * 2);
    ctx.stroke();
  } else if (type === 'tortoise') {
    // Черепаха
    ctx.beginPath();
    ctx.ellipse(250, 220, 110, 70, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Голова
    ctx.beginPath();
    ctx.arc(250, 130, 40, 0, Math.PI * 2);
    ctx.stroke();
    // Глаза
    ctx.beginPath();
    ctx.arc(235, 120, 8, 0, Math.PI * 2);
    ctx.arc(265, 120, 8, 0, Math.PI * 2);
    ctx.stroke();
    // Ноги
    [[160, 260], [200, 280], [300, 280], [340, 260]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.stroke();
    });
    // Узор на панцире
    ctx.beginPath();
    ctx.moveTo(180, 200);
    ctx.lineTo(320, 200);
    ctx.moveTo(250, 160);
    ctx.lineTo(250, 280);
    ctx.stroke();
  } else if (type === 'momotaro') {
    // Персик / мальчик
    ctx.beginPath();
    ctx.arc(250, 200, 90, 0, Math.PI * 2);
    ctx.stroke();
    // Лист
    ctx.beginPath();
    ctx.ellipse(250, 100, 30, 50, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Лицо
    ctx.beginPath();
    ctx.arc(230, 180, 10, 0, Math.PI * 2);
    ctx.arc(270, 180, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(250, 210, 25, 0.1, Math.PI - 0.1);
    ctx.stroke();
  } else if (type === 'goats') {
    // Козлёнок
    ctx.beginPath();
    ctx.ellipse(250, 230, 80, 60, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Голова
    ctx.beginPath();
    ctx.arc(250, 140, 45, 0, Math.PI * 2);
    ctx.stroke();
    // Рога
    ctx.beginPath();
    ctx.moveTo(220, 110);
    ctx.quadraticCurveTo(200, 60, 230, 90);
    ctx.moveTo(280, 110);
    ctx.quadraticCurveTo(300, 60, 270, 90);
    ctx.stroke();
    // Глаза
    ctx.beginPath();
    ctx.arc(235, 135, 8, 0, Math.PI * 2);
    ctx.arc(265, 135, 8, 0, Math.PI * 2);
    ctx.stroke();
    // Ноги
    [[190, 290], [230, 300], [270, 300], [310, 290]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.moveTo(x, 260);
      ctx.lineTo(x, y);
      ctx.stroke();
    });
  }
  playDing();
}

function clearCanvas() {
  loadColoring(document.querySelector('.color-select-btn.active')?.textContent.includes('Колобок') ? 'kolobok' :
               document.querySelector('.color-select-btn.active')?.textContent.includes('Черепаха') ? 'tortoise' :
               document.querySelector('.color-select-btn.active')?.textContent.includes('Момотаро') ? 'momotaro' : 'goats');
}

// ===== Звёзды на фоне =====
function createStars() {
  const bg = document.getElementById('starsBg');
  for (let i = 0; i < 40; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.width = star.style.height = (Math.random() * 4 + 2) + 'px';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    bg.appendChild(star);
  }
}

// ===== Инициализация =====
document.addEventListener('DOMContentLoaded', () => {
  renderStories();
  updateStars();
  loadQuiz();
  initCanvas();
  createStars();
});
