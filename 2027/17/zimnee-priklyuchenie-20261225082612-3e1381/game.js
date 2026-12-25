const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Объект для отслеживания состояния клавиш
const keys = {};

// Обработчики событий клавиатуры
window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

class Game {
    constructor() {
        this.player = new c_shooting(400, 500, 40, 40, 'blue', 5);
        this.bullets = [];
        this.enemies = [new c_collision(100, 50, 30, 30, 'green', 2)];
    }

    update() {
        if (keys['ArrowLeft'] || keys['a']) {
            this.player.move('left');
        }
        if (keys['ArrowRight'] || keys['d']) {
            this.player.move('right');
        }
        if (keys['ArrowUp'] || keys['w']) {
            this.player.shoot(this.bullets);
        }
        if (keys['ArrowDown'] || keys['s']) {
            this.player.move('down');
        }
        // Логика игры
        this.bullets.forEach(bullet => bullet.update());
        this.enemies.forEach(enemy => enemy.move('down'));
    }

    draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.player.draw(ctx);
        this.bullets.forEach(bullet => bullet.draw(ctx));
        this.enemies.forEach(enemy => enemy.draw(ctx));
    }
}

const game = new Game();
function gameLoop() {
    game.update();
    game.draw();
    requestAnimationFrame(gameLoop);
}
gameLoop();

