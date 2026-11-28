const f = new c_multGeneration();

const preloader = document.getElementById('preloader');

// первоначальное положения фона
let bgFarY = 0;                 
let bgMidY = 0;
let bgNearY = 0;

// скорость фона
let speedFar  = 0.48;
let speedMid  = 1.2;
let speedNear = 1.92;

// элементы фона
let bgFar  = document.getElementById('bgFar');   // туманности
let bgMid  = document.getElementById('bgMid');   // планеты
let bgNear = document.getElementById('bgNear');  // звезды

// переменные для времени смен примеров
const TASK_DURATION_FRAMES = 15 * 60;            // 15 секунд при 60 FPS
let taskTimer = 0;

// базовые скорости спавна астероидов
const ASTEROID_SPAWN_BASE = 190;                 // базовая
const ASTEROID_SPAWN_MEDIUM = 150;               // средняя
const ASTEROID_SPAWN_FAST = 120;                 // высокая

let pause = true;
       
let obj_move = {};

// ограничение в частоте кадров
const FIXED_FPS = 60;                            // ограничение в 60 fps
const FIXED_STEP = 1000 / FIXED_FPS;             // 16.666 мс

let lastTime = performance.now();
let accumulator = 0;

// фоновая музыка
let audio_fon = new Audio('audio/lvl1.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;

// базовые значения для игры
let obj = {};
let count = 0;
let streak = 0;                               // серия
let ball = 0;                                 // очки
let time = 0;                                 

// режим time
const MAX_TIME = 150;                         // максимальное время
let bonusTime = 0;                            // бонусная время
let gameStartTime = 0;                        // когда началась игра
let gameDuration = 0;                         // таймер игры  

// режим lives
const MAX_LIVES = 5;                          // максимальное количество жизней
let lives = 0;                                // 3 жизни для режима lives

let ASTEROID_SPAWN = ASTEROID_SPAWN_BASE;     // стартовая скорость спавна астероидов
let maxStreak = 0;                            // максимальная серия

let gameMode = null;                          // Игровой режим

// запуск выбранный режим
function startGame(mode){
    gameMode = mode;
    f_preloader();
}

function f_preloader(){
    preloader.hidden = true;

    // СБРОС СОСТОЯНИЯ ИГРЫ
    obj = {};
    count = 0;
    streak = 0;
    ball = 0;
    time = 0;
    taskTimer = 0;
    maxStreak = 0
    
    if (gameMode === 'time'){
        bonusTime = 0;                            // бонусная время
        gameDuration = 2 * 60 * 1000;             // 2 минуты в миллисекундах
    }else if(gameMode === 'lives'){
        lives = 3;                                // 3 жизни для режима lives
    }
    
    ASTEROID_SPAWN = ASTEROID_SPAWN_BASE;
    
    pause = false;

    scene1.innerHTML = ''; // очистить сцену

    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:180});
    obj_move = obj['id'+(count-1)];

    interface();
    gameStartTime = Date.now(); // время началы игры

    audio_fon.currentTime = 0;
    audio_fon.play();

    requestAnimationFrame(drow);
}

function showResultScreen(){
    const result = document.createElement('div');
    result.id = 'resultScreen';
    result.className = 'personaj';

    result.innerHTML = `
        <div class="resultBox">
            <h1>Игра окончена</h1>
            <p>Очки: <b>${ball}</b></p>
            <p>Макс. серия: <b>${maxStreak}</b></p>
            <button onclick="f_preloader()">Играть снова</button>
            <button onclick="goToMainMenu()">Вернуться в меню</button>
        </div>
    `;

    scene1.appendChild(result);
}

function endGame(){
    pause = true;
    audio_fon.pause();
    
    // очистка всех элементов интерфейса
    const equation = document.getElementById ('equation');
    const schet    = document.getElementById ('schet');
    const combo    = document.getElementById ('combo');
    
    if(equation) equation.remove();
    if(schet)    schet.remove();
    if(combo)    combo.remove();

    // очистка всех объектов
    for(let key in obj){
        obj[key].удалить_объект();
    }
    obj = {};

    showResultScreen();
}

