let obj = []; // Массив объектов
let count = 0; // Счетчик объектов
let time = 0; // Время игры
let ball = 0; // Счет попаданий
let successfulHits = 0; // Счетчик успешных попаданий
let pause = true; // Флаг паузы игры
let date1 = Date.now(); // Текущая дата и время
let obj_move = {}; // Объект для перемещения
let level = 0;

let audio_fon = new Audio('audio/fon.mp3'); // Фоновая музыка
audio_fon.loop = true; // Зациклить музыку
audio_fon.volume = 0.7; // Установить уровень громкости

let countdownTime = 30; // Время обратного отсчета
let countdownInterval; // Интервал для обратного отсчета

function f_preloader(){ // Функция предзагрузки
    scene1.innerHTML = "";
    preloader.className = ''; // Сброс класса предзагрузчика
    preloader.hidden = true; // Скрыть предзагрузчик
    time = 0; // Обнуление времени
    ball = 0; // Обнуление счета попаданий
    count = 0; // Обнуление счетчика объектов
    countdownTime = 30;
    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:180}); // Создание объекта 'weapon'
    obj_move = obj['id'+(count-1)]; // Получение последнего созданного объекта
    f_creat_obj('c0',0,['nay'],window.innerWidth*0.05,window.innerHeight*0.9,{dw:3,dh:3,alpha:0}); // Создание объекта 'nay'
    audio_fon.play(); // Запуск фоновой музыки
    pause = false; // Установка флага паузы
    startCountdown(); // Запуск обратного отсчета
    drow(); // Запуск основного цикла
}

function startCountdown() { // Устанавливаем начальное время на экран
    document.getElementById('schet1').innerText = countdownTime; // Начинаем таймер, который выполняется каждую секунду
    countdownInterval = setInterval(() => {
        countdownTime--; // Уменьшаем время на 1
        document.getElementById('schet1').innerText = countdownTime; // Обновляем время на экране
        if (countdownTime <= 0) { // Если время вышло
            clearInterval(countdownInterval); // Останавливаем таймер
            // Полное отключение фоновой музыки
            audio_fon.pause(); // Остановить фоновую музыку
            // audio_fon.src = ''; // Очистить источник аудио
            //audio_fon = null; // Удалить ссылку на аудио
            
            // Воспроизведение звука окончания игры
            let endGameSound = new Audio('audio/bang2.mp3'); // Звук окончания игры
            endGameSound.play(); // Воспроизводим звук
            
            // Оповещение об окончании игры с задержкой
            setTimeout(() => {
                pause = true; // Останавливаем игру
                if(level<1){
                    if(level==0) preloader.innerHTML = "Вас остановила Эрза! Если вы готовы продолжить спасать мир и его Новый Год - нажмите на любое место и сразитесь с Зерефом! Но будьте аккуратным, ведь огненные шары летят не совсем прямо, т.к. вид сверху! ";
                    //if(level==1) preloader.innerHTML = "Время вышло! Ваш результат: " + ball + " попаданий! Вы спасли Грея! Если готовы продолжить спасать мир - нажмите на 'Продолжить' ";                    
                    preloader.className = "personaj";
                    preloader.hidden = false;
                    level++;
                 } else {
                    alert ("Вы победили, спасли мир и его Новый Год! Снегурочка и Дед мороз могут быть спокойными, ведь Новый Год состоится!");
                }
            }, 500);
        }
    }, 1000); // Интервал выполнения 1 секунда
}
// Функция рисования объектов на экране
function drow(){
    let opponent = document.getElementsByClassName('opponent'); // Получаем противников
    let ally = document.getElementsByClassName('ally'); // Получаем союзников
    // Логика взаимодействия между противниками и союзниками
    for(let op of opponent){
        let o = obj[op.getAttribute('id')]; // Получаем объект противника по ID
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                // Логика действий при столкновении
                a.повернуться_к(o);
                a.вперед(a.w*3/4); // Движение союзника
                f_creat_obj('c0',500,['bang'],a.x,a.y,{dw:3,dh:3,музыка:'audio/bang1.wav'});
                a.удалить_объект(); // Удаляем союзника
                o.удалить_объект(); // Удаляем противника
                // Обновляем счетчик попаданий
                if (o.picture.className.indexOf('true_obj')>=0){
                    ball++;
                    successfulHits++; // Успешные попадания
                }else{
                    ball--; // Уменьшаем счет за промахи
                }
                schet.innerHTML = ball; // Обновляем счет на экране
                // Тройной выстрел после 3 попаданий
                if (successfulHits === 3) {
                    fireTripleShot(obj_move.x, obj_move.y); 
                    // Отслеживание успешного попадания, чтобы произвести тройной выстрел
                    successfulHits = 0; // Сброс счетчика успешных попаданий
                }
            } 
        } 
    }   
    // Обновление всех объектов
    for(let value in obj){      
        obj[value].f0(); // Вызов метода f0 для объекта
        obj[value].f1(); // Вызов метода f1 для объекта
    }
    // Создание новых противников в зависимости от времени        
    if(time%150==0){
        f_creat_obj('c_opponent',15000,['opponent','false_obj','op' + level],0,100,{dw:2,dh:2,txt:'- 1'});
    }
    if(time%50==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj', 'op' + level],0,100,{dw:2,dh:2,txt:'+ 1'});
    }
    if(time%100==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj', 'op' + level],0,100,{dw:2,dh:2,txt:'+ 1'});
    }
    time++; // Увеличиваем общее время
    // Запрашиваем следующую анимацию, если игра не приостановлена
    if(!pause) requestAnimationFrame(drow);
}
function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
}
// Обработчик движения мыши
document.onmousemove = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')){
        obj_move.x = event.clientX; // Обновляем положение объекта
    }
}
// Обработчик нажатия мыши
document.onmousedown = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')){        
        f_creat_obj('c_ally',1500,['ally'],obj_move.x,obj_move.y,{музыка:'audio/bang1.wav',alpha:obj_move.alpha,сместить:obj_move.h/2,dw:1/3,dh:1/3});
    }     
}
// Функция воспроизведения звука
function playsound(src) {
    var audio = new Audio(src); // Создаем новый объект Audio
    audio.play(); // Воспроизводим звук
    audio.onended = function() { this.remove(); } // Удаляем объект по окончании
}
// Функция тройного выстрела
function fireTripleShot(x, y) {
    // Выпущение 3 снарядов одновременно
    for (let i = -1; i <= 1; i++) {
        f_creat_obj('c_ally', 1500, ['ally'], x, y, {
            музыка: 'audio/bang1.wav', // Звук для каждого выстрела
            alpha: obj_move.alpha + (i * 15), // Изменение угла
            // Небольшое изменение угола наклона для каждого снимка
            сместить: obj_move.h / 2, // Смещение по вертикали
            dw: 1 / 3, // Ширина
            dh: 1 / 3 // Высота
        }); 
    }
}