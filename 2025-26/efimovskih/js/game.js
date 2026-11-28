const game = document.getElementById('game');
const scoreElement = document.getElementById('score');
const livesElement = document.getElementById('lives');
const missionElement = document.getElementById('mission');

let score = 0;
let lives = 3;
let gameRunning = true;
let obstacles = [];
let crystals = [];
let crystalsCollected = 0;
let crystalsNeeded = 5;
let gameSpeed = 3;

const player = new Player();
game.appendChild(player.element);

for (let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: white;
        left: ${Math.random() * 800}px;
        top: ${Math.random() * 400}px;
        border-radius: 50%;
    `;
    game.appendChild(star);
}

function gameLoop() {
    if (!gameRunning) return;
    
    player.update();
    
    if (Math.random() < 0.02) {
        const obstacle = new Obstacle();
        game.appendChild(obstacle.element);
        obstacles.push(obstacle);
    }
    
    if (Math.random() < 0.015) {
        const crystal = new Crystal();
        game.appendChild(crystal.element);
        crystals.push(crystal);
    }
    
    for (let i = obstacles.length - 1; i >= 0; i--) {
        if (obstacles[i].update()) {
            obstacles[i].remove();
            obstacles.splice(i, 1);
        }
    }
    
    for (let i = crystals.length - 1; i >= 0; i--) {
        if (crystals[i].update()) {
            crystals[i].remove();
            crystals.splice(i, 1);
        }
    }
    
    checkCollisions();
    
    requestAnimationFrame(gameLoop);
}

function checkCollisions() {
    for (let i = crystals.length - 1; i >= 0; i--) {
        const crystal = crystals[i];
        if (isColliding(player, crystal)) {
            crystal.remove();
            crystals.splice(i, 1);
            score += 10;
            crystalsCollected++;
            scoreElement.textContent = score;
            updateMission();
        }
    }
    
    for (let i = obstacles.length - 1; i >= 0; i--) {
        const obstacle = obstacles[i];
        if (isColliding(player, obstacle)) {
            obstacle.remove();
            obstacles.splice(i, 1);
            lives--;
            livesElement.textContent = lives;
            if (lives <= 0) gameOver();
        }
    }
}

function isColliding(obj1, obj2) {
    return obj1.x < obj2.x + obj2.width &&
           obj1.x + obj1.width > obj2.x &&
           obj1.y < obj2.y + obj2.height &&
           obj1.y + obj1.height > obj2.y;
}

function updateMission() {
    missionElement.textContent = `${crystalsCollected}/${crystalsNeeded} кристаллов`;
    if (crystalsCollected >= crystalsNeeded) {
        crystalsNeeded += 5;
        crystalsCollected = 0;
        missionElement.style.color = '#00ff00';
        setTimeout(() => missionElement.style.color = '#ffcc00', 1000);
    }
}

function jump() {
    if (gameRunning) player.jump();
}

function gameOver() {
    gameRunning = false;
    missionElement.textContent = `Игра окончена! Счёт: ${score}`;
    missionElement.style.color = '#ff5555';
}

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') jump();
});

gameLoop();