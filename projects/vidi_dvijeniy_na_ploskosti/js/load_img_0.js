let cvs = document.getElementById("canvas");
let ctx = cvs.getContext("2d");
let obj = [];
let lvl=1;
let s=0;
alert('Здравствуй, дорогой друг! Тебе будут предложены тестовые вопросы по теме "Виды движений на плоскости". Необходимо выбрать правильный вариант ответа. За каждый правильный ответ тебе начисляется 1 балл. В случае ошибки отнимается 0,5 балла. Удачи!');
level1(lvl, true, false, false);
function level1 (i, o1, o2, o3){
    if (i==1) {
        creat_obj(4, 400,400);
        obj[4].x = 400;
        obj[4].y = 100;
        creat_obj(1,300,110 );
        obj[1].x = 50;
        obj[1].y = 600;
        obj[1].w = 300;
        obj[1].h = 110;
        obj[1].otvet = o1;
        creat_obj(2,300,110);
        obj[2].x = 400;
        obj[2].y = 600;
        obj[2].w = 300;
        obj[2].h = 110;
        obj[2].otvet = o2;
        creat_obj(3,300,110);
        obj[3].x = 750;
        obj[3].y = 600;
        obj[3].w = 300;
        obj[3].h = 110;
        obj[3].otvet = o3;
    } else {
        ctx.clearRect(0,0,cvs.width,cvs.height);

        obj[4].img.src = 'img/' + (4+4*(i-1)) +'.png';
        obj[4].x = 400;
        obj[4].y = 100;
            
        obj[1].x = 50;
        obj[1].y = 600;
        obj[1].w = 300;
        obj[1].h = 100;
        obj[1].img.src = 'img/' + (1+4*(i-1)) +'.png';
        obj[1].otvet = o1;
        
        obj[2].x = 400;
        obj[2].y = 600;
        obj[2].w = 300;
        obj[2].h = 100;
        obj[2].img.src = 'img/' + (2+4*(i-1)) +'.png';
        obj[2].otvet = o2;
        
        obj[3].x = 750;
        obj[3].y = 600;
        obj[3].w = 300;
        obj[3].h = 100;
        obj[3].img.src = 'img/' + (3+4*(i-1)) +'.png';
        obj[3].otvet = o3;
    }    
}

function creat_obj(i,w,h){
    obj[i] = new move1();
    obj[i].img.onload = function(){
        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,w,h);
    }
    obj[i].img.onerror = function(){
        obj[i].img.src = 'img/80.png';
    }
    obj[i].img.src = 'img/' + i +'.png';
}



function drow(){
    ctx.clearRect(0,0,cvs.width,cvs.height); 
    console.log('hgjh');
    for(let i=1;i<=4;i++){
        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,obj[i].w,obj[i].h);
    }  

    //f_menu();
    //requestAnimationFrame(drow);
}

//drow();
cvs.addEventListener('mousedown',cvs_MD);//создаем слушатель при нажатии на холст
function cvs_MD(){
    for(i=3;i>=1;i--){//перебираем все объекты, начиная с последнего 
        //если кусор мыши находится над объектом
        if ((obj[i].x < event.clientX) && (obj[i].x+obj[i].w > event.clientX) && (obj[i].y < event.clientY) && (obj[i].y+obj[i].h> event.clientY)){
            //меняем свойства объекта
            console.log(obj[i].img.src);
            if (obj[i].otvet) {
                //сделать проверку завершения всех уровней lvl
                lvl++;
                s++;
                creat_lvl(lvl); 
            } else {
                s-=0.5;
                alert('подумай еще!');

            }    
            break;//если применяем нажатие мыши только для одного объекта, то необходимо выйти из цикла
           
        }
    }    
}

function creat_lvl(k) {
    switch(k) {
        case 2: level1(k, true, false, false);
        break;
        case 3: level1(k, false, false, true);
        break;
        case 4: level1(k, false, true, false);
        break;
        case 5: level1(k, false, true, false);
        break;
        case 6: ctx.clearRect(0,0,cvs.width,cvs.height); 
           creat_obj(21, 500, 300);
           obj[21].x = 350;
           obj[21].y = 400;

        (f_menu());
        break;
    }
}

function f_menu(){
ctx.font = "italic 30pt Arial";
ctx.fillStyle = 'red';//цвет заливки
ctx.textAlign = 'center';//выравнивание

ctx.fillText ('Ваш результат: '+ s+"/5", 600, 300);

}
 