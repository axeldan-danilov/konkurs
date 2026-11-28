// Получаем элементы DOM
const santa = document.getElementById('santa');
const mathProblem = document.getElementById('math-problem');
const gameContainer = document.getElementById('game-container');
const progressItems = document.querySelectorAll('.progress-item');
const mainMenu = document.getElementById('main-menu');
const startGameButton = document.getElementById('start-game');
const storyScreen = document.getElementById('story-screen');
const startAfterStoryButton = document.getElementById('start-after-story');
const finalStoryScreen = document.getElementById('final-story-screen');
const restartAfterFinalStoryButton = document.getElementById('restart-after-final-story');
const healthContainer = document.getElementById('health-container');
const levelElement = document.getElementById('level');
const progressContainer = document.getElementById('progress-container');
const gameInfo = document.getElementById('game-info');
const levelCompleteMessage = document.getElementById('level-complete-message');
const nextLevelButton = document.getElementById('next-level-button');
const gameOverMessage = document.getElementById('game-over-message');
const retryLevelButton = document.getElementById('retry-level-button');
const gameCompleteMessage = document.getElementById('game-complete-message');
const restartGameButton = document.getElementById('restart-game-button');
const lifeImage = document.getElementById('life-image');

// Игровые переменные
let health = 5; // 5 жизней
let correctAnswersCount = 0;
let currentLevel = 1; // Инициализация currentLevel
let currentProblem = generateMathProblem(currentLevel); // Передаем currentLevel
let santaPosition = 50;
let currentAnswers = [];
const answerSpawnDelay = 2000;
const maxAnswersOnScreen = 5;
let hasCorrectAnswer = false;
let isGameActive = false;
let answerTimer;

// Массив с картинками для каждого уровня
const progressImages = [
    'image/shapka.png', // Уровень 1
    'image/sapogi.png', // Уровень 2
    'image/nakidka.png', // Уровень 3
    'image/meshok.png', // Уровень 4
    'image/posox.png' // Уровень 5
];

// Массив с картинками для каждого уровня (под сердцами)
const lifeImages = [
    'image/d1.png', // Уровень 1
    'image/d2.png', // Уровень 2
    'image/d3.png', // Уровень 3
    'image/d4.png', // Уровень 4
    'image/d5.png'  // Уровень 5
];

// Функция для показа информации об игре
function showGameInfo() {
    gameInfo.style.display = 'flex'; // Показываем блок с информацией об игре
}

// Функция для скрытия информации об игре
function hideGameInfo() {
    gameInfo.style.display = 'none'; // Скрываем блок с информацией об игре
}

// Генерация математической задачи
function generateMathProblem(level) {
    let num1, num2, operator, correctAnswer;
    switch (level) {
        case 1:
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 10) + 1;
            operator = '_____'; // Заглушка для отображения
            correctAnswer = num1 > num2 ? '>' : num1 < num2 ? '<' : '=';
            break;
        case 2:
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 10) + 1;
            operator = '+';
            correctAnswer = num1 + num2;
            break;
        case 3:
            // Генерация задачи: большее число минус меньшее число
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 10) + 1;
            if (num1 < num2) {
                // Если первое число меньше второго, меняем их местами
                [num1, num2] = [num2, num1];
            }
            operator = '-';
            correctAnswer = num1 - num2;
            break;
        case 4:
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 10) + 1;
            operator = '*';
            correctAnswer = num1 * num2;
            break;
        case 5:
            num1 = Math.floor(Math.random() * 10) + 1;
            num2 = Math.floor(Math.random() * 9) + 1; // Исключаем 0
            while (num1 % num2 !== 0) { // Убедимся, что результат целый
                num1 = Math.floor(Math.random() * 10) + 1;
                num2 = Math.floor(Math.random() * 9) + 1;
            }
            operator = '/';
            correctAnswer = num1 / num2;
            break;
        default:
            num1 = 1;
            num2 = 1;
            operator = '+';
            correctAnswer = 2;
    }
    return { num1, num2, operator, correctAnswer };
}

