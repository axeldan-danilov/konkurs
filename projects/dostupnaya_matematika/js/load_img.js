alert('Приветствуем тебя, дорогой друг! Предлагаем тебе решить 6 заданий по геометрии. После ответов на все вопросы ты сможешь ознакомиться с результатами. ');
let cvs = document.getElementById("canvas");
let ctx = cvs.getContext("2d");
let count = 3;
let img1 = document.getElementById("bl1");
let img2 = document.getElementById("bl2");
let b = 0;
let sum = 0;

document.getElementById("can2").innerHTML='</br></br></br></br></br></br></br></br>'+'ЗАДАНИЕ:'+b+' ' +'</br></br></br>ИЗ 6';
//cоздаем обьект
let obj = [];

img1.style.display = 'none';
img2.style.display = 'none';

creat_obj(1);
obj[1].x = 0;
obj[1].y = 100;
obj[1].vopros = 'Что лежит в основании конуса?    1. Квадрат    2. Овал    3. Круг';
obj[1].otvet = 3;
creat_obj(2);
obj[2].x = obj[1].x + 200;
obj[2].y = obj[1].y;
obj[2].vopros = 'Вращением какой геометрической фигуры может быть получен цилиндр?    1. Треугольник    2. Круг    3. Квадрат';
obj[2].otvet = 3;
creat_obj(3);
obj[3].x = obj[2].x + 200;
obj[3].y = obj[1].y;
obj[3].vopros = 'Сколько общих точек может иметь сфера и прямая, проходящая сквозь неё?    1. Одну    2. Две    3. Ни одной';
obj[3].otvet = 2;
creat_obj(4);
obj[4].x = obj[3].x + 200;
obj[4].y = obj[1].y;
obj[4].vopros = 'Сколько ребер у куба?    1. 12    2. 8    3. 6';
obj[4].otvet = 1;
creat_obj(5);
obj[5].y = obj[1].y + 200;
creat_obj(6);
obj[6].x = obj[5].x + 200;
obj[6].y = obj[2].y + 200;
obj[6].vopros = 'Площадь боковой поверхности призмы:    1. S=2πr    2. S=2πр    3. S=рh';
obj[6].otvet = 3;
creat_obj(7);
obj[7].x = obj[6].x + 200;
obj[7].y = obj[3].y + 200;
obj[7].vopros = 'Найдите площадь поверхности треугольной пирамиды, каждое ребро которой равно 12 см.   1. 144   2. 144√3    3. 48';
obj[7].otvet = 2;


function creat_obj(i){
    obj[i] = new move1();
    obj[i].img.onload = function(){
        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,200,200);
        count++;
    }
    obj[i].img.onerror = function(){
        obj[i].img.src = 'img/1.png';
        count = 1;
    }
    obj[i].img.src = 'img/' + i +'.png';
}

function drow(){
    ctx.clearRect(0,0,cvs.width,cvs.height); 
    for(let i=1;i<=7;i++){
        //obj[i].f_move();
        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,200,200);
    }
    f_ball();
    requestAnimationFrame(drow);
}

drow();


cvs.addEventListener('mousedown',cvs_MD);//создаем слушатель при нажатии на холст
function cvs_MD(){
    for(let i=1;i<=7;i++){//перебираем все объекты, начиная с последнего 
        //если кусор мыши находится над объектом
        if ((obj[i].x < event.clientX) && (obj[i].x+200 > event.clientX) && (obj[i].y < event.clientY) && (obj[i].y+200 > event.clientY)){
            //меняем свойства объекта
            if (!obj[i].najatie){
                obj[i].najatie= true;
                let a = parseInt(prompt(obj[i].vopros, ));
                otveti(i,a);
                break;//если применяем нажатие мыши только для одного объекта, то необходимо выйти из цикла
            } else {
                alert( 'Вы уже ответили');
            }

            
        }
    }    
}

function otveti(i,a){
    if (a==obj[i].otvet) {
        img2.style.display = '';
        img1.style.display = 'none';
        obj[i].n=1;
        b++;
        document.getElementById("can2").innerHTML='</br></br></br></br></br></br></br></br>'+'ЗАДАНИЕ:'+b+' ' +'</br></br></br>ИЗ 6';
    } else {
        img1.style.display = '';
        img2.style.display = 'none';
        b++;
        document.getElementById("can2").innerHTML='</br></br></br></br></br></br></br></br>'+'ЗАДАНИЕ:'+b+' ' +'</br></br></br>ИЗ 6';
    }         
    if (b>=6) {
        final();
        
    }
}
function  f_ball(){
    //вывести текст баллов тип максимальное количество баллов =6, набрано 4
}

function final(){
    
        for(let i = 1; i < 8; i++) {
            sum = sum + obj[i].n;
        }
        alert ('Количество правильных ответов' + '  ' + sum);
}
