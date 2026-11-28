let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let life = 3;
let gameTime = 120;      // длительность игры в секундах
let timeLeft = gameTime;
let gameZone = 0; // текущая зона сложности
let pause = true;
let date1 = Date.now();
let obj_move = {};

let audio_fon = new Audio('audio/fon.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;
function f_preloader(){
    preloader.className = '';
    preloader.hidden = true;   
    time = 0;
    ball = 0;
    count = 0;
    // сброс таймера
    timeLeft = gameTime;
    document.getElementById('timer').innerHTML = '⏱ ' + timeLeft;
    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:180});
    obj_move = obj['id'+(count-1)];
    audio_fon.play();
    pause = false;
    drow();  
    gameZone = 0;
    document.getElementById('zone-info').innerHTML = zoneText[0];
}
let zoneText = [
    'Этап: Сложение до 20',
    'Этап: Сложение и вычитание',
    'Этап: Умножение',
    'Этап: Выражения',
    'Этап: Смешанные примеры'
];
function drow(){
    let opponent = document.getElementsByClassName('opponent');
    let ally = document.getElementsByClassName('ally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                f_creat_obj('c0',500,['bang'],a.x,a.y,{dw:3,dh:3,музыка:'audio/bang.mp3'});
                a.удалить_объект();
                o.удалить_объект();
                if(o.picture.className.indexOf('true_obj')>=0){
                    ball++;
                }else{
                    life--;
                   document.getElementById('life').innerHTML = '❤ '.repeat(life); 
                }
                schet.innerHTML = ball;
            }
        }
    }    
    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }  
    for(let value in obj){
    let o = obj[value];

    // если объект ушёл за нижнюю границу экрана
    if(o.y > window.innerHeight + o.h){

        // если это верный пример — отнимаем жизнь
        if(o.picture.className.indexOf('true_obj') >= 0){
            life--;
            document.getElementById('life').innerHTML = '❤ '.repeat(life);
        }

        o.удалить_объект();
    }
}      
    if(time % 550 == 0){
    let ex = generateExample();

    f_creat_obj(
        'c_opponent',
        20000,
        ['opponent', ex.isTrue ? 'true_obj' : 'false_obj'],
        0,
        100,
        {
            dw: 2,
            dh: 2,
            txt: `
                <div class="math-box">
                    <div class="math-example">${ex.text}</div>
                </div>
            `
        }
    );
}
time++;

// обновление таймера раз в секунду
if(time % 120 == 0){
    timeLeft--;
    document.getElementById('timer').innerHTML = '⏱ ' + timeLeft;

    let prevZone = gameZone;

    if(timeLeft > 96) gameZone = 0;
    else if(timeLeft > 72) gameZone = 1;
    else if(timeLeft > 48) gameZone = 2;
    else if(timeLeft > 24) gameZone = 3;
    else gameZone = 4;

    // если зона сменилась — обновляем подпись
    if(prevZone !== gameZone){
        document.getElementById('zone-info').innerHTML = zoneText[gameZone];
    }
}
// конец игры по жизням
if(life <= 0){
    pause = true;
    document.getElementById('final-score').innerHTML = ball;
    document.getElementById('gameover-screen').style.display = 'block';
    return;
}

// конец игры по времени
if(timeLeft <= 0){
    pause = true;

    // победа — если остались жизни
    if(life > 0){
        document.getElementById('final-score-win').innerHTML = ball;
        document.getElementById('final-life-win').innerHTML = life;
        document.getElementById('win-screen').style.display = 'block';
    }else{
        document.getElementById('final-score-time').innerHTML = ball;
        document.getElementById('timeout-screen').style.display = 'block';
    }

    return;
}

if(!pause) requestAnimationFrame(drow);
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
        f_creat_obj('c_ally',1500,['ally'],obj_move.x,obj_move.y,{музыка:'audio/bang1.wav',alpha:obj_move.alpha,сместить:obj_move.h/2,dw:1/3,dh:1/3});
    }     
}
function generateExample(){
    let a, b, c;
    let isTrue = Math.random() < 0.5;
    let text, correct;

    switch(gameZone){

        // 0 зона — сложение до 20
        case 0:
            a = rand(1, 10);
            b = rand(1, 10);
            correct = a + b;
            break;

        // 1 зона — сложение / вычитание
        case 1:
            a = rand(5, 20);
            b = rand(1, 10);
            if(Math.random() < 0.5){
                correct = a + b;
                text = `${a} + ${b}`;
            }else{
                correct = a - b;
                text = `${a} - ${b}`;
            }
            break;

        // 2 зона — умножение
        case 2:
            a = rand(1, 9);
            b = rand(1, 9);
            correct = a * b;
            break;

        // 3 зона — выражения
        case 3:
            a = rand(1, 10);
            b = rand(1, 10);
            c = rand(1, 5);
            correct = a + b * c;
            break;

        // 4 зона — смешанные
        case 4:
            a = rand(5, 20);
            b = rand(1, 10);
            c = rand(1, 10);
            correct = a + b * c - b;
            break;
    }

    // если текст не задан (для +, × и т.п.)
    if(!text){
        if(gameZone === 2) text = `${a} × ${b}`;
        else if(gameZone === 3) text = `${a} + ${b} × ${c}`;
        else if(gameZone === 4) text = `${a} + ${b} × ${c} - ${b}`;
        else text = `${a} + ${b}`;
    }

    let shownResult = isTrue
        ? correct
        : correct + (Math.random() < 0.5 ? -1 : 1);

    return {
        text: `${text} = ${shownResult}`,
        isTrue: isTrue
    };
}

// вспомогательная функция
function rand(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function openLore(){
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('lore-screen').style.display = 'block';
}

function closeLore(){
    document.getElementById('lore-screen').style.display = 'none';
    document.getElementById('welcome-screen').style.display = 'block';
}