// Отображение задачи на экране
function displayProblem() {
    const { num1, num2, operator } = currentProblem;
    if (currentLevel === 1) {
        // Уменьшаем расстояние между числами на первом уровне
        mathProblem.innerHTML = `${num1}&nbsp;${operator}&nbsp;${num2}`;
    } else {
        mathProblem.textContent = `${num1} ${operator} ${num2} = ?`;
    }
}

// Обновление уровня
function updateLevel() {
    levelElement.textContent = `Уровень: ${currentLevel}`;
}

// Обновление картинки прогресса
function updateProgressImage() {
    const progressImage = progressItems[0].querySelector('.progress-image');
    progressImage.src = progressImages[currentLevel - 1]; // Меняем картинку в зависимости от уровня
}

// Обновление картинки под сердцами
function updateLifeImage() {
    lifeImage.src = lifeImages[currentLevel - 1]; // Обновляем картинку в зависимости от уровня
}

// Обновление прогресса
function updateProgress() {
    const progressOverlay = progressItems[0].querySelector('.progress-overlay');
    const fillPercentage = (correctAnswersCount / 5) * 100; // 5 правильных ответов для заполнения

    if (fillPercentage < 100) {
        // Открываем картинку сверху вниз
        progressOverlay.style.clipPath = `polygon(0 ${fillPercentage}%, 100% ${fillPercentage}%, 100% 100%, 0 100%)`;
    } else {
        // Прогресс заполнен, уровень пройден
        if (currentLevel === 5) {
            // Если это 5 уровень, завершаем игру
            gameComplete();
        } else {
            // Иначе переходим на следующий уровень
            levelComplete();
        }
    }
}

// Удаление картинки здоровья
function removeHealth() {
    if (health > 0 && healthContainer.lastElementChild) {
        healthContainer.removeChild(healthContainer.lastElementChild);
        health--;
    }
    if (health === 0) {
        // Жизни закончились, проигрыш
        gameOver();
    }
}

// Функция для завершения уровня
function levelComplete() {
    isGameActive = false;
    clearTimeout(answerTimer);
    levelCompleteMessage.style.display = 'block'; // Показываем сообщение о завершении уровня
}

// Функция для проигрыша
function gameOver() {
    isGameActive = false;
    clearTimeout(answerTimer);
    gameOverMessage.style.display = 'block'; // Показываем сообщение о проигрыше
}

// Функция для завершения игры
function gameComplete() {
    isGameActive = false;
    clearTimeout(answerTimer);

    // Скрываем все элементы, кроме финального экрана с победой
    mainMenu.style.display = 'none';
    storyScreen.style.display = 'none';
    gameContainer.style.display = 'none';
    gameInfo.style.display = 'none';
    levelCompleteMessage.style.display = 'none';
    gameOverMessage.style.display = 'none';
    gameCompleteMessage.style.display = 'none';

    // Показываем финальный экран с победой
    finalStoryScreen.style.display = 'block';
}

// Создание ответа (правильного или неправильного)
function createAnswer() {
    if (!isGameActive || currentAnswers.length >= maxAnswersOnScreen) return;

    const { correctAnswer } = currentProblem;

    if (!hasCorrectAnswer) {
        const correctAnswerDiv = document.createElement('div');
        correctAnswerDiv.classList.add('answer');
        correctAnswerDiv.dataset.correct = true;

        // Создаем элемент img для картинки
        const img = document.createElement('img');
        img.src = 'image/kaplya.png'; // Путь к картинке для правильного ответа
        img.alt = 'Правильный ответ';
        correctAnswerDiv.appendChild(img);

        // Создаем элемент span для текста ответа
        const answerText = document.createElement('span');
        answerText.textContent = correctAnswer; // Текст ответа
        correctAnswerDiv.appendChild(answerText);

        if (placeAnswerWithoutOverlap(correctAnswerDiv)) {
            gameContainer.appendChild(correctAnswerDiv);
            currentAnswers.push(correctAnswerDiv);
            hasCorrectAnswer = true;
            moveAnswer(correctAnswerDiv);
        }
    }

    createWrongAnswer();

    if (isGameActive) {
        answerTimer = setTimeout(createAnswer, answerSpawnDelay);
    }
}

