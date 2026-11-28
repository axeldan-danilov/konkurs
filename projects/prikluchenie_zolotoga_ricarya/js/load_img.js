let cvs = document.getElementById("canvas");
let xc=1; //уровень
let hp=10; //жизни
var name=prompt("Введите ваше имя");
document.getElementById("block1").innerHTML='</br></br>' //изображение доски
document.getElementById("block2").innerHTML; //изображение с жизнями и уровнем
document.getElementById("block3").innerHTML='Уровень:'+xc+' '+'из 5'; //уровень
document.getElementById("block4").innerHTML=hp; //жизни
document.getElementById("block5").innerHTML='Здравствуй, золотой рыцарь '+name+'! Наконец я нашёл тебя! Меня зовут Шмерлин, я волшебник и советник Светлуса Добрейшего, короля этой прекрасной долины. В нашей долине случилась ужасная беда и помочь нам в силах только ты... На нашу долину напал рыцарь тьмы, Злодиус Беспощадный. Он задумал захватить власть в нашей долине. Темной ночью он вторгся в замок и похитил единственную дочь Светлуса, Нежнятину Добрейшую. Наш король стар и слаб и вскоре Нежнятина должна была взойти на престол долины, но Злодиус задумал погубить ее, заполучить престол и погрузить долину в вечную тьму, обрекая жителей на страдания! Золотой рыцарь, только ты обладаешь достаточной силой, чтобы его одолеть...Но будь осторожен, Злодиус умён, хитер и коварен! Он направил своих злобных орков разорять нашу долину. Орки уважают ум и одолеть их ты сможешь только верно ответив на их задачи. Поберегись, орки свирепеют, когда кто-то не может решить их задачки и сразу же атакуют, а некоторые из них могут внезапно уменьшаться, уклоняясь от ударов. Золотой рыцарь, собери все свои силы и знания и направляйся в путь. Пожалуйста, спаси Нежнятину и победи Злодиуса Беспощадного, не дай ему погубить нас и нашу долину! '; //текст на доске
let score=0; //счет
let ctx = cvs.getContext("2d");
let count = 3;
let last_time1 = Date.now();
let last_time2 = last_time1;
//cоздаем обьект
let obj = [];
let gotovnost=false;
let pause = false;
creat_obj(1);
obj[1].x = 0;
obj[1].y = 0;
creat_obj(2);
obj[2].x = obj[1].x+cvs.width;
obj[2].y = 0;
creat_obj(3);
obj[3].x = obj[2].x+cvs.width;
obj[3].y = 0;
creat_obj1(4,'img/херой_бегает.png');

function creat_obj(i){ //функция создания объекта
    obj[i] = new move1();
    obj[i].img.onload = function(){
        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,cvs.width,cvs.height);
        count++;
    }
    obj[i].img.onerror = function(){
        obj[i].img.src = 'img/1.png';
        count = 1;
    }
    obj[i].img.src = 'img/1.png';
}

function creat_obj1(i,img) //функция создания объекта с расширение sprite1
{
 obj[i] = new sprite1(cvs,img); 
 obj[i].img.onload = function()
     {//если фото загрузилось
        obj[i].f_anim (200,);
     }
 obj[i].img.onerror = function()
     {//если не загрузилось
     obj[i].img.src = 'img/херой_бегает.png';
     }
}

