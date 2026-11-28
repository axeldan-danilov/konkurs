let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let obj_move = {};
let жизни = 5;

let audio_fon = new Audio('audio/fon.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;
function f_preloader(){
    preloader.className = '';
    preloader.hidden = true;   
    time = 0;
    ball = 0;
    count = 0;
    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:0});
    obj_move = obj['id'+(count-1)];
    audio_fon.play();
    pause = false;
    drow();  
}

function drow(){
    let opponent = document.getElementsByClassName('opponent');
    let ally = document.getElementsByClassName('weapon');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){  
                o.picture.classList.remove('opponent');              
                f_creat_obj('c_points',0,o.picture.classList,a.x,a.y,{dw:3,dh:3,музыка:'audio/bang1.wav'});            
                o.удалить_объект();
                ball += 1;
                schet.textContent = ball;
                if(ball > 150) alert('дети получат подарки, ТЫ МОЛОДЕЦЦЦЦЦ!')
            }
        }
    }    
    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }        
    
    if(time>0){
        if(time%200==0){
            f_creat_obj('c_opponent',15000,['opponent','op1'],0,100,{dw:2,dh:2});
        }
    
        if(time%430==0){
            f_creat_obj('c_opponent',15000,['opponent','op2'],0,100,{dw:2,dh:2});
        }
    
        if(time%630==0){
            f_creat_obj('c_opponent',15000,['opponent','op3'],0,100,{dw:2,dh:2});
        }
    
        if(time%1040==0){
            f_creat_obj('c_opponent',15000,['opponent','op4'],0,100,{dw:1,dh:1});
        }
    
        if(time%1250==0){
            f_creat_obj('c_opponent',15000,['opponent','op5'],0,100,{dw:3,dh:3});
        }
    
        if(time%1430==0){
            f_creat_obj('c_opponent',15000,['opponent','op6'],0,100,{dw:1,dh:1});
        }
        if(time%1680==0){
            f_creat_obj('c_opponent',15000,['opponent','op7'],0,100,{dw:1.5,dh:1.5});
        }
    }

    if(ball>=30){
        alert('Отлично!!! У нас все получилось!!! День рождения Деда Мороза и Снегурочки теперь точно состоится!');
        pause = true;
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
       
    }     
}