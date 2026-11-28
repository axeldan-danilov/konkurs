let obj = [];
let count = 0;
let time = 0;
let ball = 0;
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
    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:180});
    obj_move = obj['id'+(count-1)];
    audio_fon.play();
    pause = false;
    drow();  
}

function drow(){
    let opponent = document.getElementsByClassName('opponent');
    let GRINCH = document.getElementsByClassName('GRINCH');
    let ally = document.getElementsByClassName('ally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                if(o.picture.className.indexOf("GRINCH")>=0){
                    ball +=1;
                }else{
                    ball-=1;
                }
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                f_creat_obj('c0',500,['bang'],a.x,a.y,{dw:3,dh:3,музыка:'audio/bang1.wav'});
                a.удалить_объект();
                o.удалить_объект();
                schet.innerHTML = ball;

            }
        }
        if(op.className.indexOf('present')>=0){
            for(let GR of GRINCH){
                let a = obj[GR.getAttribute('id')];
                if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){ 
                    o.удалить_объект();
                    ball-=1;
                    schet.innerHTML = ball;
                
                }
            }
        }
    }    

    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }
    
    if(ball>11){
        pause=true;
        alert('Молодцы! Вы остановили Гринча! Теперь он подумает перед тем, как украсть что-то.)');
    }
    if(ball<-2){
        pause=true;
        alert('Увы, вы проиграли.:( Гринч отобрал все подарки. Возможно, вы были не внимательны. Но не грустите, ведь вы можете начать игру заново!');
    }
    
    if(time%99==0){
        f_creat_obj('c_opponent',15000,['opponent','present'],0,100,{dw:2,dh:2});
    }

    if(time%200==0){
        f_creat_obj('c_opponent_GRINCH',20000,['opponent','GRINCH'],-100,window.innerHeight/2,{dw:3,dh:3});
    }

    if(time%150==0){
        f_creat_obj('c_opponent_GRINCH1',20000,['opponent','GRINCH'],window.innerWidth+100,window.innerHeight/2,{dw:3,dh:3});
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