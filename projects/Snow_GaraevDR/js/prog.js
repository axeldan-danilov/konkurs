let cvs = document.getElementById("canvas");
let ctx = cvs.getContext("2d");
let obj = [];
let count = 0;
let lvl = 0;
let last_time = Date.now();
let count_time = 0;
let x=250;
alert('Идет игра в снежки. Снеговики, добравшись до нашей базы, отбирают у нас очки, если они несут неправильное равенство и приносят 1 очко, если равенство верное. Ты легко сможешь победить, если будешь быстро считать и метко бросать снежки. Попадая снежками по правильным равенствам, ты также теряешь очки. Если найдено правильное равенство, то по снеговику нажимаем правой кнопкой мыши и придаем ему ускорение, тогда он принесет сразу 2 балла. Постарайся не оставить без внимания ни одного снеговика. Я уверен, ты победишь!');

creat_obj(++count,0,0,0,0,cvs.width,cvs.height,'',false,-1,0,'img/fon1.jpg','load_img',0);
creat_obj(++count,0,cvs.height-80,0,0,80,80,'',false,-1,0,'img/snow_gun.png','load_img',0);
obj[2].posX = 300;
creat_obj(++count,x,10,0,1,100,100,f_txt(),true,0,0,'img/snow_man.png','load_move',1);

function creat_obj(i,x,y,dx,dy,w,h,txt,otvet,collis,pause,img,cls,life){
    switch(cls){
        case 'load_img': obj[i] = new load_img(); break;
        case 'load_move': obj[i] = new load_move(); break;
        case 'move_hand': obj[i] = new move_hand(); break;
        case 'prov_zony': obj[i] = new prov_zony(); break;
        case 'sprite_anim': obj[i] = new sprite_anim(); break;
        default: obj[i] = new load_img();
    }     
    obj[i].img.onload = function(){//если фото загрузилось
        obj[i].x = x;
        obj[i].y = y;
        obj[i].dx = dx;
        obj[i].dy = dy;
        obj[i].w = w;
        obj[i].h = h;
        obj[i].txt = txt;
        obj[i].count = 0;
        obj[i].collis = collis;
        obj[i].otvet = otvet;
        obj[i].pause = pause;
        obj[i].life = life;
    }
    obj[i].img.onerror = function(){//если не загрузилось
        obj[i].img.src = 'img/error.jpg';
    }
    obj[i].img.src = img;//загружаем фото
}

function drow(){
    if (Date.now()>=(last_time+40)){
        last_time = Date.now();
        count_time++;
        ctx.clearRect(0,0,cvs.width,cvs.height); 
        for(let i=1; i<=count; i++){
            f_animation(i);            
        }
        f_timer();
    }   
    requestAnimationFrame(drow);//перезапускаем функцию 
}
drow();

function f_animation(i){
    obj[i].f_load_img();//прорисовка картинки
    obj[i].f_move();//движение объекта
    if (obj[i].f_prov_zony()){//проверка, не вышел ли объект за пределы холста
        if(obj[i].pause>=0){
            creat_del_obj(i);
        }else{
            del_obj(i);
        }        
    }
}

function f_timer(){//таймер действий     
    if (count_time%100==0){
        get_x();
        if(Math.trunc(Math.random()*2) == 0){
            creat_obj(++count,x,10,0,1,100,100,f_txt(),true,0,0,'img/snow_man.png','load_move',1);
        }else{
            creat_obj(++count,x,10,0,1,100,100,f_txt_false(),false,0,0,'img/snow_man.png','load_move',1);
        }
    }
    if (count_time%545==0){       
        get_x(); 
        if(Math.trunc(Math.random()*2) == 0){
            creat_obj(++count,x,10,0,1,100,100,f_txt(),true,0,0,'img/snow_man.png','load_move',1);
            creat_obj(++count,x,10,0,1,100,100,'',true,0,0,'img/bron_1.png','load_move',1);
        }else{
            creat_obj(++count,x,10,0,1,100,100,f_txt_false(),false,0,0,'img/snow_man.png','load_move',1);
            creat_obj(++count,x,10,0,1,100,100,'',false,0,0,'img/bron_1.png','load_move',1);
        }
    }
    if (count_time%1021==0){        
        get_x();
        if(Math.trunc(Math.random()*2) == 0){
            creat_obj(++count,x,10,0,1,100,100,f_txt(),true,0,0,'img/snow_man.png','load_move',1);
            creat_obj(++count,x,10,0,1,100,100,'',true,0,0,'img/bron_1.png','load_move',1);
            creat_obj(++count,x,10,0,1,100,100,'',true,0,0,'img/bron_2.png','load_move',1);
        }else{
            creat_obj(++count,x,10,0,1,100,100,f_txt_false(),false,0,0,'img/snow_man.png','load_move',1);
            creat_obj(++count,x,10,0,1,100,100,'',false,0,0,'img/bron_1.png','load_move',1);
            creat_obj(++count,x,10,0,1,100,100,'',true,0,0,'img/bron_2.png','load_move',1);
        }
    }
}
function get_x(){
    if(x<cvs.width/2){
        x = Math.random()*(cvs.width/2-150)+(cvs.width/2+50);
    }else{
        x = Math.random()*(cvs.width/2-150)+100;
    }
}

