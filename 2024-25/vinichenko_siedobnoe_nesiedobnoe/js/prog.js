// Глобальные переменные
let obj = []; 
let count = 0;
let time = 0;
let ball = 0;
let pause = false; 
let date1 = Date.now();
let level = 1; // Добавлен уровень игры

// Глобальные переменные для игровых параметров
let colors, edibleItems, inedibleItems, allItems, specialObjectTypes;
let lastSpecialObjectTime = 0;

// Массивы для отслеживания использованных сообщений
let usedCloudMessages = new Set();
let usedStarMessages = new Set();

// Глобальная функция игрового цикла
function drow() {
    for(let value in obj){
        obj[value].f0();
        obj[value].f1();
    }
    time++;
    
    // Создание подвижных предметов
    if(time % 40 == 0) {
        let randomIndex = Math.floor(Math.random() * allItems.length);
        let selectedItem = allItems[randomIndex];
        let isEdible = edibleItems.includes(selectedItem);
        
        obj['id'+count] = new c_move(count, 30000);
        obj['id'+count].isEdible = isEdible;
        let itemElement = obj['id'+count].picture;
        let randomColor = colors[Math.floor(Math.random() * colors.length)];
        itemElement.style.backgroundColor = randomColor;
        itemElement.style.boxShadow = `0 0 20px ${randomColor}`;

        itemElement.innerHTML = selectedItem;
        setTimeout(() => {
            if(itemElement && itemElement.parentNode) {
                itemElement.parentNode.removeChild(itemElement);
                delete obj['id'+count];
            }
        }, 10000);
        count++;
    }
    
    // Создание специальных объектов (звезды/облака)
    if (time - lastSpecialObjectTime > 400) { // 40 секунд
        let specialType = specialObjectTypes[Math.floor(Math.random() * specialObjectTypes.length)];

        if (specialType === 'star') {
            obj['id'+count] = new c_star(count, 10000);
        } else if (specialType === 'cloud') {
            obj['id'+count] = new c_cloud(count, 20000);
        }
        
        lastSpecialObjectTime = time;
        count++;
    }

    if(!pause) requestAnimationFrame(drow);
}

function f_click(event) {
    const clickSound = document.getElementById('click-sound');
    clickSound.currentTime = 0;
    clickSound.play();

    let id = event.currentTarget.getAttribute('id');
    let currentObj = obj[id];
    let clickedElement = event.currentTarget;

    // Обработка специальных объектов(облака и звезды)
    if (currentObj instanceof c_star || currentObj instanceof c_cloud) {
        currentObj.showMessage();
        return;
    }

    // Регулярная обработка начисление баллов с учетом уровня
    let isCorrectItem;
    if (level === 1) {
        isCorrectItem = currentObj.isEdible;
    } else {
        isCorrectItem = !currentObj.isEdible;
    }

    if (isCorrectItem) {
        ball += 1;
        clickedElement.classList.add('pulse-green');        
    } else {
        ball -= 1;
        clickedElement.classList.add('pulse-red');
    }    

    setTimeout(() => {
        if(clickedElement && clickedElement.parentNode) {
            clickedElement.parentNode.removeChild(clickedElement);
            delete obj[id];
        }
    }, 1000);

    schet.innerHTML = Math.ceil(ball);
    
    // Условия окончания игры для каждого уровня
    if(ball >= 15 && level === 1){
        startSecondLevel();
    } else if(ball >= 15 && level === 2){
        endGame(true);
    }

    if(ball <= -3){
        endGame(false);
    }
}

function startSecondLevel() {
    // Очистка сцены
    const scene1 = document.getElementById('scene1');
    scene1.innerHTML = '';
    
    // Обновление задания
    const osn = document.getElementById('osn');
    osn.textContent = 'Найди 15 несъедобных предметов';

    // Сброс переменных
    obj = [];
    count = 0;
    time = 0;
    ball = 0;
    pause = false;
    level = 2;

    // Сброс использованных сообщений
    usedCloudMessages.clear();
    usedStarMessages.clear();
    
    // Перезапуск игрового цикла
    drow();
}

function endGame(isWin) {
    const backgroundMusic = document.getElementById('background-music');
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;

    const endGameSound = new Audio('audio/bang2.mp3');
    endGameSound.play();

    pause = true;
    date1 = Date.now() - date1;

    setTimeout(() => {
        if (isWin) {
            alert('Отлично!!! Ваше время: ' + Math.round(date1/1000) + ' сек.');
        } else {
            alert('Вам нужно еще потренироваться');
        }
        
        // Сброс состояния игры
        document.getElementById('start-screen').style.display = 'flex';
        document.getElementById('game-container').style.display = 'none';
        
        // Сброс уровня
        level = 1;
        const osn = document.getElementById('osn');
        osn.textContent = 'Найди 15 съедобных предметов';
    }, 500);
}

document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const gameContainer = document.getElementById('game-container');
    const backgroundMusic = document.getElementById('background-music');

    startScreen.addEventListener('click', () => {
        startScreen.style.display = 'none';
        gameContainer.style.display = 'block';

        backgroundMusic.currentTime = 0;
        backgroundMusic.play();

        // Сброс игровых переменных
        scene1.innerHTML="";
        obj = [];
        count = 0;
        time = 0;
        ball = 0;
        pause = false;
        level = 1;
        date1 = Date.now();
        lastSpecialObjectTime = 0;

        // Инициализация глобальных переменных
        colors = [
            'blue', 'red', 'green', 'orange', 'purple', 'brown',
            'coral', 'teal', 'magenta', 'lime', 'navy', 'maroon'
        ];
        
        edibleItems = [
            "мандарин", "оливье", "клюква", "селедка", "карамель", 
            "шампанское", "торт", "апельсин", "фисташки", "пунш", 
            "груша", "холодец", "желе", "винегрет", "вишня"
        ];
        inedibleItems = [
            "елка", "игрушка", "подарок", "снежинка", "гирлянда", 
            "свеча", "конфетти", "фейерверк", "снеговик", "коробка", 
            "шарик", "стол", "открытка", "мишура", "лента"
        ];
        allItems = [...edibleItems, ...inedibleItems];
        specialObjectTypes = ['star', 'cloud'];
        
        // Запуск игрового цикла
        drow();
    });
});