let obj = {}, cnt = 0, ball = 0, running = false, eqSolved = 0;
let eq = null, eqMan = new Equation(), wait = false;
const MAX_EQ = 8;

let music = new Audio('sounds/fon.mp3');
let meow = new Audio('sounds/meow.mp3');
let shoot = new Audio('sounds/shoot.mp3');

function startGame() {
    document.getElementById('preloader').style.display = 'none';
    running = true; ball = 0; eqSolved = 0; cnt = 0; obj = {};
    updateScore(); createCat(); loadEq(); 
    music.loop = true; music.play();
    loop();
}

function createCat() {
    const cat = new c0(cnt++, 0);
    cat.x = innerWidth/2; cat.y = innerHeight-150;
    cat.w = cat.h = 160; cat.picture.classList.add('weapon');
    obj[cat.id] = cat;
    
    document.onmousemove = e => cat.x = Math.max(80, Math.min(e.clientX, innerWidth-80));
    document.onclick = () => createPaw(cat.x, cat.y);
}

function createPaw(x, y) {
    shoot.currentTime = 0; shoot.play();
    const paw = new c_ally(cnt++, 2000);
    paw.x = x; paw.y = y; paw.w = paw.h = 60;
    paw.picture.classList.add('ally'); obj[paw.id] = paw;
}

function handleHit(a, o) {
    const bang = new c0(cnt++, 500);
    bang.x = o.x; bang.y = o.y; bang.w = bang.h = 140;
    bang.picture.classList.add('bang'); obj[bang.id] = bang;
    
    if (o.isCorrect) {
        ball += 5; eqSolved++;
        setColor('schet', 'gold'); setColor('zadanie', 'lime');
        wait = true;
        meow.currentTime = 0; meow.play();
        
        if (eqSolved >= MAX_EQ) { showResults(); return; }
        
        setTimeout(() => {
            Object.values(obj).forEach(o => 
                o.picture?.classList.contains('opponent') && (o.удалить_объект(), delete obj[o.id])
            );
            loadEq();
        }, 1000);
    } else {
        ball = Math.max(0, ball - 2);
        setColor('schet', 'red'); setColor('zadanie', 'red');
        setTimeout(() => setColor('zadanie', 'rgb(24, 242, 253)'), 1000);
    }
    
    updateScore();
    removeObj(a); removeObj(o);
}

function showResults() {
    running = false;
    music.pause();
    
    const results = document.createElement('div');
    results.id = 'gameResults'; 
    results.style.cssText = style.results;
    results.innerHTML = `
        <h1 style="${style.h1}">🎮 ИГРА ЗАВЕРШЕНА</h1>
        <div style="${style.scoreBox}">
            <div style="${style.scoreText}">Счёт: <span style="${style.scoreNum}">${ball}</span></div>
            <div style="${style.maxScoreText}">Максимум: <span style="${style.maxScoreNum}">${MAX_EQ * 5}</span></div>
        </div>
        <button onclick="restartGame()" style="${style.btn}">ИГРАТЬ ЕЩЕ</button>
    `;
    document.getElementById('scene1').appendChild(results);
}

function createButterfly(x, y, answer, correct) {
    const b = new c_opponent(cnt++, 30000);
    b.x = x; b.y = y; b.w = b.h = 100;
    b.alpha = Math.random()*360;
    b.answer = answer; b.isCorrect = correct;
    b.picture.classList.add('opponent');
    
    const span = document.createElement('span');
    span.textContent = answer; span.style.cssText = style.text;
    b.picture.appendChild(span);
    
    obj[b.id] = b;
    return b;
}

function loadEq() {
    wait = false; eq = eqMan.getRandomEquation();
    document.getElementById('zadanie').textContent = `${eqSolved+1}/${MAX_EQ}: ${eq.question}`;
    
    const answers = shuffle([eq.correct, ...eq.wrong]);
    for (let i = 0; i < 6; i++) {
        const x = 100 + (i%3)*250 + Math.random()*80;
        const y = 150 + Math.floor(i/3)*150 + Math.random()*80;
        const answer = answers[i%answers.length];
        createButterfly(x, y, answer, answer === eq.correct);
    }
}

