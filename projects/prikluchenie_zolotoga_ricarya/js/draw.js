let cvs = document.getElementById("canvas");
let ctx = cvs.getContext("2d");
let last_time1 = Date.now();
let obj = [];
creat_obj1(0,'img/херой_бегает.png');
function creat_obj1(i,img)
{
 obj[i] = new sprite1(cvs,img); 
 obj[i].img.onload = function()
     {//если фото загрузилось
     }
 obj[i].img.onerror = function()
     {//если не загрузилось
     obj[i].img.src = 'img/херой_бегает.png';
     }
}
function drow()
{ //повторяющаяся функция
 if (Date.now() > (last_time1))
     {
     last_time1 = Date.now();
     ctx.clearRect(0,0,cvs.width,cvs.height);
     obj[0].f_anim(100,100);
     } 
 requestAnimationFrame(drow); //перезапускаем функцию
}
drow();