// обновление  всех данных (таймер, очки, серияб)
function updateData(){
    let eq = document.getElementById('equation')

    let sc = document.getElementById('schet');
    let cm = document.getElementById('combo');
    let tm = document.getElementById('time');
    let lf = document.getElementById('lives');
    
    sc.textContent = ball;
    cm.textContent = streak;
    
    if(streak >= 5 && streak < 20){
        eq.style.backgroundColor = 'rgba(235, 130, 10, 0.66)'
    }else if(streak >= 20){
        eq.style.backgroundColor = 'rgba(235, 10, 10, 0.66)'
    }else(
        eq.style.backgroundColor = 'rgba(10, 130, 235, 0.658)'
    )

    if(gameMode === 'time' && tm){
        let now = Date.now();                                          // текущее время
        let gameTimePassed = now - gameStartTime;                      // сколько мс прошло с момента запуска
        let totalGameTime = gameDuration + bonusTime;                  // общее время с бонусом
        let gameTimeLeft = totalGameTime - gameTimePassed;             // сколько мс осталось

        let secondsLeft = Math.max(0, Math.ceil(gameTimeLeft / 1000)); // перевод мс в с 
        tm.textContent = secondsLeft;

        // цвет таймера
        if(secondsLeft <= 15){
            tm.style.borderColor = '#ff1900ff';
        }else if(secondsLeft <= 40){
            tm.style.borderColor = '#ffcc00ff';
        }else{
            tm.style.borderColor = '#32f14bff';
        }
    }else if(gameMode === 'lives' && lf){
        lf.innerHTML = '';
        for(let i = 0; i < lives; i++){
            const heart = document.createElement('div');
            heart.className = 'heart';
            lf.appendChild(heart);
        }
    }
}

function newTask(){
    let eq = document.getElementById('equation');
    if(eq){
        eq.textContent = f.f_multGeneration();
    }

    taskTimer = 0;        // СТАРТ НОВОГО РАУНДА
    clearAllAnswers();  // подчистка на всякий случай
}

function dropAnswers(x, y){
    let variants = 3; // количество вариантов
    let rightIndex = Math.floor(Math.random() * variants);

    // расстояние между вариантами (процент от ширины экрана)
    let spacing = window.innerWidth * 0.04;

    // ширина всей группы ответов
    let groupWidth = (variants - 1) * spacing;

    // корректируем ЦЕНТР группы, а не отдельные ответы
    let minX = groupWidth / 2 + 40;
    let maxX = window.innerWidth - groupWidth / 2 - 40;

    let centerX = Math.max(minX, Math.min(x, maxX));

    for(let i = 0; i < variants; i++){
        let value;
        let isRight = false;

        if(i === rightIndex){
            value = f.answer;
            isRight = true;
        }else{
            do{
                value = f.answer + Math.floor(Math.random() * 10 - 5);
            }while(value <= 0 || value === f.answer);
        }

        // центрируем группу ответов
        let posX = centerX + (i - (variants - 1) / 2) * spacing;

        f_creat_obj(
            'c_answer',
            8000,
            ['answer'],
            posX,
            y,
            { txt: value }
        );

        let a = obj['id' + (count - 1)];
        a.value = value;
        a.isRight = isRight;
    }
}

