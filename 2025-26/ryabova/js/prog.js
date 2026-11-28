let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let obj_move = {};
let bubleHits = 0; // Счетчик попаданий в истину
let bubHits = 0; // Счетчик попаданий в ложь

let consecutiveFalseHits = 0;//переменная для бонусной системы

let audio_fon = new Audio('audio/fon1.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;

// Новые переменные для экранов
let startScreen = document.getElementById('startScreen');
let endScreen = document.getElementById('endScreen');
let resultText = document.getElementById('resultText');

// Новая функция начала игры
function startGame() {
    startScreen.classList.add('hidden');
    time = 0;
    ball = 0;
    count = 0;
    bubleHits = 0;
    bubHits = 0;
    consecutiveFalseHits = 0; // Сбрасываем счетчик бонуса

    // Очищаем сцену от старых объектов
    let scene = document.getElementById('scene1');
    while (scene.firstChild) {
        scene.removeChild(scene.firstChild);
    }
    obj = [];
    
    // Создаем краба
    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:2,dh:2,alpha:180});
    obj_move = obj['id'+(count-1)];
    
    // Сбрасываем счет
    schet.innerHTML = ball;
    
    audio_fon.play();
    pause = false;
    drow();
}

// Новая функция конца игры
function endGame(isWin) {
    pause = true;
    audio_fon.pause();
    
    if (isWin) {
        resultText.innerHTML = `
            Вы спасли краба!<br>
            Попадания в ложь: ${bubHits}<br>
            Попадания в истину: ${bubleHits}<br>
            Итоговый счет: ${ball}
        `;
    } else {
        resultText.innerHTML = `
            Вы проиграли!<br>
            Попадания в ложь: ${bubHits}<br>
            Попадания в истину: ${bubleHits}<br>
            Итоговый счет: ${ball}
        `;
    }
    
    endScreen.classList.remove('hidden');
}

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
                f_creat_obj('c0',500,['bang'],a.x,a.y,{dw:2,dh:2,музыка:'audio/bang.mp3'});
                a.удалить_объект();
                o.удалить_объект();
                if(o.picture.className.indexOf('false_obj')>=0){
                // Попадание в ложные
                    consecutiveFalseHits++;
                    
                    // Проверяем бонус
                    let points = 1;
                    if (consecutiveFalseHits >= 2) {
                        points = 2; // x2 бонус
                    }
                    
                    ball += points;
                    bubHits++;
                    
                } else if (o.picture.className.indexOf('true_obj')>=0) {
                    // Попадание в истинные - сбрасываем счетчик бонуса
                    consecutiveFalseHits = 0;
                    ball--;
                    bubleHits++;
                }
                
                schet.innerHTML = ball;
                
                // Проверка условий победы/поражения
                if (bubHits >= 10) {
                    endGame(true);
                    return;
                }
                if (bubleHits >= 2) {
                    endGame(false);
                    return;
                }
            }
        }
    }    
    
    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }        
    
     if(time%300==0){
        const falseExpr = getRandomLogicExpression(false);
        f_creat_obj('c_opponent_speed',15000,['opponent', 'false_obj'],0,100,{dw:1.5,dh:1.5,txt: falseExpr});
    }
    
    if (time % 400 == 0) { 
        const trueExpr = getRandomLogicExpression(true);
        f_creat_obj('c_opponent_speed', 15000, ['opponent', 'true_obj'], 0, 100, { dw: 1.5, dh: 1.5, txt: trueExpr});
    }

    time++;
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
        f_creat_obj('c_ally',1500,['ally'],obj_move.x,obj_move.y,{музыка:'audio/bang.mp3',alpha:obj_move.alpha,сместить:obj_move.h/1,dw:1,dр:1});
    }     
}

// Назначаем кнопкам действия
document.getElementById('startButton').onclick = startGame;
document.getElementById('restartButton').onclick = function() {
    location.reload();
};

// Убираем старый прелоадер (на всякий случай)
let oldPreloader = document.getElementById('preloader');
if (oldPreloader) {
    oldPreloader.remove();
}