// Создание неправильного ответа
function createWrongAnswer() {
    if (!isGameActive) return;

    const { correctAnswer } = currentProblem;

    const wrongAnswerDiv = document.createElement('div');
    wrongAnswerDiv.classList.add('answer');
    wrongAnswerDiv.dataset.correct = false;

    // Создаем элемент img для картинки
    const img = document.createElement('img');
    img.src = 'image/kaplya.png'; // Путь к картинке для неправильного ответа
    img.alt = 'Неправильный ответ';
    wrongAnswerDiv.appendChild(img);

    // Создаем элемент span для текста ответа
    const answerText = document.createElement('span');
    if (currentLevel === 1) {
        // Для первого уровня генерируем случайный знак: >, < или =
        const possibleAnswers = ['>', '<', '='];
        answerText.textContent = possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];
    } else {
        answerText.textContent = correctAnswer + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 5) + 1);
    }
    wrongAnswerDiv.appendChild(answerText);

    if (placeAnswerWithoutOverlap(wrongAnswerDiv)) {
        gameContainer.appendChild(wrongAnswerDiv);
        currentAnswers.push(wrongAnswerDiv);
        moveAnswer(wrongAnswerDiv);
    }
}

// Размещение ответа без пересечений
function placeAnswerWithoutOverlap(answer) {
    let left, top;
    let isOverlap;
    let attempts = 0;
    const maxAttempts = 100;

    const gameContainerRect = gameContainer.getBoundingClientRect();

    do {
        isOverlap = false;
        left = Math.random() * (gameContainerRect.width - 50);
        top = 0;
        answer.style.left = `${left}px`;
        answer.style.top = `${top}px`;

        const answerRect = answer.getBoundingClientRect();
        for (const existingAnswer of currentAnswers) {
            const existingRect = existingAnswer.getBoundingClientRect();
            if (
                answerRect.left < existingRect.right &&
                answerRect.right > existingRect.left &&
                answerRect.top < existingRect.bottom &&
                answerRect.bottom > existingRect.top
            ) {
                isOverlap = true;
                break;
            }
        }

        attempts++;
        if (attempts >= maxAttempts) {
            answer.remove();
            return false;
        }
    } while (isOverlap);

    return true;
}

// Движение ответа вниз
function moveAnswer(answer) {
    function move() {
        const answerRect = answer.getBoundingClientRect();
        const containerRect = gameContainer.getBoundingClientRect();

        if (answerRect.bottom >= containerRect.bottom) {
            answer.remove();
            const index = currentAnswers.indexOf(answer);
            if (index !== -1) {
                currentAnswers.splice(index, 1);
            }

            // Если ответ правильный и не пойман, убираем жизнь
            if (answer.dataset.correct === 'true') {
                hasCorrectAnswer = false;
                removeHealth(); // Убираем жизнь за пропуск правильного ответа
            }
        } else {
            answer.style.top = `${parseFloat(answer.style.top) + 0.5}px`;
            requestAnimationFrame(move);
        }
    }

    move();
}

// Проверка столкновения Деда Мороза с ответами
function checkCollisions() {
    const santaRect = santa.getBoundingClientRect();

    currentAnswers.forEach((answer, index) => {
        const answerRect = answer.getBoundingClientRect();

        // Проверка столкновения
        if (
            santaRect.left < answerRect.right &&
            santaRect.right > answerRect.left &&
            santaRect.top < answerRect.bottom &&
            santaRect.bottom > answerRect.top
        ) {
            // Проверяем, совпадает ли ответ с правильным значением
            if (answer.textContent == currentProblem.correctAnswer) {
                // Правильный ответ
                correctAnswersCount++;
                updateProgress();
                answer.remove();
                currentAnswers.splice(index, 1);
                hasCorrectAnswer = false;

                // Генерация новой задачи
                currentProblem = generateMathProblem(currentLevel);
                displayProblem();
            } else {
                // Неправильный ответ
                removeHealth(); // Убираем жизнь за соприкосновение с неправильным ответом
                answer.remove(); // Удаляем неправильный ответ
                currentAnswers.splice(index, 1);
            }
        }
    });
}