function checkCollisions() {
    for (const a of Object.values(obj)) {
        if (!a.picture?.classList.contains('ally')) continue;
        for (const o of Object.values(obj)) {
            if (!o.picture?.classList.contains('opponent')) continue;
            const dx = a.x - o.x, dy = a.y - o.y;
            if (Math.sqrt(dx*dx + dy*dy) < (a.w/2 + o.w/2)) {
                handleHit(a, o); return;
            }
        }
    }
}

function removeObj(o) { o.удалить_объект(); delete obj[o.id]; }

function setColor(id, color) {
    document.getElementById(id).style.color = color;
}

function updateScore() {
    const el = document.getElementById('schet');
    el.textContent = ball;
    setTimeout(() => el.style.color = 'white', 500);
}

function showResults() {
    running = false;
    const results = document.createElement('div');
    results.id = 'gameResults'; results.style.cssText = style.results;
    results.innerHTML = `
        <h1 style="${style.h1}">🎮 ИГРА ЗАВЕРШЕНА</h1>
        <div style="${style.scoreBox}">
            <div style="${style.scoreText}">БАЛЛЫ: <span style="${style.scoreNum}">${ball}</span></div>
            <div style="${style.eqText}">Уравнений: ${eqSolved}/${MAX_EQ}</div>
        </div>
        <div style="${style.message}">${ball>=40?"✨ Вы гений!":ball>=25?"👍 Отлично!":"💪 Хорошо!"}</div>
        <button onclick="restartGame()" style="${style.btn}" 
                onmouseover="this.style.transform='scale(1.05)'" 
                onmouseout="this.style.transform='scale(1)'">
            ИГРАТЬ ЕЩЕ РАЗ
        </button>
    `;
    document.getElementById('scene1').appendChild(results);
}

function restartGame() {
    const results = document.getElementById('gameResults');
    if (results) results.remove();
    
    Object.values(obj).forEach(o => o.удалить_объект());
    obj = {}; cnt = 0; eqMan.usedEquations = [];
    
    document.getElementById('preloader').style.display = 'none';
    startGame();
}

function loop() {
    if (!running) return;
    Object.values(obj).forEach(o => {
        if (o?.picture?.parentNode) { o.f0?.(); o.f1?.(); }
        else delete obj[o.id];
    });
    if (!wait) checkCollisions();
    requestAnimationFrame(loop);
}

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

const style = {
    text: 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:white;font-weight:bold;font-size:22px;',
    results: `position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
              background:rgba(24, 242, 253,0.95);color:rgb(29,2,138);padding:30px;
              border-radius:15px;text-align:center;z-index:1000;border:4px solid rgb(29,2,138);
              box-shadow:0 0 40px rgba(24,242,253,0.7);min-width:350px;font-family:Arial;`,
    h1: 'font-size:32px;margin-bottom:15px;color:rgb(29,2,138);',
    scoreBox: 'background:rgba(29,2,138,0.9);padding:20px;border-radius:10px;margin-bottom:20px;',
    scoreText: 'color:rgb(24,242,253);font-size:26px;margin:10px 0;',
    scoreNum: 'color:gold;font-size:36px;',
    eqText: 'color:white;font-size:20px;margin:10px 0;',
    message: 'font-size:18px;margin:15px 0;color:rgb(29,2,138);font-weight:bold;padding:10px;background:rgba(255,255,255,0.7);border-radius:8px;',
    btn: `background:linear-gradient(to bottom,rgb(29,2,138),rgb(15,1,90));
          color:rgb(24,242,253);border:none;padding:15px 40px;font-size:24px;
          border-radius:10px;cursor:pointer;margin-top:20px;font-weight:bold;
          transition:all 0.3s;border:2px solid rgb(24,242,253);`
};

window.onload = () => {
    document.getElementById('preloader').onclick = startGame;
};

   