let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let bonus = 0;
let bah = 3;
let bah2 = 6;
let ban=0;
let bam=0;
let bum=0;
let bun=0;
let pause = true;
let date1 = Date.now();
let знак = true;
let число = Math.round(Math.random()*2+6);
f_zadanie();


let audio_fon = new Audio('audio/chip.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;
function f_preloader(){    
    f_creat_obj('c0',100000,['ally','weapon'],195, 5,{dw:3.3,dh:2.8}); // пушка Чип и Дейла слева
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
        usl.innerHTML = '&le; ' + число; 
    }else{ 
        число = Math.round(Math.random()*2+4);
        usl.innerHTML = '&ge; ' + число; /* &gt  lt */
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
            let sr = o.w/2 + a.w/2;/*  Не трогать цифры, уничтожится пушка */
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
        f_creat_obj('c_opponent',20000,['opponent'],window.innerWidth*0.7,Math.random()*window.innerHeight*0.8+50,{dw:1,dh:1.85,}); //мини-босс 
    }
    if(time%400==0){
        f_creat_obj('c_opponent',20000,['opponent1'],window.innerWidth*0.7,Math.random()*window.innerHeight*0.8+50,{dw:1,dh:1.5,}); //мини-босс 
    }
   
    if(bah==3){
        f_creat_obj('c0',300,['bang'],obj['id0'].x,obj['id0'].y,{музыка:'audio/bang1.wav',alpha:180,сместить:obj['id0'].h/2,dw:3,dh:3});
        for(let i=0;i<180;i=i+1){
            f_creat_obj('c_ally',100000,['ally','bullet'],obj['id0'].x,obj['id0'].y,{alpha:i,сместить:obj['id0'].h/2,dw:1/3,dh:1/3});
        }
        bah++;
    }else{
        if(bah2==6){
            f_creat_obj('c0',300,['bang'],obj['id0'].x,obj['id0'].y,{музыка:'audio/bang1.wav',alpha:180,сместить:obj['id0'].h/2,dw:3,dh:3});
            for(let i=0;i<180;i=i+1){
                f_creat_obj('c_ally',100000,['ally','bullet'],obj['id0'].x,obj['id0'].y,{alpha:i,сместить:obj['id0'].h/2,dw:1/3,dh:1/3});
            }
            bah2++;}

    }
    if(ban==3){
        f_creat_obj('c0',300,['bang'],obj['id0'].x,obj['id0'].y,{музыка:'audio/bang1.wav',alpha:180,сместить:obj['id0'].h/2,dw:3,dh:3});
        for(let i=0;i<180;i=i+1){
            f_creat_obj('c_ally',100000,['ally','bullet'],obj['id0'].x,obj['id0'].y,{alpha:i,сместить:obj['id0'].h/2,dw:1/3,dh:1/3});
        }
        ban++;
    }else{
        if(bam==6){
            f_creat_obj('c0',300,['bang'],obj['id0'].x,obj['id0'].y,{музыка:'audio/bang1.wav',alpha:180,сместить:obj['id0'].h/2,dw:3,dh:3});
            for(let i=0;i<180;i=i+1){
                f_creat_obj('c_ally',100000,['ally','bullet'],obj['id0'].x,obj['id0'].y,{alpha:i,сместить:obj['id0'].h/2,dw:1/3,dh:1/3});
            }
            bam++;}
            

    }
    if(bum==9){
        f_creat_obj('c0',300,['bang'],obj['id0'].x,obj['id0'].y,{музыка:'audio/bang1.wav',alpha:180,сместить:obj['id0'].h/2,dw:3,dh:3});
        for(let i=0;i<180;i=i+1){
            f_creat_obj('c_ally',100000,['ally','bullet'],obj['id0'].x,obj['id0'].y,{alpha:i,сместить:obj['id0'].h/2,dw:1/3,dh:1/3});
        }
        bum++;
    }else{
        if(bun==12){
            f_creat_obj('c0',300,['bang'],obj['id0'].x,obj['id0'].y,{музыка:'audio/bang1.wav',alpha:180,сместить:obj['id0'].h/2,dw:3,dh:3});
            for(let i=0;i<180;i=i+1){
                f_creat_obj('c_ally',100000,['ally','bullet'],obj['id0'].x,obj['id0'].y,{alpha:i,сместить:obj['id0'].h/2,dw:1/3,dh:1/3});
            }
            bun++;}
            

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
        if ( (знак && parseInt(obj[id].picture.innerHTML)<=число) || (!знак && parseInt(obj[id].picture.innerHTML)>=число) ){ /* ЗДЕСЬ  >< ЗАДАЕТСЯ УСЛОВИЕ */
            f_creat_obj('c_ally',1000,['money'],obj[id].x,obj[id].y,{музыка:'audio/chip_bonus.mp3',alpha:180}); //Создание желудя (монетки)
            ball++;
           bah++; 
            bah2++; 
            ban++;
            bam++;
            bum++;
            bun++; /* ТУТ НОВОЕ */ 
           /*  if(!pause) requestAnimationFrame(drow); */  /* делает очень быстрым*/
        }else{
            f_creat_obj('c0',1000,['bang'],obj[id].x,obj[id].y,{музыка:'audio/bang2.wav',dw:3,dh:3});
            ball--;
            bah--; 
            bah2--; 
            ban--;
            bam--;
            bum--;
            bun--;

            
        }
        obj[id].x = -200;
        schet.innerHTML = ball;
    }   
}

document.onmousemove = function(event){ //мышь двигается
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
        f_creat_obj('c_ally',45000,['ally','bullet'],obj['id0'].x+obj['id0'].w/2, obj['id0'].y - obj['id0'].h*0.13,{alpha:89,сместить:obj['id0'].h/6,dw:1/4,dh:1/3});
    }else if(!pause){
        pause = true;
        playsound('audio/end.mp3');
        audio_fon.loop = false;
        alert('Игра завершена. Ваш результат: ' + ball);
    }
}