const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');


let player = {
    x: canvas.width / 2,
    y: canvas.height - 30,
    width: 70,
    height: 20,
    color: 'blue',
    bullets: []
};

let targets = [];
const targetCount = 10;
const targetWidth = 70;
const targetHeight = 25;

let score = 0;
let gameOver = false;
let currentExpression = '';
let currentAnswer = 0;

function generateExpression() {
    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;
    const operators = ['+', '-'];
    let operator;

    do {
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        operator = operators[Math.floor(Math.random() * operators.length)];
    } while (operator === '-' && num1 <= num2);

    switch (operator) {
        case '+':
            currentAnswer = num1 + num2;
            currentExpression = `${num1} + ${num2} = ?`;
            break;
        case '-':
            currentAnswer = num1 - num2;
            currentExpression = `${num1} - ${num2} = ?`;
            break;
    }

    expressionStartTime = Date.now();
}




function createTargets() {
    targets = [];

    // Correct answer target
    targets.push({
        x: Math.random() * (canvas.width - targetWidth),
        y: Math.random() * -canvas.height,
        width: targetWidth,
        height: targetHeight,
        speed: Math.random() * 1 + 1,
        color: 'red',
        answer: currentAnswer,
        isCorrect: true // Mark as the correct answer
    });


    for (let i = 1; i < targetCount; i++) { // Incorrect answer targets
        let answer;
        do {
            answer = Math.floor(Math.random() * 20) + 1; 
        } while (targets.some(target => target.answer === answer));

        targets.push({
            x: Math.random() * (canvas.width - targetWidth),
            y: Math.random() * -canvas.height,
            width: targetWidth,
            height: targetHeight,
            speed: Math.random() * 1 + 1,
            color: 'red',
            answer: answer,
            isCorrect: false // Mark as incorrect
        });
    }

    shuffleTargets();
}

function shuffleTargets() {
    for (let i = targets.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [targets[i], targets[j]] = [targets[j], targets[i]]; // Swap
    }
}
function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawTargets() {
    for (let i = 0; i < targets.length; i++) {
        const target = targets[i];
        ctx.fillStyle = target.color;
        ctx.fillRect(target.x, target.y, target.width, target.height);

        // Draw answer inside the rectangle
        ctx.fillStyle = 'white'; // Text color
        ctx.font = '20px Arial';
        ctx.textAlign = 'center'; // Center text
        ctx.textBaseline = 'middle'; // Vertically center text
        ctx.fillText(target.answer, target.x + target.width / 2, target.y + target.height / 2);
    }
}
function drawBullets() {
    ctx.fillStyle = 'yellow';
    player.bullets.forEach(bullet => {
        ctx.fillRect(bullet.x, bullet.y, 5, 10);
    });
}

function drawScore() {
    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${score}`, canvas.width - 150, 30); // Changed position
    ctx.fillText(currentExpression, canvas.width / 2 - 50, 25);
}
function updateTargets() {
    targets.forEach(target => {
        target.y += target.speed;
        if (target.y > canvas.height) {
            target.y = Math.random() * -canvas.height;
            target.x = Math.random() * (canvas.width - targetWidth);
            target.answer = Math.floor(Math.random() * 20);
        }
    });
}

function update(deltaTime) {
    if (gameOver) return;


    if (Date.now() - expressionStartTime >= expressionDuration) {
        generateExpression();
        createTargets();
    }


    for (let i = 0; i < targets.length; i++) {
        targets[i].y += targets[i].speed;

        if (targets[i].y > canvas.height) {
            targets.splice(i, 1); // Remove target
            i--; // Adjust index after removing
            if(targets[i].isCorrect == true){
                gameOver = true;
            }
            createTargets(); // Create new targets to keep the game going
        }
    }

}

function updateBullets() {
    player.bullets.forEach((bullet, index) => {
        bullet.y -= 20;
        if (bullet.y < 0) {
            player.bullets.splice(index, 1);
        }
    });
}

function checkCollisions() {
    player.bullets.forEach((bullet, bulletIndex) => {
        targets.forEach((target, targetIndex) => {
            if (bullet.x < target.x + target.width &&
                bullet.x + 5 > target.x &&
                bullet.y < target.y + target.height &&
                bullet.y + 10 > target.y) {
                if (target.answer === currentAnswer) {
                    targets.splice(targetIndex, 1);
                    player.bullets.splice(bulletIndex, 1);
                    score++;
                    targets.push({
                        x: Math.random() * (canvas.width - targetWidth),
                        y: Math.random() * -canvas.height,
                        width: targetWidth,
                        height: targetHeight,
                        speed: Math.random() * 1 + 1,
                        color: 'red',
                        answer: Math.floor(Math.random() * 20)
                    });
                }
            }
        });
    });

    targets.forEach(target => {
        if (player.x < target.x + target.width &&
            player.x + player.width > target.x &&
            player.y < target.y + target.height &&
            player.y + player.height > target.y) {
            gameOver = true;
        }
    });
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlayer();
    drawTargets();
    drawBullets();
    drawScore();
    updateTargets();
    updateBullets();
    checkCollisions();

    if (!gameOver) {

requestAnimationFrame(gameLoop);
    } else {
        ctx.fillStyle = 'black';
        ctx.font = '40px Arial';
        ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2);
        ctx.font = '30px Arial';
        ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 50);
    }
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' && player.x > 0) {
        player.x -= 10;
    }
    if (event.key === 'ArrowRight' && player.x < canvas.width - player.width) {
        player.x += 10;
    }
    if (event.key === ' ') {
        player.bullets.push({ x: player.x + player.width / 2 - 2.5, y: player.y });
    }
});

generateExpression();
createTargets();
setInterval(generateExpression, 3000);
gameLoop();