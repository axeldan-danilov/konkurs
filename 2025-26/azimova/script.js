// Получаем холст и контекст
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Состояние игры
let score = 0;
let level = 1;
let enemySpeed = 1;
let gameOver = false;
let gameStarted = false;

// Игрок
const player = {
    x: canvas.width / 2,
    y: canvas.height - 20,
    width: 40,
    height: 10
};

// Враг
let enemy = {
    x: player.x + player.width / 2 - 15,
    y: 0,
    size: 30
};

// Пуля
let bullet = null;

// Математика
let a, b, correctAnswer;

function newTask() {
    a = Math.floor(Math.random() * 10) + 1;
    b = Math.floor(Math.random() * 10) + 1;
    correctAnswer = a + b;
    document.getElementById("task").textContent = `Сколько будет ${a} + ${b}?`;
}

newTask();

// Движение игрока
document.addEventListener("mousemove", e => {
    if (!gameStarted) return;
    const rect = canvas.getBoundingClientRect();
    player.x = e.clientX - rect.left - player.width / 2;
    player.x = Math.max(0, Math.min(player.x, canvas.width - player.width));
});

// Определяем мобильное устройство
const isMobile = /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent);

// Выстрел
function tryShoot() {
    if (!gameStarted || gameOver) return;

    const userAnswer = Number(document.getElementById("answer").value);

    if (userAnswer === correctAnswer && !bullet) {
        bullet = {
            x: player.x + player.width / 2 - 2,
            y: player.y
        };
        newTask();
        document.getElementById("answer").value = "";
    }
}

// ПК → click
if (!isMobile) {
    canvas.addEventListener("click", tryShoot);
}

// Мобила → touchstart
if (isMobile) {
    canvas.addEventListener("touchstart", e => {
        e.preventDefault();
        tryShoot();
    }, { passive: false });
}

// Завершение игры
function endGame() {
    gameOver = true;
    const over = document.getElementById("gameOver");
    over.classList.add("active");
    over.querySelector("p").textContent = `Вы набрали: ${score} очков`;
}

// Сброс врага
function resetEnemy(fromTop = false) {
    enemy.x = player.x + player.width / 2 - enemy.size / 2;
    enemy.y = fromTop ? -enemy.size : 0;
}

// Обновление уровня
function updateLevel() {
    const newLevel = Math.floor(score / 10) + 1;
    if (newLevel !== level) {
        level = newLevel;
        enemySpeed = 1 + (level - 1) * 0.5;
        document.getElementById("level").textContent = `Уровень: ${level}`;
    }
}

// Главный цикл
function update() {
    if (!gameStarted || gameOver) return requestAnimationFrame(update);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Игрок
    ctx.fillStyle = "white";
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Враг
    ctx.fillStyle = "red";
    ctx.fillRect(enemy.x, enemy.y, enemy.size, enemy.size);
    enemy.y += enemySpeed;

    // Пуля
    if (bullet) {
        ctx.fillStyle = "yellow";
        ctx.fillRect(bullet.x, bullet.y, 4, 10);
        bullet.y -= 5;

        const hitEnemy =
            bullet.x + 4 > enemy.x &&
            bullet.x < enemy.x + enemy.size &&
            bullet.y < enemy.y + enemy.size &&
            bullet.y + 10 > enemy.y;

        if (hitEnemy) {
            score++;
            document.getElementById("score").textContent = "Очки: " + score;
            updateLevel();
            bullet = null;
            resetEnemy(true);
        } else if (bullet.y + 10 < 0) {
            bullet = null;
        }
    }

    // Столкновение врага с игроком
    const hitPlayer =
        enemy.y + enemy.size >= player.y &&
        enemy.y <= player.y + player.height &&
        enemy.x + enemy.size >= player.x &&
        enemy.x <= player.x + player.width;

    if (hitPlayer) {
        endGame();
        return;
    }

    // Враг улетел вниз
    if (enemy.y > canvas.height) {
        resetEnemy(false);
    }

    requestAnimationFrame(update);
}

update();

// ⭐ Кнопка "Начать игру"
document.getElementById("startBtn").onclick = () => {
    document.getElementById("startScreen").style.display = "none";
    gameStarted = true;
};