creat_obj2(5,'img/троль_идет.png');
obj[5].x= 1700;
obj[5].y=160;
creat_obj2(6,'img/орк_1_идет.png');
obj[6].x= 3400;
obj[6].y=170;
creat_obj2(7,'img/троль2_идет.png');
obj[7].x= 5100;
obj[7].y=160;  
creat_obj2(8,'img/орк_идет_2.png');
obj[8].x= 6800;
obj[8].y=160;  
creat_obj2(9,'img/троль3_идет.png');
obj[9].x= 8500; 
obj[9].y=160;
creat_obj2(10,'img/волшебник_стоит.png');
obj[10].x= 340; 
obj[10].y=215;
creat_obj2(11,'img/злодей.png');
obj[11].x= 10200; 
obj[11].y=170;
creat_obj2(12,'img/тупая_деффка.png');
obj[12].x= 10400; 
obj[12].y=130;
function creat_obj2(i,img) //создание объекта с раширением sprite2
{
 obj[i] = new move2(cvs,img); 
 obj[i].img.onload = function()
     {//если фото загрузилось
        obj[i].f_anim (obj[i].x,obj[i].y);
     }
 obj[i].img.onerror = function()
     {//если не загрузилось
     obj[i].img.src = 'img/херой_бегает.png';
     }
}
var audio = new Audio('audio/1.mp3'); // Создаём новый элемент Audio
var a = new Array ();  //вопросы первой твари
 a[1]='2+2';
 a[2]='10-3';
 a[3]='15-9';
 a[4]='2+36';
 a[5]='17+18';
 var b = new Array (); // вопросы второй твари
 b[1]='x+10=26+5x';
 b[2]='10-x+2x=15';
 b[3]='10x+5=5/2';
 b[4]='(x/7)=12';
 b[5]='15x=45';
 var c = new Array (); //вопросы третьей твари
 c[1]='Hаздел математики, изучающий пространственные структуры и отношения, а также их обобщения';
 c[2]='Раздел математики, который можно нестрого охарактеризовать как обобщение и расширение арифметики';
 c[3]='Раздел математики, изучающий числа, их отношения и свойства.';
 c[4]='Раздел евклидовой геометрии, изучающий двумерные (одноплоскостные) фигуры, то есть фигуры, которые можно расположить в пределах одной плоскости: треугольники, окружности, параллелограммы и т.д';
 c[5]='Наука о количественных отношениях и пространственных формах действительного мира.';
 var d = new Array (); //вопросы четвертой твари
 d[1]='Что помогает найти эта формула? S=(a*h)/2';
 d[2]='Что помогает найти эта формула? S=(d1*d2)/2';
 d[3]='Что помогает найти эта формула? S=((a+b)*h)/2';
 d[4]='Что помогает найти эта формула? S=a*h';
 d[5]='Что помогает найти эта формула? S=a*b';
 var f = new Array (); //вопросы пятой твари
 f[1]='Дать строгое определение этого понятия совсем непросто. Это слово имеет латинское происхождение, означающее «лен, льняная нить, шнур, веревка». Назовите это слово в том значении, в котором мы используем его сейчас?';
 f[2]='В эпоху раздробленности Руси не было единой системы мер. В ХV и XVI веках происходит объединение русских земель вокруг Москвы. С возникновением и ростом общегосударственной торговли и с установлением для казны сборов со всего населения объединенной страны встает вопрос о единой системе мер для всего государства. При каком царе впервые русские меры (верста, сажень, аршин и т.д.) были определены в соответствующую систему?';
 f[3]='Впервые придумано это число вавилонянами примерно две тысячи лет тому назад. Но они применяли это число лишь для обозначения пропущенных разрядов. Индейцы называли его «сунья», арабские математики «сифр». Как называем мы его сейчас?';
 f[4]='Натуральное число называют простым, если оно имеет только два делителя: единицу и само это число. Натуральное число называют составным, если оно имеет более двух делителей. Как называется число, равное сумме всех его делителей?';
 f[5]='Первые единицы длины как в России, так и в других странах были связаны с размерами частей тела человека. Таковы сажень, локоть, пядь. В Англии и США до сих пор используется фут, дюйм и даже ярд – единица длины, появившаяся почти 900 лет назад. Какая мера длины наименьшая?';
 var boss = new Array (); //вопросы босса
 boss[1]='Вероятность того, что шариковая ручка пишет плохо равна 0,1. Покупатель в магазине выбирает одну такую ручку. Найдите вероятность чтого что ручка пишет хорошо(ответ дайте в виде десятичной дроби)';
 boss[2]='Вероятность того, что шариковая ручка пишет плохо равна 0,2. Покупатель в магазине выбирает пять таких ручек. Найдите вероятность чтого что две такие ручки пишут хорошо(ответ дайте в виде десятичной дроби)';
 boss[3]='Участники жеребьевки тянут из ящика жетоны с номерами от одного до ста, какова вероятность того что три участника подряд вытянут числа идущие подряд?(ответ дайте в виде десятичной дроби)';
 boss[4]='Петя подкинул три монеты, какова вероятность того что они упали одной стороной?(ответ дайте в виде десятичной дроби)';
 boss[5]='Вы кинули 4 кости, какого вероятность что на всех выпадет 6 (ответьте в виде обыкновенной дроби)';
 var a_o = new Array (); // ответы на вопросы первой твари
 a_o[1]='4';
 a_o[2]='7';
 a_o[3]='6';
 a_o[4]='38';
 a_o[5]='35';
 var b_o = new Array (); // ответы на вопросы второй твари
 b_o[1]='6';
 b_o[2]='5';
 b_o[3]='3/4';
 b_o[4]='84';
 b_o[5]='3';
 var p_o = new Array (); // ответы на вопросы третьей твари
 p_o[1]='Геометрия';
 p_o[2]='Алгебра';
 p_o[3]='Арифметика';
 p_o[4]='Планиметрия';
 p_o[5]='Математика';
 var d_o = new Array (); // ответы на вопросы четвертой твари
 d_o[1]='Треугольник';
 d_o[2]='Ромб';
 d_o[3]='Трапеция';
 d_o[4]='Параллелограмм';
 d_o[5]='Прямоугольник';
 var f_o = new Array (); // ответы на вопросы пятой твари
 f_o[1]='Линия';
 f_o[2]='Петр 1';
 f_o[3]='0';
 f_o[4]='Совершенным';
 f_o[5]='Локоть';
 var boss_o = new Array (); // ответы на вопросы босса
 boss_o[1]='0,9';
 boss_o[2]='0,64';
 boss_o[3]='0,000001';
 boss_o[4]='0,125';
 boss_o[5]='1/1296';
