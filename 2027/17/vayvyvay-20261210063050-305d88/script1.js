// Данные для игры с изображениями
const gameData = {
    level1: {
        character: "Свинка Пеппа",
        image: "https://i.pinimg.com/originals/ec/49/e8/ec49e8dec5c7a9cebeb365baa9a80de4.png",
        backupImage: "https://upload.wikimedia.org/wikipedia/ru/thumb/3/33/Peppa_Pig_character.png/1200px-Peppa_Pig_character.png",
        color: "#ff66b2",
        instructions: "Нажимай на неправильные ответы!",
        targets: [
            { text: "1 + 2 = 5", correct: false },
            { text: "3 + 3 = 6", correct: true },
            { text: "2 × 2 = 5", correct: false },
            { text: "5 - 2 = 3", correct: true },
            { text: "4 + 1 = 6", correct: false },
            { text: "10 ÷ 2 = 5", correct: true },
            { text: "7 - 3 = 5", correct: false },
            { text: "8 ÷ 4 = 2", correct: true },
            { text: "8 ÷ 4 = 3", correct: false }
        ]
    },
    level2: {
        character: "Джордж",
        image: "https://i.pinimg.com/originals/14/c6/46/14c64628135802900659926dd0ea505d.jpg",
        backupImage: "https://upload.wikimedia.org/wikipedia/ru/thumb/f/f2/George_Pig.png/1200px-George_Pig.png",
        color: "#4CAF50",
        instructions: "Джордж выбирает неправильные высказывания!",
        targets: [
            { text: "Небо зелёное", correct: false },
            { text: "Солнце светит днём", correct: true },
            { text: "Вода сухая", correct: false },
            { text: "Земля круглая", correct: true },
            { text: "Рыбы летают", correct: false },
            { text: "Птицы имеют крылья", correct: true },
            { text: "Снег горячий", correct: false },
            { text: "Огонь жжётся", correct: true },
            { text: "Снег розового цвета", correct: false  }
        ]
    }
};

// Состояние игры
let gameState = {
    currentLevel: 1,
    score: 0,
    maxScore: 5,
    gameEnded: false
};

// Элементы DOM
const levelElement = document.getElementById('level');
const scoreElement = document.getElementById('score');
const characterElement = document.getElementById('character');
const characterImage = document.getElementById('character-image');
const currentCharacterImg = document.getElementById('current-character-img');
const currentCharacterCircle = document.getElementById('current-character-circle');
const currentCharacterName = document.getElementById('current-character-name');
const targetsContainer = document.getElementById('targets-container');
const instructionsText = document.getElementById('instructions-text');
const instructionsDiv = document.querySelector('.instructions');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const restartBtn = document.getElementById('restart-btn');
const container = document.querySelector('.container');
const footer = document.querySelector('footer');

// Инициализация игры
function initGame() {
    gameState.currentLevel = 1;
    gameState.score = 0;
    gameState.gameEnded = false;
    
    updateUI();
    createTargets();
}

// Обновление интерфейса
function updateUI() {
    const levelData = gameState.currentLevel === 1 ? gameData.level1 : gameData.level2;
    
    levelElement.textContent = gameState.currentLevel;
    scoreElement.textContent = gameState.score;
    characterElement.textContent = levelData.character;
    currentCharacterName.textContent = levelData.character;
    instructionsText.textContent = levelData.instructions;
    
    // Обновление изображения персонажа
    currentCharacterImg.src = levelData.image;
    currentCharacterImg.alt = levelData.character;
    
    // Добавляем обработчик ошибки загрузки изображения
    currentCharacterImg.onerror = function() {
        this.src = levelData.backupImage;
    };
    
    // Обновление стилей в зависимости от уровня
    if (gameState.currentLevel === 1) {
        // Уровень 1 - Пеппа
        container.classList.remove('level2');
        container.classList.add('level1');
        currentCharacterCircle.className = 'character-circle peppa-circle';
        currentCharacterName.className = 'character-name peppa-name';
        instructionsDiv.className = 'instructions';
        footer.className = '';
    } else {
        // Уровень 2 - Джордж
        container.classList.remove('level1');
        container.classList.add('level2');
        currentCharacterCircle.className = 'character-circle george-circle';
        currentCharacterName.className = 'character-name george-name';
        instructionsDiv.className = 'instructions level2-instructions';
        footer.className = 'level2';
    }
    
    // Обновление прогресса
    const progressPercent = (gameState.score / gameState.maxScore) * 100;
    progressFill.style.width = `${progressPercent}%`;
    progressText.textContent = `${Math.round(progressPercent)}%`;
}

