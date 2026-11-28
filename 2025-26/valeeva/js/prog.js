window.obj = window.obj || {};
window.count = window.count || 0;
window.ball = window.ball || 0;
window.pause = window.pause || true;
window.cat = window.cat || null;
window.time = window.time || 0;
window.doubleScore = false;
window.doubleScoreEndTime = 0;
window.doubleScoreActive = false;
window.bonusChance = 0.02;
window.level = 1;
window.maxLevels = 10;
window.levelScoreTarget = 100;
window.lives = 3;
window.gameState = 'playing';
window.levelStartTime = 0;
window.levelDuration = 6000;
window.enemiesDestroyed = 0;
window.demonSpawnChance = 0.05; 
let audio_fon = new Audio('audio/fon.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;
window.addEventListener('DOMContentLoaded', function() {
    document.getElementById('preloader').addEventListener('click', f_preloader);
});

function f_creat_cat() {
    f_creat_obj('c0', 0, [], window.innerWidth / 2, window.innerHeight * 0.9, {
        dw: 3,
        dh: 3
    });
    
    window.cat = window.obj['id' + (window.count - 1)];
    
    if (window.cat && window.cat.picture) {
        window.cat.picture.id = 'cat';
        window.cat.w = 120;
        window.cat.h = 120;
        window.cat.picture.style.width = window.cat.w + 'px';
        window.cat.picture.style.height = window.cat.h + 'px';
        window.cat.picture.style.backgroundImage = 'url(image/cat.png)';
        window.cat.picture.style.backgroundSize = 'contain';
        window.cat.picture.style.backgroundRepeat = 'no-repeat';
        window.cat.picture.style.backgroundPosition = 'center';
    }
    
    updateScore();
}

function f_preloader() {
    let preloader = document.getElementById('preloader');
    preloader.style.display = 'none';
    
    window.time = 0;
    window.ball = 0;
    window.count = 0;
    window.level = 1;
    window.lives = 3;
    window.doubleScore = false;
    window.doubleScoreEndTime = 0;
    window.enemiesDestroyed = 0;
    window.gameState = 'playing';
    window.levelScoreTarget = 300; 
    window.levelStartTime = 0;
    window.levelDuration = 6000;
    window.hitStreak = 0;
    window.missCounter = 0;
    window.streakBonusActive = false;
    window.streakBonusEndTime = 0;
    window.obj = {};
    let scene1 = document.getElementById('scene1');
    while(scene1.firstChild) {
        scene1.removeChild(scene1.firstChild);
    }
    f_creat_cat();
    let zadanie = document.getElementById('zadanie');
    zadanie.innerHTML = `Уровень ${window.level}: Собери ${window.levelScoreTarget} очков`;
    updateLivesDisplay();
    audio_fon.currentTime = 0;
    audio_fon.play().catch(e => console.log("Audio error:", e));
    window.pause = false;
    requestAnimationFrame(drow);
}

function updateLivesDisplay() {
    let scoreContainer = document.getElementById('score-container');
    let livesDisplay = document.getElementById('lives-display');
    
    if (!livesDisplay) {
        livesDisplay = document.createElement('div');
        livesDisplay.id = 'lives-display';
        livesDisplay.style.cssText = `
            position: absolute;
            left: 5%;
            top: 5%;
            color: white;
            font-size: 24px;
            background: rgba(0, 0, 0, 0.5);
            padding: 10px 20px;
            border-radius: 10px;
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        scoreContainer.parentNode.insertBefore(livesDisplay, scoreContainer);
    }
    
    livesDisplay.innerHTML = `
        <span style="color: #ff6b6b; font-size: 28px;">❤️</span>
        <span style="font-weight: bold;">${window.lives}</span>
        <span style="margin-left: 20px; color: #4ecdc4;">Уровень: ${window.level}</span>
    `;
}

function activateDoubleScore() {
    window.doubleScore = true;
    window.doubleScoreEndTime = window.time + 900;
    let effect = f_creat_obj('c0', 1500, [], window.cat.x, window.cat.y, {
        dw: 3,
        dh: 3,
        txt: '✨',
        color: '#FFD700'
    });
    
    playsound('audio/x2bonus.mp3');
}

document.addEventListener('mousemove', function(event) {
    if (window.cat && !window.pause) {
        window.cat.x = event.clientX;
        window.cat.f0();
    }
});

document.addEventListener('click', function(event) {
    if (window.cat && !window.pause) {
        f_creat_obj('c_ally', 0, ['ally', 'blue-sphere'], window.cat.x, window.cat.y, {
            dw: 0.5,
            dh: 0.5,
            alpha: 0
        });
    }
});

function updateScore() {
    let schet = document.getElementById('schet');
    if (schet) {
        schet.innerHTML = window.ball;
    }
}

const levelConfigs = [
    { level: 1, scoreTarget: 300, duration: 6000, enemySpeed: 1.2, flyChance: 0.1, spawnRate: 130 },
    { level: 2, scoreTarget: 600, duration: 7000, enemySpeed: 1.4, flyChance: 0.12, spawnRate: 120 },
    { level: 3, scoreTarget: 900, duration: 8000, enemySpeed: 1.6, flyChance: 0.14, spawnRate: 110 },
    { level: 4, scoreTarget: 1200, duration: 9000, enemySpeed: 1.8, flyChance: 0.16, spawnRate: 100 },
    { level: 5, scoreTarget: 1500, duration: 10000, enemySpeed: 2.0, flyChance: 0.18, spawnRate: 90 },
    { level: 6, scoreTarget: 1800, duration: 11000, enemySpeed: 2.2, flyChance: 0.20, spawnRate: 80 },
    { level: 7, scoreTarget: 2100, duration: 12000, enemySpeed: 2.4, flyChance: 0.22, spawnRate: 70 },
    { level: 8, scoreTarget: 2400, duration: 13000, enemySpeed: 2.6, flyChance: 0.24, spawnRate: 60 },
    { level: 9, scoreTarget: 2700, duration: 14000, enemySpeed: 2.8, flyChance: 0.26, spawnRate: 50 },
    { level: 10, scoreTarget: 3000, duration: 15000, enemySpeed: 3.0, flyChance: 0.3, spawnRate: 40 }
];

function getCurrentLevelConfig() {
    if (window.level < 1 || window.level > levelConfigs.length) {
        console.warn('Уровень вне диапазона:', window.level, 'Возвращаю конфиг уровня 1');
        return levelConfigs[0];
    }
    return levelConfigs[window.level - 1];
}

function ollisions() {
    for (let key in window.obj) {
        let obj1 = window.obj[key];
        if (!obj1 || !obj1.picture || !obj1.picture.classList) continue;
        
        if (obj1.picture.classList.contains('bonus')) {
            if (window.cat && isCollision(obj1, window.cat)) {
                activateDoubleScore();
                if (obj1.удалить_объект) obj1.удалить_объект();
            }
        }
        
        if (obj1.picture.classList.contains('demon')) {
         
            if (window.cat && isCollision(obj1, window.cat)) {
                gameOver();
                return;
            }
            
          
            for (let key2 in window.obj) {
                let obj2 = window.obj[key2];
                if (!obj2 || !obj2.picture || !obj2.picture.classList) continue;
                
                if (obj2.picture.classList.contains('ally') && isCollision(obj1, obj2)) {
                    if (!window.streakBonusActive) {
                        window.hitStreak++;
                        window.missCounter = 0;
                        
                        if (window.hitStreak >= 10) {
                            activateStreakBonus();
                        } else {
                            updateStreakDisplay();
                            
                            if (window.hitStreak % 5 === 0) {
                                f_creat_obj('c0', 300, [], obj1.x, obj1.y, {
                                    dw: 2,
                                    dh: 2,
                                    txt: '🔥'.repeat(Math.min(window.hitStreak / 5, 2)),
                                    color: '#FFA500'
                                });
                            }
                        }
                    }
                    
                    let pointsMultiplier = (window.doubleScore || window.streakBonusActive) ? 2 : 1;
                    if (obj1.receiveDamage && typeof obj1.receiveDamage === 'function') {
                        let isDead = obj1.receiveDamage();
                        
                        if (obj2.удалить_объект) obj2.удалить_объект();
                        
                        if (isDead) {
                            window.ball += 100 * pointsMultiplier; 
                            updateScore();
                        
                            if (window.streakBonusActive) {
                                playsound('audio/bang1.wav');
                            }
                        } else {
                            playsound('audio/bang1.wav');
                        }
                    }
                    break;
                }
            }
        }
        
        if (obj1.picture.classList.contains('opponent') && !obj1.picture.classList.contains('demon')) {

            if (window.cat && isCollision(obj1, window.cat)) {
                gameOver();
                return;
            }
            
            for (let key2 in window.obj) {
                let obj2 = window.obj[key2];
                if (!obj2 || !obj2.picture || !obj2.picture.classList) continue;
                
                if (obj2.picture.classList.contains('ally') && isCollision(obj1, obj2)) {
                    let isFly = obj1.picture.classList.contains('fly');
                    
                    if (!window.streakBonusActive) {
                        window.hitStreak++;
                        window.missCounter = 0;
                    
                        if (window.hitStreak >= 10) {
                            activateStreakBonus();
                        } else {
                            updateStreakDisplay();
                            
                            if (window.hitStreak % 5 === 0) {
                                f_creat_obj('c0', 300, [], obj1.x, obj1.y, {
                                    dw: 2,
                                    dh: 2,
                                    txt: '🔥'.repeat(Math.min(window.hitStreak / 5, 2)),
                                    color: '#FFA500'
                                });
                            }
                        }
                    }
                    let pointsMultiplier = (window.doubleScore || window.streakBonusActive) ? 2 : 1;
                    if (isFly && obj1.receiveDamage && typeof obj1.receiveDamage === 'function') {
                        let isDead = obj1.receiveDamage();
                        
                        if (obj2.удалить_объект) obj2.удалить_объект();
                        
                        if (isDead) {
                            f_creat_obj('c0', 500, ['bang'], obj1.x, obj1.y, {
                                dw: 2.5,
                                dh: 2.5,
                                музыка: 'audio/bang1.wav'
                            });
                            window.ball += 50 * pointsMultiplier;
                            window.enemiesDestroyed++;
                            updateScore();
                            if (window.streakBonusActive) {
                                playsound('audio/bang1.wav');
                            }
                        } else {
                            playsound('audio/bang1.wav');
                        }
                    } else {
                        f_creat_obj('c0', 500, ['bang'], obj1.x, obj1.y, {
                            dw: 2,
                            dh: 2,
                            музыка: 'audio/bang1.wav'
                        });
                        
                        if (obj1.удалить_объект) obj1.удалить_объект();
                        if (obj2.удалить_объект) obj2.удалить_объект();
                        
                        window.ball += 10 * pointsMultiplier;
                        window.enemiesDestroyed++;
                        updateScore();
            
                        if (window.streakBonusActive) {
                            playsound('audio/bang1.wav');
                        }
                    }
                    break;
                }
            }
        }
    }
}

function checkLevelCompletion() {
    if (window.ball >= window.levelScoreTarget) {
        if (window.level < window.maxLevels) {
            window.gameState = 'levelComplete';
            showMathQuiz();
        } else {
            window.gameState = 'gameComplete';
            window.pause = true; 
            setTimeout(() => {
                showGameComplete();
            }, 500);
        }
        return true;
    }
    return false;
}

function showMathQuiz() {
    window.pause = true;
    let problem;
    try {
        problem = generateMathProblem();
    } catch (e) {
        console.error('Ошибка при генерации примера:', e);
        problem = {
            text: "5 + 3",
            correct: 8,
            answers: [8, 6, 9]
        };
    }
    
    if (!problem || !problem.text || !problem.correct || !problem.answers) {
        console.error('Некорректный пример:', problem);
        problem = {
            text: "2 + 2",
            correct: 4,
            answers: [4, 3, 5]
        };
    }
    let existingModal = document.getElementById('math-quiz-modal');
    if (existingModal) {
        existingModal.remove();
    }
    let quizModal = document.createElement('div');
    quizModal.id = 'math-quiz-modal';
    quizModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10002;
        backdrop-filter: blur(10px);
    `;
    
    let displayProblem = problem.text
        .replace(/\*/g, '×')
        .replace(/\//g, '÷')
        .replace(/\-/g, '−')
        .replace(/\+/g, '+');
    
    quizModal.innerHTML = `
    <div class="quiz-content" style="
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        max-width: 600px;
        width: 90%;
        border: 3px solid #00b4d8;
        box-shadow: 0 0 50px rgba(0, 180, 216, 0.5);
    ">
        <h2 style="color: #4cc9f0; margin-bottom: 10px;">🎉 УРОВЕНЬ ${window.level} ПРОЙДЕН! 🎉</h2>
        <p style="color: #ccc; margin-bottom: 30px;">Решите пример для перехода на следующий уровень:</p>
        
        <div class="math-problem" style="
            font-size: ${problem.text.length > 15 ? '36px' : '48px'};
            color: white;
            margin: 30px 0;
            padding: 20px;
            background: rgba(0, 0, 0, 0.3);
            border-radius: 10px;
            font-family: 'Courier New', monospace;
            line-height: 1.2;
        ">
            ${displayProblem} = ?
        </div>
        
        <div class="answers-container" style="
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin: 30px 0;
        ">
            ${problem.answers.map((answer, index) => {
                let displayAnswer = Number.isInteger(answer) ? answer : answer.toFixed(2);
                return `
                <button class="answer-btn" data-answer="${answer}" style="
                    padding: 20px;
                    font-size: 24px;
                    background: linear-gradient(45deg, #4361ee, #3a0ca3);
                    color: white;
                    border: none;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.3s;
                ">
                    ${displayAnswer}
                </button>
                `;
            }).join('')}
        </div>
        
        <div class="lives-info" style="
            color: ${window.lives > 1 ? '#4cc9f0' : '#f72585'};
            font-size: 20px;
            margin-top: 20px;
        ">
            ❤️ Осталось жизней: ${window.lives}
        </div>
        
        <div class="hint" style="
            color: #ccc;
            font-size: 14px;
            margin-top: 20px;
            opacity: 0.7;
        ">
            Неправильный ответ отнимет одну жизнь
        </div>
    </div>
    `;
    
    document.body.appendChild(quizModal);
    
    quizModal.querySelectorAll('.answer-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            let answer = parseFloat(this.getAttribute('data-answer'));
            handleQuizAnswer(answer, problem.correct, quizModal);
        });
    });
}

function nextLevel() {
    if (window.level < window.maxLevels) {
        window.level++;
        let config = getCurrentLevelConfig();
        window.levelScoreTarget = config.scoreTarget;
        window.levelDuration = config.duration;
        window.levelStartTime = window.time;
        window.gameState = 'playing';
        if (window.level >= 6) {
            window.demonSpawnChance = 0.05 + (window.level - 6) * 0.19; 
        }
        
        document.getElementById('zadanie').innerHTML = 
            `Уровень ${window.level}: Собери ${window.levelScoreTarget} очков`;
        
        updateLivesDisplay();
        
        for (let key in window.obj) {
            if (window.obj[key] && window.obj[key].picture && 
                window.obj[key].picture.classList.contains('opponent')) {
                window.obj[key].удалить_объект();
            }
        }
        
        return true;
    }
    return false;
}

function generateMathProblem() {
    let operations = ['+', '-', '*'];
    let useParentheses = window.level >= 1; 
    let useTwoOperations = window.level >= 2; 
    let useBoth = window.level >= 3; 
    let useThreeOperations = window.level >= 4; 
    let problemText = "";
    let correctAnswer = 0;
    
    try {
        let complexChance = 0.3 + (window.level * 0.07);
        let exampleType = Math.random();
        if (useThreeOperations && exampleType < complexChance) {
            let a = Math.floor(Math.random() * 20) + 1;
            let b = Math.floor(Math.random() * 15) + 1;
            let c = Math.floor(Math.random() * 10) + 1;
            let d = Math.floor(Math.random() * 8) + 1;
            let ops = [
                operations[Math.floor(Math.random() * operations.length)],
                operations[Math.floor(Math.random() * operations.length)],
                operations[Math.floor(Math.random() * operations.length)]
            ];
            if (ops[0] === '*') a = Math.floor(Math.random() * 8) + 2;
            if (ops[1] === '*') b = Math.floor(Math.random() * 8) + 2;
            if (ops[2] === '*') c = Math.floor(Math.random() * 8) + 2;
            
            let bracketType = Math.floor(Math.random() * 3);
            switch(bracketType) {
                case 0:
                    problemText = `(${a} ${ops[0]} ${b}) ${ops[1]} ${c} ${ops[2]} ${d}`;
                    break;
                case 1:
                    problemText = `${a} ${ops[0]} (${b} ${ops[1]} ${c}) ${ops[2]} ${d}`;
                    break;
                case 2:
                    problemText = `${a} ${ops[0]} ${b} ${ops[1]} (${c} ${ops[2]} ${d})`;
                    break;
            }
            
        } else if (useBoth && exampleType < complexChance * 1.2) {
            let a = Math.floor(Math.random() * 25) + 1;
            let b = Math.floor(Math.random() * 20) + 1;
            let c = Math.floor(Math.random() * 15) + 1;
            let d = Math.floor(Math.random() * 10) + 1;
            let op1 = operations[Math.floor(Math.random() * operations.length)];
            let op2 = operations[Math.floor(Math.random() * operations.length)];
            let op3 = operations[Math.floor(Math.random() * operations.length)];
            if (op1 === '*') a = Math.floor(Math.random() * 9) + 2;
            if (op2 === '*') b = Math.floor(Math.random() * 9) + 2;
            if (op3 === '*') c = Math.floor(Math.random() * 9) + 2;
            
            let pattern = Math.floor(Math.random() * 4);
            switch(pattern) {
                case 0:
                    problemText = `(${a} ${op1} ${b}) ${op2} ${c} ${op3} ${d}`;
                    break;
                case 1:
                    problemText = `${a} ${op1} (${b} ${op2} ${c}) ${op3} ${d}`;
                    break;
                case 2:
                    problemText = `${a} ${op1} ${b} ${op2} (${c} ${op3} ${d})`;
                    break;
                case 3:
                    problemText = `(${a} ${op1} ${b} ${op2} ${c}) ${op3} ${d}`;
                    break;
            }
            
        } else if (useTwoOperations && exampleType < complexChance * 1.5) {
            let a = Math.floor(Math.random() * 30) + 1;
            let b = Math.floor(Math.random() * 25) + 1;
            let c = Math.floor(Math.random() * 20) + 1;
            let op1 = operations[Math.floor(Math.random() * operations.length)];
            let op2 = operations[Math.floor(Math.random() * operations.length)];
            if (op1 === '*') {
                a = Math.floor(Math.random() * 10) + 2;
                b = Math.floor(Math.random() * 10) + 2;
                problemText = `${a} ${op1} ${b} ${op2} ${c}`;
            } else {
                if (op2 === '*') {
                    b = Math.floor(Math.random() * 10) + 2;
                    c = Math.floor(Math.random() * 10) + 2;
                }
                problemText = `${a} ${op1} ${b} ${op2} ${c}`;
            }
            
        } else if (useParentheses && exampleType < complexChance * 2) {
            let a = Math.floor(Math.random() * 35) + 1;
            let b = Math.floor(Math.random() * 30) + 1;
            let c = Math.floor(Math.random() * 25) + 1;
            let opInside = operations[Math.floor(Math.random() * operations.length)];
            let opOutside = operations[Math.floor(Math.random() * 2)]; 
            
            if (opInside === '*') {
                a = Math.floor(Math.random() * 12) + 2;
                b = Math.floor(Math.random() * 12) + 2;
            }
            
            if (Math.random() > 0.5) {
                problemText = `(${a} ${opInside} ${b}) ${opOutside} ${c}`;
            } else {
                problemText = `${a} ${opOutside} (${b} ${opInside} ${c})`;
            }
            
        } else {
            let a, b;
            if (window.level === 1) {
                a = Math.floor(Math.random() * 25) + 1;
                b = Math.floor(Math.random() * 25) + 1;
            } else if (window.level <= 3) {
                a = Math.floor(Math.random() * 40) + 1;
                b = Math.floor(Math.random() * 40) + 1;
            } else {
                a = Math.floor(Math.random() * 60) + 1;
                b = Math.floor(Math.random() * 60) + 1;
            }
            let op = operations[Math.floor(Math.random() * operations.length)];
            if (op === '*') {
                if (window.level <= 2) {
                    a = Math.floor(Math.random() * 8) + 2;
                    b = Math.floor(Math.random() * 8) + 2;
                } else if (window.level <= 5) {
                    a = Math.floor(Math.random() * 12) + 2;
                    b = Math.floor(Math.random() * 12) + 2;
                } else {
                    a = Math.floor(Math.random() * 15) + 2;
                    b = Math.floor(Math.random() * 15) + 2;
                }
            }
            if (op === '-' && Math.random() < 0.4) {
                if (a < b) {
                    [a, b] = [b, a]; 
                }
            }
            
            problemText = `${a} ${op} ${b}`;
        }
        
        correctAnswer = eval(problemText);
        
        if (!Number.isInteger(correctAnswer)) {
            correctAnswer = Math.round(correctAnswer * 100) / 100;
        }
        
        if (Math.abs(correctAnswer) > 1000) {
            return generateSimpleProblem();
        }
        
    } catch (e) {
        console.error('Ошибка вычисления:', problemText, e);
        return generateSimpleProblem();
    }
    let wrongAnswers = generateWrongAnswers(correctAnswer, window.level);
    let answers = [correctAnswer, ...wrongAnswers.slice(0, 2)];
    answers = answers.sort(() => Math.random() - 0.5);
    
    return {
        text: problemText,
        correct: correctAnswer,
        answers: answers
    };
}

function generateSimpleProblem() {
    let a = Math.floor(Math.random() * 30) + 1;
    let b = Math.floor(Math.random() * 30) + 1;
    let op = ['+', '-', '*'][Math.floor(Math.random() * 3)];
    
    if (op === '*') {
        a = Math.floor(Math.random() * 10) + 2;
        b = Math.floor(Math.random() * 10) + 2;
    }
    if (op === '-' && Math.random() < 0.3) {
        if (a < b) {
            [a, b] = [b, a];
        }
    }
    let problemText = `${a} ${op} ${b}`;
    let correctAnswer = eval(problemText);
    let wrongAnswers = generateWrongAnswers(correctAnswer, 1);
    let answers = [correctAnswer, ...wrongAnswers.slice(0, 2)];
    answers = answers.sort(() => Math.random() - 0.5);
    
    return {
        text: problemText,
        correct: correctAnswer,
        answers: answers
    };
}

function generateWrongAnswers(correctAnswer, level) {
    let wrongAnswers = [];
    let baseDeviation = Math.max(2, Math.floor(level));
    
    while (wrongAnswers.length < 4) { 
        let wrongAnswer;
        
        if (Number.isInteger(correctAnswer)) {
            if (Math.random() < 0.5) {
                let deviation = Math.floor(Math.random() * (baseDeviation * 2 + 1)) - baseDeviation;
                if (deviation === 0) deviation = baseDeviation + 1;
                wrongAnswer = correctAnswer + deviation;
            } else {
                if (Math.random() < 0.5) {
                    wrongAnswer = correctAnswer * (Math.floor(Math.random() * 2) + 2);
                } else {
                    wrongAnswer = correctAnswer + Math.floor(Math.random() * 10) + 5;
                }
            }
        } else {
            let deviation = (Math.random() * baseDeviation).toFixed(2);
            if (Math.random() > 0.5) deviation = -parseFloat(deviation);
            wrongAnswer = parseFloat((correctAnswer + parseFloat(deviation)).toFixed(2));
        }
        
        if (wrongAnswer !== correctAnswer && !wrongAnswers.includes(wrongAnswer)) {
            wrongAnswers.push(wrongAnswer);
        }
        
        if (wrongAnswers.length === 0 && Math.random() > 0.9) {
            wrongAnswers.push(correctAnswer + 3);
            wrongAnswers.push(correctAnswer - 3);
            wrongAnswers.push(correctAnswer * 2);
            wrongAnswers.push(Math.floor(correctAnswer / 2));
        }
    }
    
    return wrongAnswers.slice(0, 3); 
}

function generateSimpleProblem() {
    let a = Math.floor(Math.random() * 15) + 1;
    let b = Math.floor(Math.random() * 15) + 1;
    let op = ['+', '-', '*'][Math.floor(Math.random() * 3)];
    
    if (op === '*') {
        a = Math.floor(Math.random() * 6) + 2;
        b = Math.floor(Math.random() * 6) + 2;
    }
    let problemText = `${a} ${op} ${b}`;
    let correctAnswer = eval(problemText);
    let wrongAnswers = generateWrongAnswers(correctAnswer, 1);
    let answers = [correctAnswer, ...wrongAnswers.slice(0, 2)];
    answers = answers.sort(() => Math.random() - 0.5);
    
    return {
        text: problemText,
        correct: correctAnswer,
        answers: answers
    };
}

function generateWrongAnswers(correctAnswer, level) {
    let wrongAnswers = [];
    let baseDeviation = Math.max(1, Math.floor(level / 2));
    
    while (wrongAnswers.length < 3) {
        let wrongAnswer;
        if (Number.isInteger(correctAnswer)) {
            let deviation = Math.floor(Math.random() * (baseDeviation * 2 + 1)) - baseDeviation;
            if (deviation === 0) deviation = baseDeviation + 1;
            wrongAnswer = correctAnswer + deviation;
            if (level >= 6 && Math.random() < 0.2) {
                wrongAnswer = correctAnswer * (Math.floor(Math.random() * 2) + 2);
            }
        } else {
            let deviation = (Math.random() * baseDeviation * 0.5).toFixed(2);
            if (Math.random() > 0.5) deviation = -parseFloat(deviation);
            
            wrongAnswer = parseFloat((correctAnswer + parseFloat(deviation)).toFixed(2));
        }
        
        if (wrongAnswer !== correctAnswer && !wrongAnswers.includes(wrongAnswer)) {
            wrongAnswers.push(wrongAnswer);
        }

        if (wrongAnswers.length === 0 && Math.random() > 0.95) {
            wrongAnswers.push(correctAnswer + 1);
            wrongAnswers.push(correctAnswer - 1);
            wrongAnswers.push(correctAnswer + 2);
        }
    }
    
    return wrongAnswers;
}

function handleQuizAnswer(selectedAnswer, correctAnswer, modal) {
    if (selectedAnswer === correctAnswer) {
        playsound('audio/correct.mp3');
        modal.remove();
        if (nextLevel()) {
            window.pause = false;
            requestAnimationFrame(drow);
        }
    } else {
        playsound('audio/wrong.mp3');
        window.lives--;
        if (window.lives <= 0) {
            modal.remove();
            showGameOverQuiz();
        } else {
            modal.querySelector('.lives-info').innerHTML = 
                `❤️ Осталось жизней: ${window.lives}`;
            modal.querySelector('.lives-info').style.color = 
                window.lives > 1 ? '#4cc9f0' : '#f72585';
            let newProblem = generateMathProblem();
            let newModalContent = `
                <div class="quiz-content" style="
                    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
                    padding: 40px;
                    border-radius: 20px;
                    text-align: center;
                    max-width: 600px;
                    width: 90%;
                    border: 3px solid #00b4d8;
                    box-shadow: 0 0 50px rgba(0, 180, 216, 0.5);
                ">
                    <h2 style="color: #4cc9f0; margin-bottom: 10px;">🎉 УРОВЕНЬ ${window.level} ПРОЙДЕН! 🎉</h2>
                    <p style="color: #ccc; margin-bottom: 30px;">Решите пример для перехода на следующий уровень:</p>
                    
                    <div class="math-problem" style="
                        font-size: 48px;
                        color: white;
                        margin: 30px 0;
                        padding: 20px;
                        background: rgba(0, 0, 0, 0.3);
                        border-radius: 10px;
                        font-family: 'Courier New', monospace;
                    ">
                        ${newProblem.text} = ?
                    </div>
                    
                    <div class="answers-container" style="
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        gap: 20px;
                        margin: 30px 0;
                    ">
                        ${newProblem.answers.map((answer, index) => `
                            <button class="answer-btn" data-answer="${answer}" style="
                                padding: 20px;
                                font-size: 24px;
                                background: linear-gradient(45deg, #4361ee, #3a0ca3);
                                color: white;
                                border: none;
                                border-radius: 10px;
                                cursor: pointer;
                                transition: all 0.3s;
                            ">
                                ${answer}
                            </button>
                        `).join('')}
                    </div>
                    
                    <div class="lives-info" style="
                        color: ${window.lives > 1 ? '#4cc9f0' : '#f72585'};
                        font-size: 20px;
                        margin-top: 20px;
                    ">
                        ❤️ Осталось жизней: ${window.lives}
                    </div>
                    
                    <div class="hint" style="
                        color: #ccc;
                        font-size: 14px;
                        margin-top: 20px;
                        opacity: 0.7;
                    ">
                        Неправильный ответ отнимет одну жизнь
                    </div>
                </div>
            `;
            modal.remove();
            let newQuizModal = document.createElement('div');
            newQuizModal.id = 'math-quiz-modal';
            newQuizModal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10002;
                backdrop-filter: blur(10px);
            `;
            newQuizModal.innerHTML = newModalContent;
            document.body.appendChild(newQuizModal);
            newQuizModal.querySelectorAll('.answer-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    let answer = parseInt(this.getAttribute('data-answer'));
                    handleQuizAnswer(answer, newProblem.correct, newQuizModal);
                });
            });
        }
    }
}

function showGameOverQuiz() {
    let modal = document.createElement('div');
    modal.id = 'game-over-quiz-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10002;
    `;
    
    modal.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            max-width: 600px;
            width: 90%;
            border: 3px solid #f72585;
            box-shadow: 0 0 50px rgba(247, 37, 133, 0.5);
        ">
            <h2 style="color: #f72585; font-size: 36px; margin-bottom: 20px;">
                😿 ВЫ ПРОИГРАЛИ! 😿
            </h2>
            <p style="color: #ccc; font-size: 20px; margin-bottom: 30px;">
                Вы не смогли решить математические примеры...
            </p>
            
            <div style="
                background: rgba(247, 37, 133, 0.1);
                padding: 20px;
                border-radius: 10px;
                margin: 20px 0;
            ">
                <p style="color: white; font-size: 20px; margin: 10px 0;">
                    Достигнутый уровень: <span style="color: #f72585;">${window.level}</span>
                </p>
                <p style="color: white; font-size: 18px; margin: 10px 0;">
                    Итоговый счет: <span style="color: #FFD700;">${window.ball}</span>
                </p>
            </div>
            
            <div style="margin-top: 30px;">
                <button id="retry-quiz" style="
                    padding: 15px 30px;
                    font-size: 18px;
                    background: linear-gradient(45deg, #f72585, #b5179e);
                    color: white;
                    border: none;
                    border-radius: 50px;
                    cursor: pointer;
                    margin: 10px;
                ">
                    🔄 Попробовать снова
                </button>
                <button id="menu-quiz" style="
                    padding: 15px 30px;
                    font-size: 18px;
                    background: linear-gradient(45deg, #4361ee, #3a0ca3);
                    color: white;
                    border: none;
                    border-radius: 50px;
                    cursor: pointer;
                    margin: 10px;
                ">
                    🏠 В главное меню
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.getElementById('retry-quiz').addEventListener('click', function() {
        modal.remove();
        f_preloader();
    });
    
    document.getElementById('menu-quiz').addEventListener('click', function() {
        modal.remove();
        document.getElementById('preloader').style.display = 'flex';
        if (audio_fon) {
            audio_fon.pause();
            audio_fon.currentTime = 0;
        }
    });
}

function gameOver() {
    window.pause = true;
    document.getElementById('zadanie').style.display = 'none';
    document.getElementById('score-container').style.display = 'none';
    let survivalSeconds = Math.floor(window.time / 60);
    document.getElementById('final-score').textContent = window.ball;
    document.getElementById('enemies-killed').textContent = window.enemiesDestroyed;
    document.getElementById('survival-time').textContent = survivalSeconds + " сек";
    setTimeout(() => {
        document.getElementById('game-over-modal').style.display = 'flex';
        playsound('audio/game_over.mp3');
    }, 500);
    
    if (audio_fon) {
        audio_fon.pause();
        audio_fon.currentTime = 0;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('restart-button').addEventListener('click', function() {
        document.getElementById('game-over-modal').style.display = 'none';
        document.getElementById('zadanie').style.display = 'block';
        document.getElementById('score-container').style.display = 'flex';
        location.reload();
    });
    
    document.getElementById('menu-button').addEventListener('click', function() {
        document.getElementById('game-over-modal').style.display = 'none';
        document.getElementById('preloader').style.display = 'flex';
        document.getElementById('zadanie').style.display = 'block';
        document.getElementById('score-container').style.display = 'flex';
        if (audio_fon) {
            audio_fon.pause();
            audio_fon.currentTime = 0;
        }
    });
});

function isCollision(obj1, obj2) {
    if (!obj1 || !obj2) return false;
    const obj1Left = obj1.x - obj1.w / 2;
    const obj1Right = obj1.x + obj1.w / 2;
    const obj1Top = obj1.y - obj1.h / 2;
    const obj1Bottom = obj1.y + obj1.h / 2;
    const obj2Left = obj2.x - obj2.w / 2;
    const obj2Right = obj2.x + obj2.w / 2;
    const obj2Top = obj2.y - obj2.h / 2;
    const obj2Bottom = obj2.y + obj2.h / 2;
    return !(obj1Right < obj2Left || 
             obj1Left > obj2Right || 
             obj1Bottom < obj2Top || 
             obj1Top > obj2Bottom);
}

function Collisions() {
    for (let key in window.obj) {
        let obj1 = window.obj[key];
        if (!obj1 || !obj1.picture || !obj1.picture.classList) continue;
        if (obj1.picture.classList.contains('bonus')) {
            if (window.cat && isCollision(obj1, window.cat)) {
                activateDoubleScore();
                if (obj1.удалить_объект) obj1.удалить_объект();
            }
        }
        
        if (obj1.picture.classList.contains('opponent')) {
            if (window.cat && isCollision(obj1, window.cat)) {
                gameOver();
                return;
            }
            
            for (let key2 in window.obj) {
                let obj2 = window.obj[key2];
                if (!obj2 || !obj2.picture || !obj2.picture.classList) continue;
                
                if (obj2.picture.classList.contains('ally') && isCollision(obj1, obj2)) {
                    let isFly = obj1.picture.classList.contains('fly');
                    let pointsMultiplier = window.doubleScore ? 2 : 1;
                    
                    if (isFly && obj1.receiveDamage && typeof obj1.receiveDamage === 'function') {
                        let isDead = obj1.receiveDamage();
                        
                        if (obj2.удалить_объект) obj2.удалить_объект();
                        
                        if (isDead) {
                            f_creat_obj('c0', 500, ['bang'], obj1.x, obj1.y, {
                                dw: 2.5,
                                dh: 2.5,
                                музыка: 'audio/bang1.wav'
                            });
                            
                            window.ball += 20 * pointsMultiplier;
                            window.enemiesDestroyed++;
                            updateScore();
                        } else {
                            playsound('audio/bang1.wav');
                        }
                    } else {
                        f_creat_obj('c0', 500, ['bang'], obj1.x, obj1.y, {
                            dw: 2,
                            dh: 2,
                            музыка: 'audio/bang1.wav'
                        });
                        
                        if (obj1.удалить_объект) obj1.удалить_объект();
                        if (obj2.удалить_объект) obj2.удалить_объект();
                        
                        window.ball += 10 * pointsMultiplier;
                        window.enemiesDestroyed++;
                        updateScore();
                    }
                    break;
                }
            }
        }
    }
}

function drow() {
    if (window.pause) return;

    if (window.gameState === 'gameComplete') {
        return;
    }

    if (window.streakBonusActive && window.time > window.streakBonusEndTime) {
        deactivateStreakBonus();
    }
    updateBonusTimer();
    updateStreakDisplay();
    for (let key in window.obj) {
        if (window.obj[key]) {
            if (window.obj[key].f0) window.obj[key].f0();
            if (window.obj[key].f1) window.obj[key].f1();
        }
    }
    
    ollisions();
    if (checkLevelCompletion()) {
        return;
    }
    
    let config = getCurrentLevelConfig();
    
    // Защитная проверка
    if (!config || typeof config.spawnRate !== 'number' || config.spawnRate <= 0) {
        console.error('Некорректная конфигурация уровня:', config);
        config = levelConfigs[0]; // Используем конфиг по умолчанию
    }
    
    // Проверяем, что spawnRate - целое положительное число
    const spawnRate = Math.max(20, Math.floor(config.spawnRate)); // Минимум 20 кадров
    
    if (window.time % spawnRate == 0) {
        let randomX = Math.random() * (window.innerWidth - 100) + 50;
        let isFly = Math.random() < config.flyChance;
        let enemyClass = isFly ? 'c_opponent_fly' : 'c_opponent';
        let enemyClasses = ['opponent'];
        if (isFly) enemyClasses.push('fly');
        
        try {
            let enemy = f_creat_obj(enemyClass, 20000, enemyClasses, randomX, -50, {
                dw: Math.random() * (1.3 - 0.5) + 0.5,
                dh: Math.random() * (1.3 - 0.5) + 0.5,
                alpha: 180
            });
            
            if (enemy && enemy.speed) {
                enemy.speed *= config.enemySpeed * 1.1; // Дополнительный множитель для ускорения
            }
        } catch (error) {
            console.error('Ошибка создания врага:', error);
        }
    }
    
    if (window.level >= 6 && window.time % (spawnRate * 3) == 0) {
        let shouldSpawnDemon = Math.random() < window.demonSpawnChance;
        
        if (shouldSpawnDemon) {
            let randomX = Math.random() * (window.innerWidth - 150) + 75;
            try {
                let demon = f_creat_obj('c_opponent_demon', 20000, ['opponent', 'demon'], randomX, -80, {
                    dw: 1.5,
                    dh: 1.5,
                    alpha: 180
                });
            } catch (error) {
                console.error('Ошибка создания демона:', error);
            }
        }
    }
    
    if (window.time % 600 == 0 && Math.random() < window.bonusChance) {
        let randomX = Math.random() * (window.innerWidth - 100) + 50;
        try {
            f_creat_obj('c0', 300, ['bonus'], randomX, -50, {
                dw: 0.7,
                dh: 0.7,
                alpha: 180,
                txt: '2X'
            });
        } catch (error) {
            console.error('Ошибка создания бонуса:', error);
        }
    }
    
    if (window.time - window.levelStartTime > window.levelDuration) {
        gameOver();
        return;
    }
    
    window.time++;
    requestAnimationFrame(drow);
}

function showGameComplete() {
    window.pause = true;
    let existingModal = document.getElementById('game-complete-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    let completionModal = document.createElement('div');
    completionModal.id = 'game-complete-modal';
    completionModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10003;
        backdrop-filter: blur(10px);
    `;
    
    completionModal.innerHTML = `
    <div class="completion-content" style="
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        padding: 50px;
        border-radius: 25px;
        text-align: center;
        max-width: 800px;
        width: 90%;
        border: 4px solid #00d4ff;
        box-shadow: 0 0 80px rgba(0, 212, 255, 0.7);
        position: relative;
        overflow: hidden;
    ">
        <!-- Фейерверки -->
        <div class="firework" style="position: absolute; top: 20%; left: 20%; width: 10px; height: 10px; background: gold; border-radius: 50%; animation: firework 1.5s infinite;"></div>
        <div class="firework" style="position: absolute; top: 30%; right: 20%; width: 10px; height: 10px; background: #ff6b6b; border-radius: 50%; animation: firework 1.8s infinite;"></div>
        <div class="firework" style="position: absolute; bottom: 30%; left: 25%; width: 10px; height: 10px; background: #4ecdc4; border-radius: 50%; animation: firework 2.1s infinite;"></div>
        
        <div class="celebration-header" style="margin-bottom: 30px;">
            <h1 style="color: #00d4ff; font-size: 48px; margin: 0; text-shadow: 0 0 20px rgba(0, 212, 255, 0.7);">
                🏆 ПОБЕДА! 🏆
            </h1>
            <div style="color: #4cc9f0; font-size: 24px; margin: 10px 0;">
                Вы прошли все 10 уровней!
            </div>
        </div>
        
        <div class="trophy-animation" style="font-size: 100px; margin: 20px 0;">
            🎉🎊🏅
        </div>
        
        <div class="final-stats" style="
            background: rgba(0, 212, 255, 0.1);
            border-radius: 15px;
            padding: 25px;
            margin: 30px 0;
            border: 2px solid rgba(0, 212, 255, 0.3);
        ">
            <h2 style="color: white; margin-top: 0;">Ваши достижения:</h2>
            
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                <div class="stat-item" style="background: rgba(255, 107, 107, 0.1); padding: 15px; border-radius: 10px;">
                    <div style="color: #ff6b6b; font-size: 24px;">${window.ball}</div>
                    <div style="color: white;">Итоговый счет</div>
                </div>
                
                <div class="stat-item" style="background: rgba(78, 205, 196, 0.1); padding: 15px; border-radius: 10px;">
                    <div style="color: #4ecdc4; font-size: 24px;">${window.level}</div>
                    <div style="color: white;">Максимальный уровень</div>
                </div>
                
                <div class="stat-item" style="background: rgba(255, 213, 0, 0.1); padding: 15px; border-radius: 10px;">
                    <div style="color: #FFD700; font-size: 24px;">${window.enemiesDestroyed}</div>
                    <div style="color: white;">Врагов уничтожено</div>
                </div>
                
                <div class="stat-item" style="background: rgba(156, 136, 255, 0.1); padding: 15px; border-radius: 10px;">
                    <div style="color: #9c88ff; font-size: 24px;">${window.lives}</div>
                    <div style="color: white;">Осталось жизней</div>
                </div>
            </div>
        </div>
        
        <div class="completion-message" style="
            color: white;
            font-size: 18px;
            line-height: 1.6;
            margin: 30px 0;
            padding: 20px;
            background: rgba(0, 0, 0, 0.3);
            border-radius: 10px;
        ">
            <p>🎉 Поздравляем! Вы успешно защитили котика от всех врагов и прошли все уровни!</p>
            <p>✨ Вы настоящий мастер математики и защиты!</p>
        </div>
        
        <div class="completion-buttons" style="
            display: flex;
            gap: 20px;
            justify-content: center;
            flex-wrap: wrap;
        ">
            <button id="complete-restart" style="
                padding: 18px 35px;
                font-size: 20px;
                background: linear-gradient(45deg, #00d4ff, #0099cc);
                color: white;
                border: none;
                border-radius: 50px;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 10px;
                transition: transform 0.3s;
            ">
                <span style="font-size: 24px;">🔄</span>
                <span>Начать сначала</span>
            </button>
            
            <button id="complete-menu" style="
                padding: 18px 35px;
                font-size: 20px;
                background: linear-gradient(45deg, #ff6b6b, #ff4757);
                color: white;
                border: none;
                border-radius: 50px;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 10px;
                transition: transform 0.3s;
            ">
                <span style="font-size: 24px;">🏠</span>
                <span>В главное меню</span>
            </button>
        </div>
        
        <div class="cat-celebration" style="
            margin-top: 30px;
            padding: 15px;
            background: rgba(255, 213, 0, 0.1);
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 15px;
        ">
            <span style="font-size: 40px;">😸</span>
            <span style="color: white; font-size: 18px;">
                Мяу! Спасибо за защиту! Ты лучший!
            </span>
            <span style="font-size: 40px;">🎉</span>
        </div>
    </div>
    `;
    
    document.body.appendChild(completionModal);
    const style = document.createElement('style');
    style.textContent = `
        @keyframes firework {
            0% { transform: translateY(0) scale(1); opacity: 1; }
            50% { transform: translateY(-50px) scale(1.5); opacity: 0.7; }
            100% { transform: translateY(-100px) scale(0); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    document.getElementById('complete-restart').addEventListener('click', function() {
        completionModal.remove();
        f_preloader();
    });
    
    document.getElementById('complete-menu').addEventListener('click', function() {
        completionModal.remove();
        document.getElementById('preloader').style.display = 'flex';
        if (audio_fon) {
            audio_fon.pause();
            audio_fon.currentTime = 0;
        }
    });
    
    if (typeof playsound === 'function') {
        playsound('audio/win.mp3');
    }
}

function updateStreakDisplay() {
    let streakDisplay = document.getElementById('streak-display');
    
    if (!streakDisplay) {
        let scoreContainer = document.getElementById('score-container');
        streakDisplay = document.createElement('div');
        streakDisplay.id = 'streak-display';
        streakDisplay.style.cssText = `
            position: absolute;
            right: 5%;
            top: 25%;
            color: white;
            font-size: 20px;
            font-weight: bold;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
            background: rgba(0, 0, 0, 0.5);
            padding: 8px 15px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 8px;
            z-index: 1000;
            transition: all 0.3s;
        `;
        document.body.appendChild(streakDisplay);
    }
    
    if (window.hitStreak > 0) {
        streakDisplay.style.display = 'flex';
        streakDisplay.innerHTML = `
            <span style="color: #FFD700;">🔥</span>
            <span>${window.hitStreak}/10</span>
        `;
        
        if (window.hitStreak >= 7) {
            streakDisplay.style.background = 'rgba(255, 215, 0, 0.3)';
            streakDisplay.style.boxShadow = '0 0 15px rgba(255, 215, 0, 0.5)';
            streakDisplay.style.animation = 'pulse 0.5s infinite alternate';
        } else if (window.hitStreak >= 5) {
            streakDisplay.style.background = 'rgba(255, 165, 0, 0.3)';
        } else {
            streakDisplay.style.background = 'rgba(0, 0, 0, 0.5)';
            streakDisplay.style.animation = 'none';
        }
    } else {
        streakDisplay.style.display = 'none';
    }
}

function showDoubleScoreIndicator() {
    let doubleScoreIndicator = document.getElementById('double-score-indicator');
    
    if (!doubleScoreIndicator) {
        doubleScoreIndicator = document.createElement('div');
        doubleScoreIndicator.id = 'double-score-indicator';
        doubleScoreIndicator.style.cssText = `
            position: absolute;
            right: 5%;
            top: 35%;
            color: white;
            font-size: 24px;
            font-weight: bold;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
            background: rgba(255, 215, 0, 0.3);
            padding: 10px 20px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1000;
            border: 2px solid #FFD700;
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.7);
            animation: pulse 1s infinite alternate;
        `;
        document.body.appendChild(doubleScoreIndicator);
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0% { transform: scale(1); box-shadow: 0 0 20px rgba(255, 215, 0, 0.7); }
                100% { transform: scale(1.05); box-shadow: 0 0 30px rgba(255, 215, 0, 0.9); }
            }
        `;
        document.head.appendChild(style);
    }
    
    doubleScoreIndicator.innerHTML = `
        <img src="image/bonus.jpg" alt="x2" style="width: 40px; height: 40px; border-radius: 50%;">
        <span style="color: #FFD700;">x2 АКТИВНО!</span>
        <span id="bonus-timer" style="font-size: 16px; color: white;"></span>
    `;
    
    doubleScoreIndicator.style.display = 'flex';
}

function hideDoubleScoreIndicator() {
    let doubleScoreIndicator = document.getElementById('double-score-indicator');
    if (doubleScoreIndicator) {
        doubleScoreIndicator.style.display = 'none';
    }
}

function updateBonusTimer() {
    if (window.streakBonusActive && window.streakBonusEndTime > window.time) {
        let secondsLeft = Math.ceil((window.streakBonusEndTime - window.time) / 60);
        let timerElement = document.getElementById('bonus-timer');
        if (timerElement) {
            timerElement.textContent = ` (${secondsLeft}с)`;
        }
    }
}

function activateStreakBonus() {
    window.streakBonusActive = true;
    window.streakBonusEndTime = window.time + 600; 
    window.doubleScore = true;
    showDoubleScoreIndicator();
    let effect = f_creat_obj('c0', 2000, [], window.cat.x, window.cat.y, {
        dw: 4,
        dh: 4,
        txt: '✨ x2 АКТИВНО! ✨',
        color: '#FFD700'
    });
    
    if (effect && effect.picture) {
        effect.picture.style.fontSize = '24px';
        effect.picture.style.fontWeight = 'bold';
    }
    playsound('audio/x2bonus.mp3');
    window.hitStreak = 0;
    updateStreakDisplay();
}

function deactivateStreakBonus() {
    window.streakBonusActive = false;
    window.doubleScore = false;
    hideDoubleScoreIndicator();
    let effect = f_creat_obj('c0', 1500, [], window.cat.x, window.cat.y, {
        dw: 3,
        dh: 3,
        txt: '💫 x2 ЗАВЕРШЕНО',
        color: '#888'
    });
}