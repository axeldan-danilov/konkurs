let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let obj_move = {};
let planktonHits = 0; 
let ghostHits = 0; 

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
    let ally = document.getElementsByClassName('ally');
    
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                f_creat_obj('c0',500,['bang'],a.x,a.y,{dw:3,dh:3,музыка:'audio/Bub.mp3'});
                a.удалить_объект();
                o.удалить_объект();
                
                if(o.picture.className.indexOf('false_obj')>=0){
                    ball++;
                    ghostHits++;
                } else if (o.picture.className.indexOf('true_obj')>=0) {
                    ball--;
                    planktonHits++;
                }
                
                schet.innerHTML = ball;
                
                if (ghostHits >= 10) {
                    alert('Вы спасли формулу!');
                    location.reload();
                    return;
                }
                if (planktonHits >= 3) {
                    alert('Вы отдали формулу! Вы попали в других 3 раза и планктон успел забрать формулу!');
                    location.reload();
                    return;
                }
            }
        }
    }    
    
    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }        
    
    if(time%50==0){ 
        
        let wrongExamples = ["5+5=11", "8-3=6", "4×2=7", "10÷2=6", "7+8=16", "9-4=6", "6×3=17", "12÷3=5", "3+7=11", "15-8=8"];
        let randomWrong = wrongExamples[Math.floor(Math.random() * wrongExamples.length)];
        f_creat_obj('c_opponent_speed',15000,['opponent', 'false_obj'],0,100,{
            dw:2,
            dh:2, 
            txt:randomWrong,
            color:'red' 
        });
    }
    
    if(time%200==0){ 
        
        let correctExamples = ["5+5=10", "8-3=5", "4×2=8", "10÷2=5", "7+8=15", "9-4=5", "6×3=18", "12÷3=4", "3+7=10", "15-8=7"];
        let randomCorrect = correctExamples[Math.floor(Math.random() * correctExamples.length)];
        f_creat_obj('c_plankton',15000,['opponent', 'plankton', 'true_obj'],0,100,{
            dw:2,
            dh:2,
            txt:randomCorrect,
            color:'green' 
        });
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
        f_creat_obj('c_ally',1500,['ally'],obj_move.x,obj_move.y,{
            музыка:'audio/Bub.mp3',
            alpha:obj_move.alpha,
            сместить:obj_move.h/1,
            
        });
    }     
}