let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let obj_move = {};
let lvl = 0;
let time_preloader = Date.now();

let dedMoroz = document.querySelector('.dedMoroz');
setTimeout(()=>dedMoroz.classList.add('dedMoroz1'),5000);

let audio_fon = new Audio('audio/fon.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;
function f_preloader(){
    if(Date.now() - time_preloader > 3000){
        scene1.innerHTML = '';
        preloader.className = '';
        preloader.hidden = true;   
        time = 0;
        ball = 0;
        count = 0;
        f_creat_obj('c_weapon',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:150});
        obj_move = obj['id'+(count-1)];
        audio_fon.play();
        f_mas_zad(lvl++);
        pause = false;
        drow();  
    }
}

function drow(){
    let opponent = document.getElementsByClassName('opponent');
    let ally = document.getElementsByClassName('ally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                if(a.otvet==o.otvet){
                    ball++;
                    schet.innerHTML = ball;
                    o.picture.classList.remove('opponent');
                    f_creat_obj('c_points',0,o.picture.classList,a.x,a.y,{dw:2,dh:2,музыка:'audio/bang1.mp3'});
                }
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                f_creat_obj('c_bang',500,['bang'],a.x,a.y,{музыка:'audio/bang1.mp3'});
                a.удалить_объект();
                o.удалить_объект();
            }
        }
    }    
    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }        

    if(obj_move.alpha==90 && time%3==0){
        let d = Math.random()*6+2;
        f_creat_obj('c0',300,['ally1'],obj_move.x+obj_move.w/3+Math.random()*80-40,obj_move.y+Math.random()*80-40,{dw:1/d,dh:1/d,alpha:Math.random()*360});
    }

    time++;
    if(!pause) requestAnimationFrame(drow);
}

function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
    
}
function f_mousedown(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
    obj_move.alpha = 90;     
}
function f_mouseup(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
    obj_move.alpha = 150;
    if(c_name.indexOf('zadanie')>=0){
        f_creat_obj('c_ally',0,['ally',obj[id].otvet],obj_move.x,obj_move.y,{музыка:'audio/bang1.mp3',alpha:obj_move.alpha,сместить:obj_move.h/2,dw:1/3,dh:1/3,otvet:obj[id].otvet,направляющий:obj_move});
    }
}

document.onmousemove = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')){
        
    }
}

document.onmousedown = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')){        
        
    }     
}