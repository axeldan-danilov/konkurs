let cvs = document.getElementById("canvas");
let ctx = cvs.getContext("2d");
let svin= 1;
let count = 20;
let count1 = 5;//кол-восердец
//cоздаем обьект
let obj = [];
let M_down = false; 
let lvl=1;
let str=prompt("Введите номер уровня, который хотите пройти",0);
lvl=parseInt(str);
f_lvl();

document.getElementById("block4").innerHTML='</br>'+'Уровень:'+'</br>'+lvl+' '+'из 3';


block1.hidden=true;
block2.hidden=true;

creat_obj(21, 'img/21.png');
obj[21].x=620;
obj[21].y=350;
for (let i=22;i<=26;i++){
   //creat_obj(i); 
   //obj[i].x=(i-22)*40;
   // obj[i].y=0; 
}



for(let i=1;i<=count;i++){
    creat_obj(i, 'img/' + (1+(i-1)*k) +'.png');
    console.log(i+';'+(1+(i-1)*k));
    obj[i].x = Math.random()*500+70;
    obj[i].y = Math.random()*300+70;
}

function creat_obj(i, img){
    obj[i] = new move1();
    obj[i].img.onload = function(){
        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,70,70);
    }
    obj[i].img.onerror = function(){
        obj[i].img.src = 'img/1.png';
    }
    obj[i].img.src =img;
}

function drow(){  
    ctx.clearRect(0,0,cvs.width,cvs.height); 

    ctx.beginPath();//начинаем рисовать круг
    ctx.lineWidth="1";
        ctx.strokeStyle="blue";
        ctx.fillStyle = "rgba(100,150,185,0.5)";
        ctx.rect(0,0,800,600);
        ctx.fill();
    ctx.stroke();//заканчиваем рисовать
console.log(M_down);
    for(i=1;i<=count;i++){
       ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,70,70); 
    }
    ctx.drawImage(obj[21].img,obj[21].x,obj[21].y,180,250);
    //нужно вывести спомощью цикла все сердца 
    //ctx.drawImage(obj[22].img,obj[22].x,obj[22].y,30,30); 
    requestAnimationFrame(drow);
}

drow();


//нажали и не отпускаем левую кнопку мыши
cvs.addEventListener('mousedown',cvs_MD);
function cvs_MD(){
    for (i=1;i<=count;i++){
        if ((obj[i].x < event.clientX) && (obj[i].x+70 > event.clientX) && (obj[i].y < event.clientY) && (obj[i].y+70 > event.clientY)){
            svin=i;
            break;
        }   
    }
    
    M_down = true;
    console.log(M_down);
    
}

//отпустили левую кнопку мыши
cvs.addEventListener('mouseup',cvs_MU);
function cvs_MU(){
    M_down = false;
    if ((obj[21].x < event.clientX) && (obj[21].x+189 > event.clientX) && (obj[21].y < event.clientY) && (obj[21].y+250 > event.clientY)){
        if (svin==1){
            for (i=1;i<=count;i++){
                obj[i]=obj[i+1];
            }
            block1.hidden = false;
            block2.hidden = true;
            count--;
            if (count==0){
                alert ("Молодец, ты помог всем свинкам попасть домой. Теперь скорее переходи на следующий уровень. Скорее обновляй страницу и выбирай уровень.");
            }
        }else{
            obj[svin].x=600+svin*5;
            obj[svin].y=200-svin*5;
            block2.hidden = false;
            block1.hidden = true;
        }
   
       //break;
    }  
}

//двигаем курсор мыши
cvs.addEventListener('mousemove',cvs_MM);
function cvs_MM(){
    if (M_down){
        obj[svin].x = event.clientX;
        obj[svin].y = event.clientY;
    }     
}

function f_lvl(){
     switch (lvl){
        case 1:
            k=1;
            count=20;
            break;
        case 2:
            k=2;
            count=10;
            break;        
        case 3:
            k=3;
            count=7;
            break;  
        default:
            k=3;
            count=7;
    } 
}
