let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let obj_move = {};
let count_zad = 0;


function f_preloader(){
    preloader.className = '';
    preloader.hidden = true;   
    time = 0;
    ball = 0;
    count = 0;
    f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:0});
    obj_move = obj['id'+(count-1)];
    count_zad = Math.trunc(Math.random()*zad.length);
    obj_move.picture.innerHTML=zad[count_zad].V;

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
                
                if((o.picture.className.indexOf('false_obj')>=0 && !zad[count_zad].o) || (o.picture.className.indexOf('true_obj')>=0 && zad[count_zad].o)){
                    ball++;                
                    f_creat_obj('c_t',0,['bang_t'],a.x,a.y,{dw:3,dh:3});
                }else{
                    ball--;
                    f_creat_obj('c_f',500,['bang_f'],a.x,a.y,{dw:3,dh:3});
                }
                count_zad = Math.trunc(Math.random()*zad.length);
                console.log(count_zad);
                obj_move.picture.innerHTML=zad[count_zad].V;
                schet.innerHTML = ball;
                o.удалить_объект();
                a.удалить_объект();
            }
        }
    }    
    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }        
    
    if(time%120==0){
        f_creat_obj('c_opponent',15000,['opponent','false_obj'],0,100,{dw:2,dh:2, txt:'ложь'});
    }

    if(time%220==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj'],0,100,{dw:2,dh:2, txt:'правда'});
    }

    time++;
    checkGameOver();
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
        f_creat_obj('c_ally',1500,['ally'],obj_move.x,obj_move.y,{alpha:180,сместить:obj_move.h/2,dw:1/3,dh:1/3});
    }     
}

function checkGameOver() {
    if(ball >= 15) {
        pause=true;
        date1=Date.now() - date1;
        alert('Ура! Мы победили злых гномов. Мы набрали 15 очков. Ваше время: ' + Math.round(date1 / 1000) + ' сек.');
    } else if (ball <= -5) {
        pause = true;
        alert('Игра окончена. Увы гномы победили нас. Но мы можем попробовать еще раз');
    }
}