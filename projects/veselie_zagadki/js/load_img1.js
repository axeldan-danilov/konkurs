let cvs = document.getElementById("canvas");
let ctx = cvs.getContext("2d");
let count = 12;
//cоздаем обьект
let img1 = document.getElementById("block1");
let img2 = document.getElementById("block2");
let vopros = 1;
document.getElementById("can2").innerHTML='</br>'+'ЗАДАНИЕ:'+vopros+' ' +'</br>ИЗ 12';
let obj = [];
let txt = ' ';
let bali = 0;
f_hol();


block1.hidden=true;
block2.hidden=true;

creat_obj(1);
obj[1].x = 0;
obj[1].vopros=9;
creat_obj(2);
obj[2].x = obj[1].x + 200;
obj[2].vopros=1;
creat_obj(3);
obj[3].x = obj[2].x + 200;
obj[3].vopros=2;
creat_obj(4);
obj[4].x = obj[3].x + 200;
obj[4].vopros=11;
creat_obj(5);
obj[5].y = obj[1].y + 200;
obj[5].vopros=5;
creat_obj(6);
obj[6].x = obj[5].x + 200;
obj[6].y = obj[2].y + 200;
obj[6].vopros=3;
creat_obj(7);
obj[7].x = obj[6].x + 200;
obj[7].y = obj[3].y + 200;
obj[7].vopros=4;
creat_obj(8);
obj[8].x = obj[7].x + 200;
obj[8].y = obj[4].y + 200;
obj[8].vopros=10;
creat_obj(9);
obj[9].y = obj[5].y + 200;
obj[9].vopros=7;
creat_obj(10);
obj[10].x = obj[9].x + 200;
obj[10].y = obj[6].y + 200;
obj[10].vopros=12;
creat_obj(11);
obj[11].x = obj[10].x + 200;
obj[11].y = obj[7].y + 200;
obj[11].vopros=8;
creat_obj(12);
obj[12].x = obj[11].x + 200;
obj[12].y = obj[8].y + 200;
obj[12].vopros=6;



function creat_obj(i){
    obj[i] = new move1();
    obj[i].img.onload = function(){
        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,200,200);
    }
    obj[i].img.onerror = function(){
        obj[i].img.src = 'img/1.jpg';
    }
    obj[i].img.src = 'img/' + i +'.jpg';
}


cvs.addEventListener('mousedown',cvs_MD);//создаем слушатель при нажатии на холст
function cvs_MD(){
 console.log(event.clientX);
    for(i=1;i<=count;i++){//перебираем все объекты, начиная с последнего 
        //если кусор мыши находится над объектом
        if ((obj[i].x+10 < event.clientX) && (obj[i].x+180 > event.clientX) && (obj[i].y+10 < event.clientY) && (obj[i].y+180 > event.clientY)){
            //меняем свойства объекта
            if (obj[i].vopros==vopros){
                f_yes();
            } else{
                f_no();  
            }
            break;//если применяем нажатие мыши только для одного объекта, то необходимо выйти из цикла
        }    
     }
}    

block1.addEventListener('mousedown',block2_MD);//создаем слушатель при нажатии на холст
block2.addEventListener('mousedown',block2_MD);//создаем слушатель при нажатии на холст
function block2_MD(){
 block1.hidden=true;
 block2.hidden=true;
}    



function f_yes(){
block1.hidden=true;
block2.hidden=false;
//document.getElementById("block2").style.width=2800;
bali++;
vopros++;
f_hol();
document.getElementById("can2").innerHTML='</br>'+'ЗАДАНИЕ:'+vopros+' ' +'</br>ИЗ 12';

}

function f_no(){
        block1.hidden=false;
        block2.hidden=true;  
bali-= 0.5;        
}
function drow(){
    ctx.clearRect(0,0,cvs.width,cvs.height); 
    for(let i=1;i<=count;i++){
        //console.log(i+';'+obj[i].img.width+';'+obj[i].img.height)

        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,200,200);
    }  
    requestAnimationFrame(drow);
}

drow();

function f_vopros(){
    ctx.font = "25px Arial";
    ctx.fillStyle = 'black';//цвет заливки
    ctx.textAlign = 'center';//выравнивание
    ctx.fillText (txt, 950, 300);
}

function f_hol(){
    let n=12;

    switch(vopros){
        case 1: txt = 'Что выше леса, краше света, без огня горит?';
                break;
        case 2: txt = 'В жаркий день самой желанной бывает.';
                break;        
        case 3: txt = 'На окошке - ёжик ни головы, ни ножек.';
                break;  
        case 4: txt = 'Мороз коснулся светлых вод и навёл хрустальный ...';
                break;  
        case 5: txt = 'Циферки в кружочек встали – время наше посчитали.';
                break;  
        case 6: txt = 'Огромная кошка, вся шубка — в полосках.';
                break;  
        case 7: txt = 'В шкурке желтой, кислый он, называется …';
                break;  
        case 8: txt = 'Над домами у дорожки висит кусок лепешки.';
                break;  
        case 9: txt = 'Серое пальто. Нос - долото.';
                break;  
        case 10: txt = 'Чудо-птица, алый хвост, прилетела в стаю звезд.';
                break;  
        case 11: txt = 'Ходит по лесу Портной cто иголок за спиной.';
                break;  
        case 12: txt = 'Серебреное Озерцо в Озерце моё лицо.';
                break;  
        case 13: alert ('Молодец, ты выполнил все задания ♥ Ты набрал ' + bali + ' баллов из 12');
    }
       console.log(txt);
       document.getElementById('pole_text').innerHTML = txt;

    
     
        
}