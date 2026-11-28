let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let bonus = 0;
let pause = false;
let date1 = Date.now();
let otvet = 0;
function f_preloder(){
    preloder.className = '';
    preloder.hidden = true;   
    time = 0;
    ball = 0;
    count = 0;

   /*  f_creat_obj('c0',0,['weapon'],0,window.innerHeight*0.9,{dw:3,dh:3,alpha:180});
    obj_move = obj['id'+(count-1)]; */
   /*  audio_fon.play(); */
    pause = false;
    drow();  
}
function drow(){
    for(let value in obj){
        obj[value].f0();
        obj[value].f1();
    }    
    
    if(time%100==0){
        obj['id'+count] = new c_pu(count,30000);
        obj['id'+count].ответ = Math.round(Math.random()*8+5);
        obj['id'+count].picture.innerHTML = Math.round(Math.random())+obj['id'+count].ответ;
        count++;
    }
    if(time%275==0){
        zadanie.innerHTML=f_txt();
        obj['id'+count] = new c_pu(count,30000);
        obj['id'+count].ответ = otvet;
        console.log(obj['id'+count].ответ);
        obj['id'+count].picture.innerHTML = obj['id'+count].ответ;
        count++;
    }
    time ++; 
    if(!pause) requestAnimationFrame(drow);
}

function f_txt(){
    let a=Math.round(Math.random()*10);
    let b=Math.round(Math.random()*10);
    otvet = a-b;
    console.log(otvet);
    return a + "-" + b + "=";
}
function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
    if(c_name.indexOf('bonus')>=0){
        if(c_name.indexOf('true_answer')==-1){
            obj[id].picture.classList.remove('bonus');
            setTimeout(() => obj[id].picture.classList.add('true_answer'),0);
            ball += bonus;
        }        
    }else{
        if(obj[id].ответ==otvet){
            if(c_name.indexOf('true_answer')==-1){
                obj[id].picture.classList.remove('true_answer');
                setTimeout(() => obj[id].picture.classList.add('true_answer'),0);
                ball = Math.ceil(ball+1);
                bonus++;
                f_bonus();
            }            
        }else{
            obj[id].picture.classList.remove('false_answer');
            setTimeout(() => obj[id].picture.classList.add('false_answer'),0);
            ball -= 0.5;
            bonus = 0;
        }
    }    
    schet.innerHTML = Math.ceil(ball);
    if(ball>=15){
        pause = true;
        date1 = Date.now() - date1;
        alert('Отлично, ты спас жизнь Снеговику !!! Ваше время: ' + Math.round(date1/1000) + ' сек.; Баллы: ' + ball);
    }
    if(ball<=-2){
        pause = true;
        alert('Увы! Снеговик расстаял');
    }
}

function f_bonus(){
    if(bonus%5==0){
        obj['id'+count] = new c_bonus(count,10000);
        obj['id'+count].picture.className = 'personaj bonus';
        obj['id'+count].picture.innerHTML = '+'+bonus;
        obj['id'+count].y = 40;
        count++;
    }
}