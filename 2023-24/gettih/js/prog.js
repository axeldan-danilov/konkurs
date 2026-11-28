let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let ball_f = 0;
let pause = false;
let date1 = Date.now();
let obj_move = {};
let level = strGET['level'];

drow();
rez.style.left = '-100%';

function drow(){    
    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }        
    
    if(time%100==0){
        f_creat_obj('c_opponent',15000,['true_answer','mj'],0,100,{dw:3,dh:3,txt:f_umnoj(1)});
        f_creat_obj('c_opponent',15000,['false_answer','mj'],0,100,{dw:3,dh:3,txt:f_umnoj(0)});
    }

    time++;
    if(!pause) requestAnimationFrame(drow);
}

function f_umnoj(m){
    let x = Math.round(Math.random()*10+level*10);
    let y = Math.round(Math.random()*(10-level*3));
    let z = y + 2;
    if(m==1){
        return x + ' * ' + y + ' = ' + x*y;
    }else{
        return x + ' * ' + z + ' = ' + x*y;
    }
}

function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
   if(c_name.indexOf('true_answer')>=0){
        ball++;
        right_sch.innerHTML = ball;  
        f_creat_obj('c0',1000,['mj','mj1'],obj[id].x,obj[id].y,{dw:3,dh:3});
   }else if(c_name.indexOf('false_answer')>=0){
        ball_f++;
        false_sch.innerHTML = ball_f;  
        f_creat_obj('c0',1000,['mj2'],obj[id].x,obj[id].y,{dw:3,dh:3});
   }
   obj[id].удалить_объект();   
   if(ball+ball_f > 40){
    pause=true;
    rez.style.left = '0%';
        if(ball<ball_f) rez.style.background = "url(image/f1.jpg) no-repeat center/cover";
        if(ball==ball_f) rez.style.background = "url(image/f2.jpg) no-repeat center/cover";
        if(ball>ball_f) rez.style.background = "url(image/f3.jpg) no-repeat center/cover";
       rez.innerHTML = 'Сегодня мы наряжали елку. </br> Повесили: ' + ball + ' шт. </br>Разбили: ' + ball_f + ' шт.';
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