function interface(){
    // Примеры
    const eqt = document.createElement('div');
    eqt.id = 'equation';
    eqt.textContent = f.f_multGeneration();
    scene1.appendChild(eqt);
        
    if (gameMode === 'time'){                             // окно для режима time    
        const timeDiv = document.createElement('div');
        timeDiv.id = 'time';
        timeDiv.className = 'gameMode';
        timeDiv.textContent = 120;
        scene1.appendChild(timeDiv);
    }else if (gameMode === 'lives'){                      // окно для режима lives
        const livesDiv = document.createElement('div');
        livesDiv.id = 'lives';

        for(let i = 0; i < lives; i++){
            const heart = document.createElement('div');
            heart.className = 'heart';
            livesDiv.appendChild(heart);
        }

        scene1.appendChild(livesDiv);
    }

    // Контейнер для очков и стрика
    const container = document.createElement('div')
    container.className = 'container';
    scene1.appendChild(container);

    // Кол-во очков
    const score = document.createElement('div');
    score.id = 'schet';
    score.textContent = 0;
    container.appendChild(score);

    // Стрик
    const combo = document.createElement('div');
    combo.id = 'combo';
    combo.textContent = 0;
    container.appendChild(combo);
}

function addScore(){
    streak++; // увеличиваем серию
    
    // нахождение максимальной серии
    if (streak > maxStreak){
        maxStreak = streak;
    }
    
    // смена скорости спавна астероидов
    if(streak === 5){
        ASTEROID_SPAWN = ASTEROID_SPAWN_MEDIUM; // средняя скорость
    }
    if(streak === 20){
        ASTEROID_SPAWN = ASTEROID_SPAWN_FAST;   // высокая скорость
    }
    
    // Режим lives
    if(streak % 15 === 0 && lives < MAX_LIVES){
        lives++;
    }
    
    // Режим time
    if(gameMode === 'time'){
        let currentSeconds = Math.ceil((gameDuration + bonusTime - (Date.now() - gameStartTime)) / 1000); // сколько сек на таймера
        
        let bonusAdd = 0;     // переменная для добавлении бонусной времени
        
        let bonusTime1 = 5;   // малый бонус
        let bonusTime2 = 25;  // большой бонус
        
        // время <= 150 сек
        if(currentSeconds < MAX_TIME){
            if(streak % 5 === 0){
                bonusAdd = Math.min(bonusTime1, MAX_TIME - currentSeconds);
                bonusTime += bonusAdd * 1000;   // +5 сек
            }
            if (streak % 10 === 0){
                bonusAdd = Math.min(bonusTime2, MAX_TIME - currentSeconds);
                bonusTime += bonusAdd * 1000;   // +25 сек и +5 за streak % 5 == +30 сек
            }
        }
    }
        
    // каждый 10-й подряд
    if(streak % 10 === 0){
        ball += 7; // + 7 очков
        return;
    }

    // после 5 подряд
    if(streak >= 5 && streak < 20){
        ball += 2;
        return;
    }
    // после 20 подряд
    else if(streak >= 20) {
        ball += 3;
        return;
    }

    // обычный правильный ответ
    ball += 1;
    // console.log(ball);
}


function clearAllAnswers(){
    for(let key in obj){
        if(obj[key].picture.classList.contains('answer')){
            obj[key].удалить_объект();
        }
    }
}

function drow(now){
    let delta = now - lastTime;
    lastTime = now;

    // защита от лагов (если вкладка была свернута)
    if(delta > 250) delta = 250;

    accumulator += delta;

    // === ЖЁСТКАЯ ЛОГИКА 60 FPS ===
    while(accumulator >= FIXED_STEP){
        update();                // логика игры
        accumulator -= FIXED_STEP;
    }

    render();                    // отрисовка

    if(!pause) requestAnimationFrame(drow);
}