function creat_del_obj(n){//создаем анимацию перед удалением объекта
    creat_obj(n,obj[n].x-obj[n].dx*2,obj[n].y-obj[n].dy*2,0,0,obj[n].w,obj[n].h,obj[n].txt,false,-1,-1,obj[n].img.src,'sprite_anim',0);
}
function del_obj(n){//удаляем объект
    for(let i=n;i<=count-1;i++){
        obj[i]=obj[i+1];
    }
    count--; 
    if(n!=count+1){
       f_animation(n);//для n-го объекта выполняем запуск всех функций 
    }   
}

function f_txt(){
    let b = 0;
    let rez = Math.round(Math.random()*10**(Math.trunc(lvl/3) + 2)+10**(Math.trunc(lvl/3) + 1));
    if((Math.trunc(lvl) == 0) || (Math.trunc(lvl) == 3)){
        rez -= rez % 10;
    }else if((Math.trunc(lvl) == 1) || (Math.trunc(lvl) == 4)){
        rez =rez - (rez % 10) + 5;
    }
    let znak = Math.trunc(Math.random()*4 + 0);
    if(znak == 0){//+
        a = Math.trunc(Math.random()*rez + 0);
        b = (rez - a);
        return (a+'+'+b+'='+rez);
    }else if(znak == 1){//-
            a = Math.trunc(Math.random()*100 + rez);
            b = a - rez;
            return(a+'-'+b+'='+rez);
    }else if(znak == 2){///
        a = Math.trunc(Math.random()*10 + 0);
        b = Math.trunc(Math.random()*9 + 1);
        rez = a * b;
        return(rez+'/'+b+'='+a);
        rez = a;
    }else{//*
        a = Math.trunc(Math.random()*10 + 0);
        b = Math.trunc(Math.random()*10 + 0);
        rez = a * b;
        return(a+'*'+b+'='+rez);
    }
}
function f_txt_false(){
    let a = Math.trunc(Math.random()*100 + 0);
    let b = Math.trunc(Math.random()*100 + 0);
    let rez = Math.trunc(Math.random()*100 + 0);
    let znak = Math.trunc(Math.random()*4 + 0);
    if(znak == 0){//+
        if (a+b==rez){
            rez++;
        }
        return (a+'+'+b+'='+rez);
    }else if(znak == 1){//-
        if (a-b==rez){
            rez++;
        }
        return(a+'-'+b+'='+rez);
    }else if(znak == 2){///    
        if (a/b==rez){
            rez++;
        }
        return(rez+'/'+b+'='+a);
    }else{//*
        if (a*b==rez){
            rez++;
        }
        return(a+'*'+b+'='+rez);
    }
}

cvs.addEventListener('click',cvsClk);
function cvsClk(){
    creat_obj(++count,event.clientX,cvs.height-100,0,-8,20,20,'',false,2,0,'img/snow.png','load_move',0);
    for(let i=count;i>=1;i--){
        if((((event.clientX-obj[i].x)**2+(event.clientY-obj[i].y)**2)**0.5 < (obj[i].h)) && (obj[i].collis==0)){
            obj[i].collis = 1;
            break;
        }
    }
}

function cvsCmenu(){//правая кнопка мыши
    for(let i=count;i>=1;i--){
        if((((event.clientX-obj[i].x)**2+(event.clientY-obj[i].y)**2)**0.5 < (obj[i].h)) && (obj[i].collis==0)){
            obj[i].dy = 15;
            if (obj[i].txt!=''){//если объект снеговик
                break;
            }            
        }
    }
}

cvs.addEventListener('mousemove',cvsMM);
function cvsMM(){
    obj[2].x = event.clientX-30;
}
cvs.addEventListener('mouseup',cvsMU);
function cvsMU(){
    obj[2].posX = 300;
}
cvs.addEventListener('mousedown',cvsMD);
function cvsMD(){
    obj[2].posX = 0;
}

