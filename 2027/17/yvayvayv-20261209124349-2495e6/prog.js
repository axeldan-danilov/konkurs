let objects = {};
let counter = 0;
let time = 0;
let centerNumber, gameArea;
let right = 0;
let wrong = 0;
let stars = {};
let starCounter = 0;

const binaryNumbers = ['1', '10', '11', '100', '101', '110', '111'];

function startGame() {
    centerNumber = document.getElementById('osn');
    gameArea = document.getElementById('scene1');
    
    if (!centerNumber || !gameArea) {
        console.log("Ошибка: элементы не найдены");
        return;
    }
    
    let scoreDiv = document.createElement('div');
    scoreDiv.id = 'score';
    scoreDiv.innerHTML = `
        <div>Верно: <span id="rightCount">0</span></div>
        <div>Неверно: <span id="wrongCount">0</span></div>
    `;
    document.body.appendChild(scoreDiv);
    
    gameLoop();
}

function updateScore(isCorrect, isStar = false) {
    if (isStar) {
        right += 2;
        document.getElementById('rightCount').textContent = right;
        return;
    }
    
    if (isCorrect) {
        right++;
        document.getElementById('rightCount').textContent = right;
    } else {
        wrong++;
        document.getElementById('wrongCount').textContent = wrong;
    }
}

function createStar(x, y) {
    let starId = 'star' + starCounter++;
    stars[starId] = new Star(starId, x, y);
}

function gameLoop() {
    for(let key in objects){
        if (objects[key]) {
            objects[key].updatePosition();
            if (objects[key].move) {
                objects[key].move();
            }
        }
    }
    
    for(let key in stars){
        if (stars[key]) {
            stars[key].updatePosition();
            if (stars[key].move) {
                stars[key].move();
            }
        }
    }
    
    time++;
    
    if(time % 45 == 0){
        objects['obj' + counter] = new Circle(counter);
        counter++;
    }
    
    if(time % 600 == 0){
        let x = Math.random() * (window.innerWidth - 50);
        let y = Math.random() * (window.innerHeight - 150) + 50;
        createStar(x, y);
    }
    
    if (time % 250 == 0 && centerNumber) {
        let randomIndex = Math.floor(Math.random() * binaryNumbers.length);
        centerNumber.textContent = binaryNumbers[randomIndex];
        
        centerNumber.style.animation = 'none';
        setTimeout(() => {
            centerNumber.style.animation = 'st_anim 1s';
        }, 10);
    }
    
    requestAnimationFrame(gameLoop);
}

window.onload = startGame;