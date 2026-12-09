let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let obj_move = {};
let correctAnswers = 0; // Счетчик правильных ответов
let wrongAnswers = 0;   // Счетчик неправильных ответов
let lives = 3;          // Количество жизней
let currentExample = ''; // Текущий пример
let correctAnswer = 0;  // Правильный ответ на текущий пример

// Математические примеры: 2 в степени от 1 до 10
const examples = [
    { question: "2¹ = ?", answer: 2 },
    { question: "2² = ?", answer: 4 },
    { question: "2³ = ?", answer: 8 },
    { question: "2⁴ = ?", answer: 16 },
    { question: "2⁵ = ?", answer: 32 },
    { question: "2⁶ = ?", answer: 64 },
    { question: "2⁷ = ?", answer: 128 },
    { question: "2⁸ = ?", answer: 256 },
    { question: "2⁹ = ?", answer: 512 },
    { question: "2¹⁰ = ?", answer: 1024 }
];

// Создание нового примера
function createNewExample() {
    const example = examples[Math.floor(Math.random() * examples.length)];
    currentExample = example.question;
    correctAnswer = example.answer;
    document.getElementById('math_example').textContent = currentExample;
    
    // Обновляем жизни
    document.getElementById('lives').innerHTML = '❤️'.repeat(lives);
}

// Генерация вариантов ответа
function generateAnswers() {
    let answers = [correctAnswer];
    
    // Добавляем 2 неправильных ответа
    while(answers.length < 3) {
        let wrongAnswer;
        do {
            // Близкие неправильные ответы
            let variation = Math.floor(Math.random() * 5) - 2; 
            wrongAnswer = correctAnswer + variation * 2;
            if(wrongAnswer <= 0) wrongAnswer = 2;
        } while(answers.includes(wrongAnswer) || wrongAnswer === correctAnswer);
        answers.push(wrongAnswer);
    }
    
    // Перемешиваем ответы
    return answers.sort(() => Math.random() - 0.5);
}

let audio_fon = new Audio('audio/fon.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;

function playQuickSound(src) {
    try {
        var audio = new Audio(src);
        audio.volume = 0.3; 
        audio.play().catch(e => console.log("Audio error:", e));
        setTimeout(() => {
            try { audio.remove(); } catch(e) {}
        }, 1000);
    } catch(e) {}
}

function f_preloader(){
    preloader.className = '';
    preloader.hidden = true;   
    time = 0;
    ball = 0;
    count = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    lives = 3;
    
    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:180});
    obj_move = obj['id'+(count-1)];
    
    createNewExample(); // Создаем первый пример
    document.getElementById('lives').innerHTML = '❤️'.repeat(lives);
    
    audio_fon.play();
    pause = false;
    drow();  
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
                
                playQuickSound('audio/bang1.wav');
                
                f_creat_obj('c0',300,['bang'],a.x,a.y,{dw:1,dh:1});
                a.удалить_объект();
                
                // Проверяем, правильный ли ответ
                if(o.text == correctAnswer.toString()) {
                    // Правильный ответ
                    correctAnswers++;
                    ball++;
                    
                    // Бонусная система
                    if(correctAnswers % 4 == 0) {
                        ball += 4; // +4 дополнительно к уже добавленному 1 = итого +5
                        playQuickSound('audio/bang1.wav'); // Звук бонуса
                    }
                    
                    // Создаем новый пример после правильного ответа
                    createNewExample();
                } else {
                    // Неправильный ответ
                    wrongAnswers++;
                    lives--;
                    document.getElementById('lives').innerHTML = '❤️'.repeat(lives);
                    
                    if(lives <= 0) {
                        setTimeout(() => {
                            alert(`Игра окончена! Правильных ответов: ${correctAnswers}\nНеправильных: ${wrongAnswers}\nИтоговый счет: ${ball}`);
                            location.reload();
                        }, 100);
                        return;
                    }
                }
                
                o.удалить_объект();
                schet.innerHTML = ball;
                
                // Проверка на победу (10 правильных ответов)
                if(correctAnswers >= 10) {
                    setTimeout(() => {
                        alert(`Победа! Вы решили 10 примеров!\nИтоговый счет: ${ball}`);
                        location.reload();
                    }, 100);
                    return;
                }
            }
        }
    }    
    
    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }        
    
    // Период создания печенек
    if(time % 400 == 0){ 
        let answers = generateAnswers();
        
        // Создаем только 3 печенья за раз
        for(let i = 0; i < Math.min(3, answers.length); i++) {
            let answer = answers[i];
            
            f_creat_obj('c_princess', 8000, ['opponent', 'princess', 'true_obj'], 
                Math.random() * window.innerWidth * 0.8, 50,
                { 
                    dw: 2.5,
                    dh: 2.5,
                    txt: answer.toString(),
                    color: 'red' // Красный цвет текста
                });
                
            // Устанавливаем текст ответа на печенье
            let lastObj = obj['id' + (count - 1)];
            if(lastObj) {
                lastObj.text = answer.toString();
                // Делаем печенье размер
                lastObj.w = window.innerWidth * 0.07;
                lastObj.h = window.innerWidth * 0.07;
            }
        }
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
        f_creat_obj('c_ally',1000,['ally'],obj_move.x,obj_move.y,{
            alpha:obj_move.alpha,
            сместить:obj_move.h/1,
            dw:1/6, 
            dh:1/6
        });
    }     
}