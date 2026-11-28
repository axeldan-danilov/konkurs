let cvs = document.getElementById("canvas");
let ctx = cvs.getContext("2d");
let count = 3;
let n = 1;
let v = {
    1:3,
    2:1,
    3:2,
    4:2,
    5:1,
}
alert ('Здравствуйте, Дорогие друзья! Это игра "Кто хочет стать программистом?" Вашему вниманию предоставляется 5 вопросов по теме "Устройство компьютера".За каждый правильный ответ тебе начисляется 2 балла. Желаем правильно ответить на все вопросы и стать настоящим знатоком информатики.')
document.getElementById("block3").innerHTML='Уровень:'+n+' '+'из 5'; //выводим номер уровня на экран  
//cоздаем обьект
let obj = [];
creat_obj(1,cvs.width,cvs.height);
obj[1].x = 0;
obj[1].y = 0;


block2.hidden = true; 
block1.hidden = true;
block2.addEventListener('click', block2click);
function block2click (){
    block2.hidden = true;
block1.hidden = true;
}
block1.addEventListener('click', block1click);
function block1click (){
    n++;
    document.getElementById("block3").innerHTML='Уровень:'+n+' '+'из 5'; //меняем номер уровня
    block1.hidden = true;
block2.hidden = true;
}


function f_lvl (t1,t2,t3,t4,t5){ //задаем вопросы
    f_rect(t1,150,350,250,70);
    f_rect(t2,600,350,250,70);
    f_rect(t3,150,450,250,70);
    f_rect(t4,600,450,250,70);
    f_rect(t5,400,180,550,70);
}
function f_lvl_case (n){
    switch(n){
        case 1:f_lvl ('Мышь','Процессор','Клавиатура','Дисковод','Мозг и сердце любой вычислительной машины');
        break;
        case 2:f_lvl ('Кодирование','Декодирование','Демонтирование','Монтирование','Процесс представления информации в виде кода');
        break;
        case 3:f_lvl ('Диск CD','Тринкета','Дискета','Жесткий диск','Гибкий магнитный диск');
        break;
        case 4:f_lvl ('Быстрое','Гибкое','Запоминающее','Жесткое','Устройство, реализующее компьютерную память');
        break;
        case 5:f_lvl ('Мышь','Курсор','Клавиатура','Принтер','Устройство для быстрого перемещения по экрану');
        break;
        case 6:alert ('Молодец! Ты справился со всеми вопросами и получаешь 10 баллов!');
        break;
    }
    
}
 
function creat_obj(i,w,h){
    obj[i] = new move1(cvs);
    obj[i].img.onload = function(){
        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,w,h);
        count++;
    }
    obj[i].img.onerror = function(){
        obj[i].img.src = 'img/' + i + '.jpeg';
    }
    obj[i].img.src = 'img/' + i +'.jpg';
}

function drow(){
    ctx.clearRect(0,0,cvs.width,cvs.height); 
    ctx.drawImage(obj[1].img,obj[1].x,obj[1].y,cvs.width,cvs.height);
    f_lvl_case (n);
    console.log (n);
    
    requestAnimationFrame(drow);
}

drow();

function f_rect(txt,x,y,w,h){ 
    ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.fillStyle='white';
        ctx.fillRect(x-(w/2),y,w,h);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = 'red';//цвет обводки
ctx.font = '25px Arial' ;
ctx.globalAlpha = 1;
ctx.fillStyle = 'red';//цвет заливки

ctx.textAlign = 'center';//выравнивание
ctx.fillText (txt, x,y+20);
     
    } 

cvs.addEventListener('click',cvs_click); //ответы на вопросы
function cvs_click(){
    

    if ((150 < event.clientX) && (400 > event.clientX) && (350 < event.clientY) && (420 > event.clientY)){
        console.log('1');
        if (v[n]==1){
            console.log('yes');
           block2.hidden = true;
           block1.hidden = false;

        }
        
        else {
            console.log('no');
            block2.hidden = false;
            block1.hidden = true;
        }
    }
    if ((150 < event.clientX) && (400 > event.clientX) && (450 < event.clientY) && (520 > event.clientY)){
        console.log('2');
        if (v[n]==2){
            console.log('yes');
            block2.hidden = true;
            block1.hidden = false;
        }
        else {
            console.log('no');
            block2.hidden = false;
            block1.hidden = true;
        }
    }
    if ((600 < event.clientX) && (750 > event.clientX) && (350 < event.clientY) && (420 > event.clientY)){
        console.log('3');
        if (v[n]==3){
            console.log('yes');
            block2.hidden = true;
            block1.hidden = false;
        }
        else {
            console.log('no');
            block2.hidden = false;
            block1.hidden = true;
        }
    }

    if ((600 < event.clientX) && (750 > event.clientX) && (450 < event.clientY) && (520 > event.clientY)){
        console.log('2');
        if (v[n]==4){
            console.log('yes');
            block2.hidden = true;
            block1.hidden = false;
        }
        else {
            console.log('no');
            block2.hidden = false;
            block1.hidden = true;
        }
    }
} 