let key = {};
let time = 0;
let opponent = [];
let fireballs = [];
let hero = null;
let gamePaused = false;
let backgroundPosition = 0;
let score = 0;
const worldWidth = 3000;
const scene = document.getElementById('scene1');

function gameLoop() {
    if (gamePaused) return;
    
    if (hero && hero.isActive) {
        handleInput();
        hero.f_move();
        updateCamera();
    } else if (hero && !hero.isActive) {
        gameOver();
        return;
    }
    
    for (let i = opponent.length - 1; i >= 0; i--) {
        if (!opponent[i].isActive) {
            opponent.splice(i, 1);
        } else {
            opponent[i].f_move();
            
            if (time % 90 === 0 && Math.random() < 0.3 && opponent[i].isEnemy) {
                const direction = opponent[i].step > 0 ? 1 : -1;
                fireballs.push(new Fireball(opponent[i].x, opponent[i].y, direction, false));
            }
        }
    }
    
    for (let i = fireballs.length - 1; i >= 0; i--) {
        if (!fireballs[i].update()) {
            fireballs.splice(i, 1);
        }
    }
    
    if (time % 150 === 0 && opponent.length < 6) {
        createRandomOpponent();
    }
    
    if (time % 60 === 0) {
        updateScore(1);
    }
    
    time++;
    requestAnimationFrame(gameLoop);
}

function updateCamera() {
    const screenWidth = window.innerWidth;
    const heroScreenX = hero.x - backgroundPosition;
    
    if (hero.step !== 0) {
        backgroundPosition += hero.step;
    }
    
    backgroundPosition = Math.max(0, Math.min(backgroundPosition, worldWidth - screenWidth));
    
    scene.style.backgroundPosition = `-${backgroundPosition}px 0`;
}

function handleInput() {
    if (key['ArrowLeft']) {
        hero.step = -7;
    } else if (key['ArrowRight']) {
        hero.step = 7;
    } else if (!key['ArrowLeft'] && !key['ArrowRight']) {
        hero.step = 0;
    }
    
    if (key['ArrowUp'] && typeof hero.f_jump === 'function') {
        hero.f_jump();
    }
    
    if (key['ArrowDown'] && typeof hero.stopFlying === 'function') {
        hero.stopFlying();
    }
    
    if (key['Space'] && time % 20 === 0) {
        heroAttack();
    }
}

function heroAttack() {
    if (!hero.isActive) return;
    
    const direction = hero.step >= 0 ? 1 : -1;
    fireballs.push(new Fireball(hero.x, hero.y, direction, true));
}

function createRandomOpponent() {
    const types = ['go', 'jump', 'fly'];
    const type = types[Math.floor(Math.random() * types.length)];
    let newOpponent;
    
    const startX = Math.random() > 0.5 ? -100 : worldWidth + 100;
    const step = startX > worldWidth / 2 ? -2 : 2;
    const y = type === 'fly' ? Math.random() * (window.innerHeight - 200) : window.innerHeight - 100;
    
    switch (type) {
        case 'go':
            newOpponent = new c_go(startX, y, step, true);
            break;
        case 'jump':
            newOpponent = new c_jump(startX, y, step, true);
            break;
        case 'fly':
            newOpponent = new c_fly(startX, y, step, true);
            break;
    }
    
    opponent.push(newOpponent);
}

function updateScore(points) {
    score += points;
    const scoreElement = document.getElementById('score');
    if (scoreElement) {
        scoreElement.textContent = 'Счет: ' + score;
    }
}

function gameOver() {
    gamePaused = true;
    const gameOverDiv = document.createElement('div');
    gameOverDiv.id = 'gameOver';
    gameOverDiv.innerHTML = `
        <h2>ИГРА ОКОНЧЕНА</h2>
        <p>Ваш счет: ${score}</p>
        <button onclick="restartGame()">Играть снова</button>
    `;
    gameOverDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.9);
        color: white;
        padding: 30px;
        border-radius: 15px;
        text-align: center;
        font-size: 24px;
        z-index: 1000;
    `;
    gameOverDiv.querySelector('button').style.cssText = `
        margin-top: 20px;
        padding: 10px 20px;
        font-size: 18px;
        background: #e74c3c;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
    `;
    document.body.appendChild(gameOverDiv);
}

function togglePause() {
    gamePaused = !gamePaused;
    if (!gamePaused) {
        gameLoop();
    }
    updatePauseMessage();
}

function updatePauseMessage() {
    let pauseMsg = document.getElementById('pauseMessage');
    
    if (gamePaused && !pauseMsg) {
        pauseMsg = document.createElement('div');
        pauseMsg.id = 'pauseMessage';
        pauseMsg.innerHTML = 'ПАУЗА<br>Нажмите P для продолжения';
        pauseMsg.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            font-size: 24px;
            z-index: 1000;
        `;
        document.body.appendChild(pauseMsg);
    } else if (!gamePaused && pauseMsg) {
        pauseMsg.remove();
    }
}

function restartGame() {
    opponent.forEach(opp => {
        if (opp.picture && opp.picture.parentNode) {
            opp.picture.remove();
        }
    });
    opponent = [];
    
    fireballs.forEach(fb => {
        if (fb.element && fb.element.parentNode) {
            fb.element.remove();
        }
    });
    fireballs = [];
    
    const gameOverDiv = document.getElementById('gameOver');
    if (gameOverDiv) gameOverDiv.remove();
    
    const pauseMsg = document.getElementById('pauseMessage');
    if (pauseMsg) pauseMsg.remove();
    
    score = 0;
    time = 0;
    backgroundPosition = 0;
    gamePaused = false;
    
    if (hero && hero.picture) {
        hero.picture.remove();
    }
    hero = new c_fly(100, window.innerHeight - 150, 0, false);
    
    updateScore(0);
    scene.style.backgroundPosition = '0 0';
    
    gameLoop();
}

document.addEventListener('keydown', function(event) {
    if (event.code === 'KeyP') {
        togglePause();
    } else {
        key[event.code] = true;
    }
});

document.addEventListener('keyup', function(event) {
    key[event.code] = false;
});

window.addEventListener('load', function() {
    scene.style.background = 'url(images/fon.png) repeat-x';
    scene.style.backgroundSize = 'auto 100%';
    scene.style.width = '100%';
    scene.style.height = '100vh';
    scene.style.position = 'relative';
    scene.style.overflow = 'hidden';
    
    const ui = document.createElement('div');
    ui.id = 'gameUI';
    ui.innerHTML = `
        <div id="score">Счет: 0</div>
        <div id="controls">
            ← → Движение | ↑ Полет | ↓ Остановка | ПРОБЕЛ Атака | P Пауза
        </div>
    `;
    document.body.appendChild(ui);
    
    hero = new c_fly(100, window.innerHeight - 150, 0, false);
    
    gameLoop();
});