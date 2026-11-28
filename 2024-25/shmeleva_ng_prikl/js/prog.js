// Глобальные переменные
let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let obj_move = {};
let bonus = 0;

function f_preloader(){
    preloader.className = '';
    preloader.hidden = true;   
    time = 0;
    ball = 0;
    count = 0;
    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:180});
    obj_move = obj['id'+(count-1)];
    
    pause = false;
    drow();  
}
// Координаты саней
const sleighX = 100; // Горизонтальная позиция
const sleighY = window.innerHeight - 100; // Вертикальная позиция

// Находим элемент счета на санях
const saniScoreElement = document.getElementById('sani-score');

// Обновляем счет на санях
function updateScore() {
    saniScoreElement.textContent = ball;
}
// Функция для перемещения подарка в сани
function moveToSleigh(gift) {
    console.log('Начало анимации для подарка:', gift); // Логируем начало анимации
    const duration = 1000; // Длительность анимации (1 секунда)
    const startX = gift.x;
    const startY = gift.y;
    const deltaX = sleighX - startX;
    const deltaY = sleighY - startY;
    const startTime = Date.now();

    function animate() {
        const currentTime = Date.now();
        const progress = (currentTime - startTime) / duration;

        if (progress < 1) {
            gift.x = startX + deltaX * progress;
            gift.y = startY + deltaY * progress;
            gift.f0(); // Обновляем позицию на экране
            requestAnimationFrame(animate);
        } else {
            console.log('Анимация завершена'); // Логируем завершение анимации
            gift.x = sleighX;
            gift.y = sleighY;
            gift.f0(); // Обновляем позицию на экране
            gift.удалить_объект(); // Удаляем подарок
        }
    }

    animate();
}

// Основной игровой цикл
function drow() {
    let opponent = document.getElementsByClassName('opponent');
    let ally = document.getElementsByClassName('ally');
    let bonus = document.getElementsByClassName('bonus');

    for (let op of opponent) {
        let o = obj[op.getAttribute('id')];
        for (let al of ally) {
            let a = obj[al.getAttribute('id')];
            if (((o.x - a.x) ** 2 + (o.y - a.y) ** 2) ** 0.5 <= (o.w / 2 + a.w / 2)) {
                a.повернуться_к(o);
                a.вперед(a.w * 3 / 4);
                f_creat_obj('c0', 500, ['bang'], a.x, a.y, { dw: 3, dh: 3 });
                a.удалить_объект();

                if (o.picture.className.indexOf('true_obj') >= 0) {
                    ball++;
                    moveToSleigh(o); // Перемещаем подарок в сани
                    f_bonus();
                } else {
                    ball--;
                }
                updateScore(); // Обновляем счет на санях
            }
        }
    }
    // Проверка столкновения снежков с бонусами
    for (let al of ally) {
        let a = obj[al.getAttribute('id')];
        for (let bn of bonus) {
            let b = obj[bn.getAttribute('id')];
            if (((a.x - b.x) ** 2 + (a.y - b.y) ** 2) ** 0.5 <= (a.w / 2 + b.w / 2)) {
                a.удалить_объект();
                b.удалить_объект();
                ball += 5; // Добавляем бонусные очки
                saniScoreElement.textContent = ball;
                f_creat_obj('c0', 500, ['bang'], b.x, b.y, { dw: 3, dh: 3 });
            }
        }
    }

    for (let value in obj) {
        obj[value].f0();
        obj[value].f1();
    }

    if (time % 100 == 0) {
        f_creat_obj('c_opponent', 0, ['opponent', 'false_obj'], 0, 100, { dw: 2, dh: 2, txt: nsumma() });
    }
    if (time % 200 == 0) {
        f_creat_obj('c_opponent', 0, ['opponent', 'true_obj'], 0, 100, { dw: 2, dh: 2, txt: summa() });
    }

    // Бонусы появляются только после 5 очков
    if (ball >= 5 && time % 500 == 0) {
        f_creat_obj('c_bonus', 0, ['bonus'], Math.random() * window.innerWidth, 0, { txt: '+5' });
    }

    time++;
    if (!pause) requestAnimationFrame(drow);
}

function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
saniScoreElement.textContent = Math.ceil(ball);
if (ball >= 20) {
    pause = true;
    date1 = Date.now() - date1;
    alert('Отлично!!! Ваше время: ' + Math.round(date1 / 1000) + ' сек.; Баллы: ' + ball);
}
if (ball <= -2) {
    pause = true;
    alert('Вам нужно еще потренироваться');
}
}


document.onmousemove = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')){
        obj_move.x = event.clientX;
    }
}

document.onmousedown = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')){        
        f_creat_obj('c_ally',0,['ally'],obj_move.x,obj_move.y,{alpha:obj_move.alpha,сместить:obj_move.h/2,dw:1/3,dh:1/3});
    }     
}
function summa() {
    let n = Math.floor(Math.random() * 10) + 1; // Генерируем число от 1 до 10
    let answer = n * 8; // Переводим байты в биты
    return `${n} байт = ${answer} бит`;
}

function nsumma() {
    let n = Math.floor(Math.random() * 10) + 1; // Генерируем число от 1 до 10
    let wrongAnswer = n * 8 + Math.floor(Math.random() * 5) + 1; // Неправильный ответ (добавляем случайное число от 1 до 5)
    return `${n} байт = ${wrongAnswer} бит`;
}
function f_bonus() {
    if (ball % 5 == 0 && ball > 0) { // Бонус выпадает каждые 5 очков
        f_creat_obj('c_bonus', 0, ['bonus'], Math.random() * window.innerWidth, 0, { txt: '+5' });
    }
}