// Создание целей
function createTargets() {
    targetsContainer.innerHTML = '';
    
    const levelData = gameState.currentLevel === 1 ? gameData.level1 : gameData.level2;
    
    // Перемешиваем цели
    const shuffledTargets = [...levelData.targets].sort(() => Math.random() - 0.5);
    
    shuffledTargets.forEach((target, index) => {
        const targetElement = document.createElement('div');
        targetElement.className = `target level${gameState.currentLevel}`;
        targetElement.dataset.correct = target.correct;
        
        // Добавляем иконку
        const iconElement = document.createElement('i');
        iconElement.className = gameState.currentLevel === 1 ? 'fas fa-flower' : 'fas fa-comment';
        iconElement.classList.add('target-icon');
        
        // Текст цели
        const textElement = document.createElement('div');
        textElement.className = 'target-text';
        textElement.textContent = target.text;
        
        targetElement.appendChild(iconElement);
        targetElement.appendChild(textElement);
        
        // Обработчик клика
        targetElement.addEventListener('click', () => handleTargetClick(targetElement, target.correct));
        
        targetsContainer.appendChild(targetElement);
    });
}

// Обработка клика по цели
function handleTargetClick(targetElement, isCorrect) {
    if (gameState.gameEnded) return;
    
    // Если цель уже была нажата, игнорируем
    if (targetElement.classList.contains('correct') || targetElement.classList.contains('incorrect')) {
        return;
    }
    
    if (!isCorrect) {
        // Правильный выбор - неправильное утверждение
        targetElement.classList.add('correct');
        gameState.score++;
        
        // Анимация "выстрела"
        const bullet = document.createElement('div');
        bullet.innerHTML = gameState.currentLevel === 1 ? '<i class="fas fa-heart"></i>' : '<i class="fas fa-dinosaur"></i>';
        bullet.style.position = 'absolute';
        bullet.style.fontSize = '30px';
        bullet.style.color = gameState.currentLevel === 1 ? '#ff66b2' : '#4CAF50';
        bullet.style.zIndex = '10';
        bullet.style.left = '-40px';
        bullet.style.top = '50%';
        targetElement.appendChild(bullet);
        
        // Анимация полета пули
        setTimeout(() => {
            bullet.style.transition = 'transform 0.5s ease';
            bullet.style.transform = 'translateX(100px) translateY(-50px)';
        }, 10);
        
        // Удаление пули после анимации
        setTimeout(() => {
            bullet.remove();
        }, 600);
        
        // Проверка перехода на следующий уровень
        if (gameState.score >= gameState.maxScore) {
            if (gameState.currentLevel === 1) {
                // Переход на второй уровень
                setTimeout(() => {
                    gameState.currentLevel = 2;
                    gameState.score = 0;
                    updateUI();
                    createTargets();
                    
                    // Сообщение о переходе
                    alert('Отлично! Пеппа переходит на следующий уровень! Теперь Джордж выбирает неправильные высказывания!');
                }, 800);
            } else {
                // Конец игры
                gameState.gameEnded = true;
                setTimeout(() => {
                    // Показываем победное сообщение
                    showVictoryMessage();
                }, 800);
            }
        }
    } else {
        // Неправильный выбор - правильное утверждение
        targetElement.classList.add('incorrect');
        
        // Анимация неправильного выбора
        targetElement.style.animation = 'none';
        setTimeout(() => {
            targetElement.style.animation = 'shake 0.5s';
        }, 10);
    }
    
    updateUI();
}

// Показать победное сообщение
function showVictoryMessage() {
    // Создаем модальное окно с победным сообщением
    const victoryModal = document.createElement('div');
    victoryModal.className = 'victory-modal';
    victoryModal.innerHTML = `
        <div class="victory-content">
            <h2>УРА! Ты выиграл!</h2>
            <div class="victory-icon">
                <i class="fas fa-trophy"></i>
            </div>
            <p class="victory-message">Экзамен сдал! Иди наконец-то поспи !!!!</p>
            <button id="close-victory-btn" class="btn victory-btn">
                <i class="fas fa-smile"></i> Отлично!
            </button>
        </div>
    `;
    
    // Добавляем стили для модального окна
    const style = document.createElement('style');
    style.textContent = `
        .victory-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            animation: fadeIn 0.5s ease;
        }
        
        .victory-content {
            background: linear-gradient(to bottom, #99ff99, #66ff66);
            padding: 40px;
            border-radius: 25px;
            text-align: center;
            max-width: 500px;
            width: 90%;
            border: 8px solid #33cc33;
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.4);
        }
        
        .victory-content h2 {
            color: #006600;
            font-size: 36px;
            margin-bottom: 20px;
            text-shadow: 2px 2px 4px rgba(255, 255, 255, 0.5);
        }
        
        .victory-icon {
            font-size: 80px;
            color: #ffcc00;
            margin: 20px 0;
            animation: bounce 1s infinite;
        }
        
        .victory-message {
            font-size: 24px;
            color: #006600;
            font-weight: bold;
            margin-bottom: 30px;
            line-height: 1.4;
        }
        
        .victory-btn {
            background: linear-gradient(to right, #33cc33, #66ff66);
            color: white;
            font-size: 20px;
            padding: 15px 40px;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(victoryModal);
    
    // Обработчик закрытия модального окна
    document.getElementById('close-victory-btn').addEventListener('click', () => {
        victoryModal.remove();
        style.remove();
        initGame(); // Начинаем новую игру
    });
}

// Обработчик кнопки "Новая игра"
restartBtn.addEventListener('click', initGame);

// Добавляем анимацию тряски
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Запуск игры при загрузке страницы
window.addEventListener('load', initGame);