function update(){
    // ===== ФОН (двигается логически) =====
    bgFarY  += speedFar;
    bgMidY  += speedMid;
    bgNearY += speedNear;

    // ===== СТОЛКНОВЕНИЯ: ПУЛИ – АСТЕРОИДЫ =====
    let opponent = document.getElementsByClassName('opponent');
    let ally = document.getElementsByClassName('ally');

    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2 + (o.y-a.y)**2) ** 0.5 <= (o.w/2 + a.w/2)){
                a.повернуться_к(o);
                a.вперед(a.w * 3 / 4 * 2.4);
                f_creat_obj(
                    'c0',
                    970,
                    ['bang'],
                    a.x,
                    a.y,
                    {dw:5, dh:5, музыка:'audio/boom.mp3', gif:'image/boom.gif'}
                );
                dropAnswers(o.x, o.y);
                a.удалить_объект();
                o.удалить_объект();
            }
        }
    }

    // ===== СТОЛКНОВЕНИЯ: ПУЛИ – ОТВЕТЫ =====
    let answers = document.getElementsByClassName('answer');
    for(let ans of answers){
        let aObj = obj[ans.getAttribute('id')];
        for(let al of ally){
            let bObj = obj[al.getAttribute('id')];
            if(((aObj.x-bObj.x)**2 + (aObj.y-bObj.y)**2) ** 0.5 <= (aObj.w/2 + bObj.w/2)){
                if(aObj.isRight){
                    playsound('audio/right.mp3');
                    addScore();
                    clearAllAnswers();
                    newTask();
                }else{
                    playsound('audio/wrong.mp3');
                    streak = 0;                              // сброс серии
                    ASTEROID_SPAWN = ASTEROID_SPAWN_BASE;    // сброс скорости спавна
                    ball = Math.max(0, ball - 1);            // штраф очков -1
                    if(gameMode === 'time'){
                        bonusTime -= 5000;                   // штраф времени -5 сек
                    }else if(gameMode === 'lives'){
                        lives -= 1;
                    }
                }
                bObj.удалить_объект();
                aObj.удалить_объект();
            }
        }
    }

    // ===== ДВИЖЕНИЕ ВСЕХ ОБЪЕКТОВ =====
    for(let key in obj){
        obj[key].f1();  
    }

    // ===== ВРЕМЯ ДЛЯ СМЕНЫ ПРИМЕРОВ =====
    taskTimer++;

    if(taskTimer >= TASK_DURATION_FRAMES){
        streak = 0;                                  // сброс серии
        ASTEROID_SPAWN = ASTEROID_SPAWN_BASE;        // сброс скорости спавна
        ball = Math.max(0, ball - 1);                // штраф очков
        
        // проверка режима
        if(gameMode === 'time'){
            bonusTime -= 7 * 1000;                // штраф -7 сек
        }else if(gameMode === 'lives'){
            lives -= 1;                           // штраф -1 жизнь
        }                      
        newTask();                                   // новое задание
    }

    // ===== ВРЕМЯ ДЛЯ СПАВНА АСТЕРОИДОВ =====
    time++;

    // ===== СПАВН АСТЕРОИДОВ =====
    if(time % ASTEROID_SPAWN === 0){
        let size = f.getRandom(1.4, 2.8);
        f_creat_obj(
            'c_opponent',
            15000,
            ['opponent'],
            Math.random() * window.innerWidth,
            -100,
            {dw:size, dh:size}
        );
    }

    // ===== КОНЕЦ ИГРЫ =====
    if (gameMode === 'time'){
        let now = Date.now();
        if(now - gameStartTime >= gameDuration + bonusTime){
            endGame();
        }
    }else if (gameMode === 'lives' && lives === 0){
        endGame()
    }
}

function render(){
    // фон
    bgFar.style.backgroundPosition  = `center ${bgFarY}px`;
    bgMid.style.backgroundPosition  = `center ${bgMidY}px`;
    bgNear.style.backgroundPosition = `center ${bgNearY}px`;

    // все объекты
    for(let key in obj){
        obj[key].f0();
    }

    // интерфейс
    updateData();
}

function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
}

document.onmousemove = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')){
        obj_move.x = event.clientX;
    }
}

document.onmousedown = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')){        
        f_creat_obj('c_ally',1500,['ally'],obj_move.x,obj_move.y,{музыка:'audio/shot.mp3',alpha:obj_move.alpha,сместить:obj_move.h/2,dw:1/2,dh:1/2});
    }     
}