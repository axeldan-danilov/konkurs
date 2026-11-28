let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let obj_move = {};

let audio_fon = new Audio('audio/china.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;
function f_preloader(){
    preloader.className = '';
    preloader.hidden = true;   
    time = 0;
    ball = 0;
    count = 0;
    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:180});
    obj_move = obj['id'+(count-1)];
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
                f_creat_obj('c0',500,['bang'],a.x,a.y,{dw:3,dh:3,музыка:'audio/bang1.wav'});
                a.удалить_объект();
                o.удалить_объект();
                if(o.picture.className.indexOf('false_obj')>=0){
                    ball--;
                }else{
                    ball++;
                }
                schet.innerHTML = ball;
            }
        }
    }    
    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }        
    
    if(time%500==0){
        f_creat_obj('c_opponent_speed',15000,['opponent','false_obj'],0,100,{dw:2.5,dh:2,txt:'-90'});
    }

    if(time%1000==0){
        f_creat_obj('c_opponent',15000,['opponent','false_obj'],0,100,{dw:2.5,dh:2,txt:'-6698'});
    }

    if(time%500==0){
        f_creat_obj('c_opponent_speed',15000,['opponent','false_obj'],0,100,{dw:2.5,dh:2,txt:'-465'});
    }

    if(time%1000==0){
        f_creat_obj('c_opponent',15000,['opponent','false_obj'],0,100,{dw:2.5,dh:2,txt:'-23'});
    }

    if(time%500==0){
        f_creat_obj('c_opponent_speed',15000,['opponent','false_obj'],0,100,{dw:2.5,dh:2,txt:'-8'});
    }

    if(time%1000==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj'],0,100,{dw:2,dh:2.5,txt:'579'});
    }

    if(time%500==0){
        f_creat_obj('c_opponent_speed',15000,['opponent','true_obj'],0,100,{dw:2,dh:2.5,txt:'120'});
    }

    if(time%1000==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj'],0,100,{dw:2,dh:2.5,txt:'666'});
    }

    if(time%500==0){
        f_creat_obj('c_opponent_speed',15000,['opponent','true_obj'],0,100,{dw:2,dh:2.5,txt:'406'});
    }

    if(time%1000==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj'],0,100,{dw:2,dh:2.5,txt:'7'});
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
        f_creat_obj('c_ally',1500,['ally'],obj_move.x,obj_move.y,{музыка:'audio/bang1.wav',alpha:obj_move.alpha,сместить:obj_move.h/2,dw:1/3,dh:1/3});
    }     
}