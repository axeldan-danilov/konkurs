let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let bonus = 0;
let pause = true;
let date1 = Date.now();
let знак = true;
let число = Math.round(Math.random()*2+6);
f_zadanie();


let audio_fon = new Audio('audio/fon_pirat_math.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;
function f_preloader(){    
    f_creat_obj('c0',100000,['ally','weapon'],170,0,{dw:3.3,dh:3.03}); // поправить создание объекта, так чтобы он был в левой части экрана
    pause = false;
    drow();
    audio_fon.play();
    preloader.className = '';
    preloader.hidden = true;
}


function f_zadanie(){
    знак = !знак;
    if(знак){
        число = Math.round(Math.random()*1+6);
        usl.innerHTML = '&lt ' + число;
    }else{
        число = Math.round(Math.random()*2+4);
        usl.innerHTML = '&gt ' + число;
    }
}



function drow(){
    let ally = document.getElementsByClassName('ally');
    let opponent = document.getElementsByClassName('opponent');
    for(op of opponent){
        let o = obj[op.getAttribute('id')];
        for(al of ally){
            let a = obj[al.getAttribute('id')];
            let dx = o.x - a.x;
            let dy = o.y - a.y;
            let c = (dx**2 + dy**2)**0.5;
            let sr = o.w/2 + a.w/2;
            if (c <= sr){
                f_creat_obj('c0',500,['bang'],o.x,o.y,{музыка:'audio/bang2.wav',dw:3,dh:3});
                f_creat_obj('c0',200,['bang'],a.x,a.y,{dw:3,dh:3});
                f_creat_obj('c_bomb',10000,['bomb'],o.x,o.y,{txt:Math.round(Math.random()*15)}); // бомбы
                o.удалить_объект();
                a.удалить_объект();
            }
        }
    }

    let opponent1 = document.getElementsByClassName('opponent1');
    for(op of opponent1){
        let o = obj[op.getAttribute('id')];
        for(al of ally){
            let a = obj[al.getAttribute('id')];
            let dx = o.x - a.x;
            let dy = o.y - a.y;
            let c = (dx**2 + dy**2)**0.5;
            let sr = o.w/2 + a.w/2;
            if (c <= sr){
                f_creat_obj('c0',500,['bang'],o.x,o.y,{музыка:'audio/bang2.wav',dw:3,dh:3});
                f_creat_obj('c0',200,['bang'],a.x,a.y,{dw:3,dh:3});
                f_creat_obj('c_bomb',10000,['bomb'],o.x,o.y,{txt:Math.round(Math.random()*15)}); // бомбы
                o.удалить_объект();
                a.удалить_объект();
            }
        }
    }

    
    
    for(let value in obj){
        obj[value].f0();
        obj[value].f1();
    }       

    if(time%450==0){
        f_creat_obj('c_opponent',20000,['opponent'],window.innerWidth*0.7,Math.random()*window.innerHeight*0.8,{dw:1,dh:1.67,}); //создание противники каждые 1000 (черный)
    }
    if(time%400==0){
        f_creat_obj('c_opponent',20000,['opponent1'],window.innerWidth*0.7,Math.random()*window.innerHeight*0.8+50,{dw:1,dh:2.04,}); //создание противники каждые 1000 (светлый)
    }
    
    if(time%1000==0){
        f_zadanie();
        let bomb = document.getElementsByClassName('bomb');
        for(value of bomb){
            value.classList.add('ally');
            obj[value.getAttribute('id')].alpha = 180;
            obj[value.getAttribute('id')].вперед(10);
        }
    }

    time++;
    if(!pause) requestAnimationFrame(drow);
}

function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className; 
    if(c_name.indexOf('bomb')>=0){
        if ( (знак && parseInt(obj[id].picture.innerHTML)<число) || (!знак && parseInt(obj[id].picture.innerHTML)>число) ){
            f_creat_obj('c_ally',1000,['money'],obj[id].x,obj[id].y,{музыка:'audio/money.wav',alpha:180}); //создание монетки
            ball++;
        }else{
            f_creat_obj('c_opponent',20000,['opponent'],obj[id].x,obj[id].y,{dw:1,dh:1.67,});
            f_creat_obj('c0',1000,['bang'],obj[id].x,obj[id].y,{музыка:'audio/bang2.wav',dw:3,dh:3});
            ball--;
        }
        obj[id].x = -200;
        schet.innerHTML = ball;
    }   
}

document.onmousemove = function(event){ //движение мыши
    if(typeof(obj['id0'])!='undefined'){
        obj['id0'].y = event.clientY ;
    }else if(!pause){
        pause = true;
        playsound('audio/end.mp3');
        audio_fon.loop = false;
        alert('Игра завершена. Ваш результат: ' + ball);
    }    
}

document.onmousedown = function(event){ //нажатие 
    if(typeof(obj['id0'])!='undefined'){
        f_creat_obj('c0',300,['bang'],obj['id0'].x+obj['id0'].w/3.05,obj['id0'].y-obj['id0'].h*0.13,{музыка:'audio/bang1.wav',alpha:90,сместить:obj['id0'].h/6,dw:2,dh:2}); // нужно сместь вправо еще
        f_creat_obj('c_ally',4500,['ally','bullet'],obj['id0'].x+obj['id0'].w/3.05,obj['id0'].y - obj['id0'].h*0.13,{alpha:90,сместить:obj['id0'].h/6,dw:1/3,dh:1/3});
    }else if(!pause){
        pause = true;
        playsound('audio/end.mp3');
        audio_fon.loop = false;
        alert('Игра завершена. Ваш результат: ' + ball);
    }
}