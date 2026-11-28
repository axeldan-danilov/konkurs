let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let data = Date.now();
let obj_move = {};

let scores = {
    triangle: 0,
    square: 0,
    circle: 0,
    total: 0
};

let currentShape = '';
let currentShapeName = '';
let audio_fon = new Audio('audio/fon.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;

function startGame(shape) {
    currentShape = shape;
    
    if (shape === 'triangle') currentShapeName = 'Треугольник';
    else if (shape === 'square') currentShapeName = 'Квадрат';
    else currentShapeName = 'Окружность';
    
    document.getElementById('start_screen').style.display = 'none';
    
    document.getElementById('zadanie').style.display = 'block';
    document.getElementById('scene1').style.display = 'block';
    document.getElementById('back_button').style.display = 'block';
    
    document.getElementById('zadanie').innerHTML = 
        '<strong>Фигура: ' + currentShapeName + '</strong> | Счет: <span id="current_score">0</span>';
    
    f_preloader();
}
function backToMenu() {
    pause = true;
    audio_fon.pause();
    
    document.getElementById('start_screen').style.display = 'block';
    
    document.getElementById('zadanie').style.display = 'none';
    document.getElementById('scene1').style.display = 'none';
    document.getElementById('back_button').style.display = 'none';
    
    updateTotalScore();
}

function updateTotalScore() {
    let total = scores.triangle + scores.square + scores.circle;
    scores.total = total;
    
    document.getElementById('total_score').innerHTML = 
        '<h3>Общий счет:</h3>' +
        'Треугольник: ' + scores.triangle + '<br>' +
        'Квадрат: ' + scores.square + '<br>' +
        'Окружность: ' + scores.circle + '<br>' +
        '<strong>Всего: ' + total + '</strong>';
}

function f_preloader() {
    preloader.className = '';
    preloader.hidden = true;
    
    time = 0;
    ball = 0;
    count = 0;
    obj = [];
    
    f_create_obj('c0', 0, ['weapon'], 
        window.innerWidth / 2, 
        window.innerHeight * 0.9, 
        {dw: 3, dh: 3, alpha: 180}
    );
    
    obj_move = obj['id' + (count - 1)];
    audio_fon.play();
    pause = false;
    
    draw();
}

function draw() {
    let opponent = document.getElementsByClassName('opponent');
    let ally = document.getElementsByClassName('ally');
    
    for (let op of opponent) {
        let o = obj[op.getAttribute('id')];
        for (let al of ally) {
            let a = obj[al.getAttribute('id')];
            let distance = Math.sqrt((o.x - a.x) ** 2 + (o.y - a.y) ** 2);
            if (distance <= (o.w/2 + a.w/2)) {
                checkFormula(o);
                a.удалить_объект();
                o.удалить_объект();
                break;
            }
        }
    }
    
    for (let value in obj) {
        obj[value].f0();
        obj[value].f1();
    }
    
    if (time % 75 == 0) { 
        f_create_obj('c_opponent', 10000, ['opponent'], 
            Math.random() * window.innerWidth * 0.9, 
            100, {dw: 2, dh: 2});
    }
    
    time++;
    if (!pause) requestAnimationFrame(draw);
}

function checkFormula(target) {
    const correctFormulas = {
        triangle: ['S = ½·a·h', 'P = a+b+c', 'S = √(p·(p-a)·(p-b)·(p-c))', 'a² = b² + c² - 2bc·cosα'],
        square: ['S = a²', 'P = 4a', 'd = a√2', 'S = ½·d²'],
        circle: ['C = 2πr', 'S = πr²', 'L = α·r', 'S = πd²/4']
    };
    
    let formula = target.formula;
    let correct = correctFormulas[currentShape];
    
    if (correct && correct.includes(formula)) {
        ball += 10;
        scores[currentShape] += 10;
        playsound('audio/bang1.wav');
        
        f_create_obj('c0', 800, ['bang'], target.x, target.y, {
            dw: 3, dh: 3, 
            txt: '<div style="color:green; font-weight:bold;">✓ +10</div>',
            color: 'green'
        });
        
        setTimeout(function() {
            if (obj['id' + (count-1)]) {
                obj['id' + (count-1)].picture.style.background = 'url(image/correct.gif) no-repeat center/cover';
            }
        }, 10);
    } else {
        ball -= 5;
        if (ball < 0) ball = 0;
        scores[currentShape] -= 5;
        if (scores[currentShape] < 0) scores[currentShape] = 0;
        
        f_create_obj('c0', 800, ['bang'], target.x, target.y, {
            dw: 3, dh: 3, 
            txt: '<div style="color:red; font-weight:bold;">✗ -5</div>',
            color: 'red'
        });
    }
    
    document.getElementById('current_score').innerHTML = scores[currentShape];
    document.getElementById('zadanie').innerHTML = 
        '<strong>Фигура: ' + currentShapeName + '</strong> | Счет: <span id="current_score">' + scores[currentShape] + '</span>';
}

function f_Click(event) {
    let id = event.currentTarget.getAttribute('id');
    
    document.onmousemove = function(event) {
        if ((!pause) && (obj_move.picture)) {
            obj_move.x = event.clientX;
        }
    };
    
    document.onmousedown = function(event) {
        if ((!pause) && (obj_move.picture)) {
            f_create_obj('c_ally', 1200, ['ally'],
                obj_move.x, obj_move.y, {
                    музыка: 'audio/bang1.wav',
                    alpha: obj_move.alpha,
                    сместить: obj_move.h/2,
                    dw: 1/2, dh: 1/2 // 
                });
        }
    };
}

window.onload = function() {
    updateTotalScore();
};