let z=Math.trunc(Math.random()*5+1); //создание случайного числа от 1 до 5 для выбора одного из вопросов
let z1=Math.trunc(Math.random()*5+1);
let z2=Math.trunc(Math.random()*5+1);
let z3=Math.trunc(Math.random()*5+1);
let z4=Math.trunc(Math.random()*5+1);
let z5=Math.trunc(Math.random()*5+1);
let a_a; //Ответ введеный пользователем
let win=false;
function drow(){ //отрисовка
    if (Date.now()>last_time1+20) {
        audio.play();
        last_time1=Date.now();
    ctx.clearRect(0,0,cvs.width,cvs.height); 
    for(let i=1;i<=3;i++){
        
       if (!pause){ obj[i].f_move();} //остановка фона при паузе
        
        ctx.drawImage(obj[i].img,obj[i].x,obj[i].y,obj[i].img.width*(cvs.height / obj[1].img.height),cvs.height);
    }
    if (Date.now()>last_time2) {
        last_time2=Date.now();
        obj[4].f_anim(200, 200); //герой анимируется не меняя координат при помощи спрайт анимации
        }      
        obj[5].f_anim(obj[5].x, obj[5].y);
        obj[10].f_anim(obj[10].x, obj[10].y);
        if (obj[5].x==1700) 
        {   obj[4].img.src = 'img/герой_стоит.png';
            pause=true
            if (gotovnost){ //если игрок кликает мышкой переменная готовность переключается и игра начинается
                pause=false;
                obj[4].img.src = 'img/херой_бегает.png';
                obj[10].select_anim=1;             
                obj[10].img.src = 'img/волшебник.png';
            }
            }
        if (!pause){
        obj[5].f_move(); //при отключении паузы герой и волшебник начинают движение
        obj[10].f_move();
        }
        
        if (obj[5].x==305){
            obj[4].select_anim=0;//переключение анимации в режим 0 (бесконечное повторение анимации)
            obj[4].img.src = 'img/герой_стоит.png';
            obj[5].img.src = 'img/троль1_стоит.png';
            document.getElementById("block5").innerHTML=a[z]; //обновление нижнего текста на текст одного из заданных вопросов
        }
        if (obj[5].x==300) 
        {
            pause=true
            if (gotovnost) {//после клика игроку предлагает ввести ответ на вопрос
            var a_a=prompt("Введите ответ на задание");
            if (a_a==a_o[z]){//если ответ верен то герой атакует его с помощью режима анимации два (воспроизведение полной анимации и после этого возвращение к определенному кадру откуда и будет производится анимация)
                pause=!pause;
                gotovnost=!gotovnost;
                obj[4].select_anim=2;
                obj[4].img.src = 'img/герой_атака.png';
                obj[5].select_anim=1; //переключение анимации троля в режим 1 (одиночное воспроизведение анимации с замиранием на последнем кадре)
                obj[5].img.src = 'img/троль1_умер.png';
                xc++; //увеличение счетчика уровня
                score++; //увеличение итогового счет
                document.getElementById("block3").innerHTML='Уровень:'+xc+' '+'из 5'; //обновление блока с счетчиком уровня
            }
            else {
                pause=!pause;
                gotovnost=!gotovnost;
                obj[4].select_anim=0;
                obj[4].img.src = 'img/херой_бегает.png';
                obj[5].select_anim=2;
                obj[5].img.src = 'img/троль_1_атака.png';
                xc++;
                hp=hp-1; //уменьшение жизни
                document.getElementById("block4").innerHTML=hp; //обновление блока с хп
                document.getElementById("block3").innerHTML='Уровень:'+xc+' '+'из 5';
            }
        }
        }
        obj[6].f_anim(obj[6].x, obj[6].y);
        if (!pause){
            obj[6].f_move();}
            if (obj[6].x==305){
                obj[4].select_anim=0;
                obj[4].img.src = 'img/герой_стоит.png';
                obj[6].img.src = 'img/орк1_стоит.png';
                console.log(obj[6].y);
                document.getElementById("block5").innerHTML=b[z1];

            }
            if (obj[6].x==300) 
            {
                pause=true
                if (gotovnost) {
                var a_a=prompt("Введите ответ на задание");
                if (a_a==b_o[z1]){
                    pause=!pause;
                    gotovnost=!gotovnost;
                    obj[4].select_anim=2;
                    obj[4].img.src = 'img/герой_атака.png';
                    obj[6].select_anim=1;
                    obj[6].img.src = 'img/орк1_умер.png';
                    score++;
                    xc++;
                    document.getElementById("block3").innerHTML='Уровень:'+xc+' '+'из 5';
                } else {
                    pause=!pause;
                    gotovnost=!gotovnost;
                    obj[4].select_anim=0;
                    obj[4].img.src = 'img/херой_бегает.png';
                    obj[6].select_anim=2;
                    obj[6].img.src = 'img/орк_1_атака.png';
                    xc++;
                    hp=hp-1;
                    document.getElementById("block4").innerHTML=hp;
                    document.getElementById("block3").innerHTML='Уровень:'+xc+' '+'из 5';
                } 
                
            }
            }
                   
            
            obj[7].f_anim(obj[7].x, obj[7].y);
            if (!pause){
            obj[7].f_move();}
            if (obj[7].x==305){
                obj[4].select_anim=0;
                obj[4].img.src = 'img/герой_стоит.png';
                obj[7].img.src = 'img/троль2_стоит.png';
                document.getElementById("block5").innerHTML=c[z2];
                
            }
            if (obj[7].x==300) 
            {
                pause=true
                if (gotovnost) {
                var a_a=prompt("Введите ответ на задание");
                if (a_a==p_o[z2]){
                    pause=!pause;
                    gotovnost=!gotovnost;
                    obj[4].select_anim=2;
                    obj[4].img.src = 'img/герой_атака.png';
                    obj[7].select_anim=1;
                    obj[7].img.src = 'img/троль2_умер.png';
                    xc++;
                    score++;
                    document.getElementById("block3").innerHTML='Уровень:'+xc+' '+'из 5';
                } else {
                    pause=!pause;
                    gotovnost=!gotovnost;
                    obj[4].select_anim=0;
                    obj[4].img.src = 'img/херой_бегает.png';
                    obj[7].select_anim=2;
                    obj[7].img.src = 'img/троль_2_атака.png';
                    xc++;
                    hp=hp-1;
                    document.getElementById("block4").innerHTML=hp;
                    document.getElementById("block3").innerHTML='Уровень:'+xc+' '+'из 5';
                }
            }
            }
            obj[8].f_anim(obj[8].x, obj[8].y);
            if (!pause){
            obj[8].f_move();}
            if (obj[8].x==305){
                obj[4].select_anim=0;
                obj[4].img.src = 'img/герой_стоит.png';
                obj[8].img.src = 'img/орк2_стоит.png';
                document.getElementById("block5").innerHTML=d[z3];
            }
            if (obj[8].x==300) 
            {
                pause=true
                if (gotovnost) {
                var a_a=prompt("Введите ответ на задание");
                if (a_a==d_o[z3]){
                    pause=!pause;
                    gotovnost=!gotovnost;
                    obj[4].select_anim=2;
                    obj[4].img.src = 'img/герой_атака.png';
                    obj[8].select_anim=1;
                    obj[8].img.src = 'img/орк2_умер.png';
                    xc++;
                    score++;
                    document.getElementById("block3").innerHTML='Уровень:'+xc+' '+'из 5';
                } else {
                    pause=!pause;
                    gotovnost=!gotovnost;
                    obj[4].select_anim=0;
                    obj[4].img.src = 'img/херой_бегает.png';
                    obj[8].select_anim=2;
                    obj[8].img.src = 'img/орк_2_атака.png';
                    xc++;
                    hp=hp-1;
                    document.getElementById("block4").innerHTML=hp;
                    document.getElementById("block3").innerHTML='Уровень:'+xc+' '+'из 5';
                }
            }
            }
                   
            obj[9].f_anim(obj[9].x, obj[9].y);
            if (!pause){
            obj[9].f_move();}
            if (obj[9].x==305){
                obj[4].select_anim=0;
                obj[4].img.src = 'img/герой_стоит.png';
                obj[9].img.src = 'img/троль3_стоит.png';
                document.getElementById("block5").innerHTML=f[z4];
            }
            if (obj[9].x==300) 
            {
                pause=true
                if (gotovnost) {
                var a_a=prompt("Введите ответ на задание");
                if (a_a==f_o[z4]){
                    pause=!pause;
                    gotovnost=!gotovnost;
                    obj[4].select_anim=2;
                    obj[4].img.src = 'img/герой_атака.png';
                    obj[9].select_anim=1;
                    obj[9].img.src = 'img/троль3_умер.png';
                    xc++;
                    score++;
                    document.getElementById("block3").innerHTML='Битва с боссом';
                    
                } else {
                    pause=!pause;
                    gotovnost=!gotovnost;
                    obj[4].select_anim=0;
                    obj[4].img.src = 'img/херой_бегает.png';
                    obj[9].select_anim=2;
                    obj[9].img.src = 'img/троль_3_атака.png';
                    xc++;
                    hp=hp-1;
                    document.getElementById("block4").innerHTML=hp;
                    document.getElementById("block3").innerHTML='Битва с боссом';
                }
                
            }
            }
            if (!pause){
                obj[11].f_move();
                obj[12].f_move();
            }
            obj[11].f_anim(obj[11].x, obj[11].y);
            obj[12].f_anim(obj[12].x, obj[12].y);
            if (obj[11].x==305){
                obj[4].select_anim=0;
                obj[4].img.src = 'img/герой_стоит.png';
                obj[11].img.src = 'img/злодей_стоит.png';
                document.getElementById("block5").innerHTML=boss[z5];
            }
            if (obj[11].x==300) 
            {
                pause=true
                if (gotovnost) {
                var a_a=prompt("Введите ответ на задание");
                if (a_a==boss_o[z5]){
                    win=true;
                    gotovnost=!gotovnost;
                    obj[4].select_anim=1;
                    obj[4].img.src = 'img/герой_победа.png';
                    obj[11].select_anim=1;
                    obj[11].img.src = 'img/злодей_умер.png';

                    score++;
                    document.getElementById("block3").innerHTML='Победа';
                    alert("Поздравляем"+name+", ты спас принцессу и освободил долину от постоянных набегов орков               "+"Ваш счет: "+score + "Ваши оставшиеся жизни: "+hp)
                } else {
                    gotovnost=false;
                    let last_time3=Date.now;
                    obj[11].select_anim=0;
                    obj[11].img.src = 'img/злодей_атакует.png';
                    hp=hp-2;
                    document.getElementById("block4").innerHTML=hp;
                    document.getElementById("block3").innerHTML='Битва с боссом';
                    if (hp<=0) { alert('К сожалению '+name+' вам не удалось спасти принцессу и долину, если хотите предпринять еще одну попытку маг Шмерлин может вернуть время назад при помощи кнопки обновить страницу')
                    obj[11].select_anim=0;
                    obj[4].select_anim=1;
                    obj[11].img.src = 'img/злодей_стоит.png';
                    obj[4].img.src = 'img/герой_умер.png';


                    }
                    
                
            }
            }
           
    }
}
    if (obj[1].x<-cvs.width){
        obj[1].x=obj[3].x+obj[3].img.width;
       
    }
    
    if (obj[2].x<-cvs.width){
        obj[2].x=obj[1].x+obj[1].img.width;
       
    }
 
    if (obj[3].x<-cvs.width){
        obj[3].x=obj[2].x+obj[2].img.width;
       
    }
 
    console.log (obj[8].x+';'+obj[8].y);
    
    requestAnimationFrame(drow);

}
drow();


cvs.addEventListener('click', cvs_click);
function cvs_click(){
    if (win==false){ 
    if (hp>0) {
         gotovnost=!gotovnost;
     }
    }
     
}