// Обновление игры
function updateGame() {
    if (!isGameActive) return;

    checkCollisions(); // Проверка столкновений
    requestAnimationFrame(updateGame); // Рекурсивный вызов для постоянной проверки
}

// Движение Деда Мороза
function moveSanta(direction) {
    if (!isGameActive) return;

    if (direction === 'left' && santaPosition > 0) {
        santaPosition -= 2;
    } else if (direction === 'right' && santaPosition < 100) {
        santaPosition += 2;
    }

    santa.style.left = `${santaPosition}%`;
}

// Сброс игры
function resetGame() {
    health = 5; // 5 жизней
    correctAnswersCount = 0;
    currentProblem = generateMathProblem(currentLevel);
    displayProblem();
    currentAnswers.forEach(answer => answer.remove());
    currentAnswers = [];
    hasCorrectAnswer = false;
    isGameActive = true;

    // Восстанавливаем картинки здоровья (5 сердечек)
    healthContainer.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const healthImage = document.createElement('img');
        healthImage.src = 'image/heart.png';
        healthImage.alt = 'Здоровье';
        healthImage.classList.add('health-image');
        healthContainer.appendChild(healthImage);
    }

    // Сбрасываем прогресс
    const progressOverlay = progressItems[0].querySelector('.progress-overlay');
    progressOverlay.style.clipPath = `polygon(0 100%, 100% 100%, 100% 100%, 0 100%)`;

    showGameInfo(); // Показываем информацию об игре
}

// Управление Дедом Морозом
document.addEventListener('keydown', (event) => {
    if (!isGameActive) return;

    if (event.key === 'ArrowLeft') {
        moveSanta('left');
    } else if (event.key === 'ArrowRight') {
        moveSanta('right');
    }
});

// Начало новой игры
startGameButton.addEventListener('click', () => {
    mainMenu.style.display = 'none';
    storyScreen.style.display = 'block'; // Показываем экран с историей
});

// Начало игры после прочтения истории
startAfterStoryButton.addEventListener('click', () => {
    storyScreen.style.display = 'none';
    currentLevel = 1;
    resetGame();
    gameContainer.style.display = 'block';
    isGameActive = true;
    showGameInfo();
    updateLevel();
    updateProgressImage();
    updateLifeImage(); // Обновляем картинку под сердцами
    createAnswer();
    updateGame(); // Запуск проверки столкновений
});

// Переход на следующий уровень
nextLevelButton.addEventListener('click', () => {
    if (currentLevel === 5) {
        // Если это был 5 уровень, завершаем игру
        gameComplete();
    } else {
        currentLevel++;
        levelCompleteMessage.style.display = 'none'; // Скрываем сообщение о завершении уровня
        resetGame();
        updateLevel();
        updateProgressImage(); // Меняем картинку прогресса
        updateLifeImage(); // Обновляем картинку под сердцами
        createAnswer();
        updateGame(); // Запуск проверки столкновений
    }
});

// Повтор уровня
retryLevelButton.addEventListener('click', () => {
    gameOverMessage.style.display = 'none';
    resetGame();
    updateLevel();
    updateProgressImage();
    updateLifeImage(); // Обновляем картинку под сердцами
    createAnswer();
    updateGame(); // Запуск проверки столкновений
});

// Перезапуск игры после завершения (обновление страницы)
restartAfterFinalStoryButton.addEventListener('click', () => {
    location.reload(); // Полностью обновляем страницу
});

// Перезапуск игры с главного меню
restartGameButton.addEventListener('click', () => {
    location.reload(); // Полностью обновляем страницу
});