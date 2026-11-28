 //Треугольник//
function din_create(){
   let d0 = document.createElement('div');
   d0.className = 'd0';
   d1.appendChild(d0);

   d0.innerHTML="";
   let d2 = document.createElement('div');
   d2.className = 's1';
   d2.innerHTML = 'Равносторонний'
   d2.onclick = function(){
      f3();
   }
   d0.appendChild(d2);

   let d3 = document.createElement('div');
   d3.className = 's1';
   d3.innerHTML = 'Равнобедренный'
   d3.onclick = function(){
      f4();
   }
   d0.appendChild(d3);

   let d4 = document.createElement('div');
   d4.className = 's1';
   d4.innerHTML = 'Прямоугольный'
   d4.onclick = function(){
      f5();
   }
   d0.appendChild(d4);
}
//Равносторонний//
function f3(){
   let sv1 = document.createElement('div');
   sv1.className = 's6';
   sv1.innerHTML = 'Свойства';
   svoistva.appendChild(sv1);//Открывает окно свойства

   p1.innerHTML="";
   let p2 = document.createElement('div');
   p2.className = 's5';
   p1.appendChild(p2);
   let d4 = document.createElement('div');
   d4.className = 's3';
   d4.innerHTML = 'Углы равны по 60*';
   p2.appendChild(d4);
   let d5 = document.createElement('div');
   d5.className = 's3';
   d5.innerHTML = 'Все стороны равны';
   p2.appendChild(d5);
   let d6 = document.createElement('div');
   d6.className = 's3';
   d6.innerHTML = 'Высота является биссектрисой и медианой';
   p2.appendChild(d6);

   let storona = document.createElement('div');
   storona.className = 'storona';
   storona.innerHTML = '';
   p2.appendChild(storona);
}
//Равнобедренный//
function f4(){
   let sv1 = document.createElement('div');
   sv1.className = 's6';
   sv1.innerHTML = 'Свойства';
   svoistva.appendChild(sv1);//Открывает окно свойства

   p1.innerHTML="";
   let p3 = document.createElement('div');
   p3.className = 's5';
   p1.appendChild(p3);
   let d7 = document.createElement('div');
   d7.className = 's3';
   d7.innerHTML = 'Углы при основании равны';
   p3.appendChild(d7);
   let d8 = document.createElement('div');
   d8.className = 's3';
   d8.innerHTML = 'Боковые стороны равны';
   p3.appendChild(d8);
   
   let bedro = document.createElement('div');
   bedro.className = 'bedro';
   bedro.innerHTML = '';
   p3.appendChild(bedro);
}
//Прямоугольный//
function f5(){
   let sv1 = document.createElement('div');
   sv1.className = 's6';
   sv1.innerHTML = 'Свойства';
   svoistva.appendChild(sv1);//Открывает окно свойства

   p1.innerHTML="";
   let p4 = document.createElement('div');
   p4.className = 's5';
   p1.appendChild(p4);
   let d4 = document.createElement('div');
   d4.className = 's3';
   d4.innerHTML = 'Против угла в 30* лежит катет равный половине гипотенузы';
   p4.appendChild(d4);
   let d12 = document.createElement('div');
   d12.className = 's3';
   d12.innerHTML = 'Площадь равна';
   p4.appendChild(d12);
   
   let prugol = document.createElement('div');
   prugol.className = 'prugol';
   prugol.innerHTML = '';
   p4.appendChild(prugol);

//Кнопка для теста//
   let test1 = document.createElement('button');
   test1.className = 's4';
   test1.innerHTML = 'Пройти тест №1';
   test1.onclick = function(){
      testik1();
   }
   p4.appendChild(test1);
}
//Тест по треугольникам//
function testik1(){
   p1.innerHTML="";
   let tes1 = document.createElement('div');
   tes1.className = 's5';
   p1.appendChild(tes1);
//вопрос//
   let vopros1 = document.createElement('div');
   vopros1.className = 's3';
   vopros1.innerHTML = 'Выберите прямоугольный треугольник';
   tes1.appendChild(vopros1);

   let var11 = document.createElement('div');
   var11.className = 's3';
   var11.innerHTML = '';
   tes1.appendChild(var11);
   let var12 = document.createElement('div');
   var12.className = 's3';
   var12.innerHTML = '';
   tes1.appendChild(var12);
   let var13 = document.createElement('div');
   var13.className = 's3';
   var13.innerHTML = '';
   tes1.appendChild(var13);
//вариант 1//
   let storona = document.createElement('div');
   storona.className = 'storona';
   storona.innerHTML = '';
  var11.appendChild(storona);
//вариант 2//
let prugol = document.createElement('div');
   prugol.className = 'prugol';
   prugol.innerHTML = '';
   var12.appendChild(prugol);
//вариант 3//
let bedro = document.createElement('div');
   bedro.className = 'bedro';
   bedro.innerHTML = '';
   var13.appendChild(bedro);
}

//Четырёхугольник//
function chetyreh(){
   let l0 = document.createElement('div');
   l0.className = 'l0';
   l1.appendChild(l0);

   l0.innerHTML="";
   let l2 = document.createElement('div');
   l2.className = 's1';
   l2.innerHTML = 'Прямоугольник'
   l2.onclick = function(){
      g2();
   }
   l0.appendChild(l2);

   let l3 = document.createElement('div');
   l3.className = 's1';
   l3.innerHTML = 'Параллелограмм'
   l3.onclick = function(){
      g3();
   }
   l0.appendChild(l3);

   let l4 = document.createElement('div');
   l4.className = 's1';
   l4.innerHTML = 'Трапеция'
   l4.onclick = function(){
      g4();
   }
   l0.appendChild(l4);
}
//Прямоугольник//
function g2(){
   let sv1 = document.createElement('div');
   sv1.className = 's6';
   sv1.innerHTML = 'Свойства';
   svoistva.appendChild(sv1);//Открывает окно свойства

   k1.innerHTML=""
   let k2 = document.createElement('div');
   k2.className = 's5';
   k1.appendChild(k2);
   let kk1 = document.createElement('div');
   kk1.className = 's3';
   kk1.innerHTML = 'Диагонали равны';
   k2.appendChild(kk1);
   let kk2 = document.createElement('div');
   kk2.className = 's3';
   kk2.innerHTML = 'Стороны прямоугольника являются его высотами';
   k2.appendChild(kk2);
   let kk3 = document.createElement('div');
   kk3.className = 's3';
   kk3.innerHTML = 'Площадь прямоугольника: S=a*b';
   k2.appendChild(kk3);

   let pramougol = document.createElement('div');
   pramougol.className = 'pramougol';
   pramougol.innerHTML = '';
   k2.appendChild(pramougol);
}
//Параллелограмм//
function g3(){
   let sv1 = document.createElement('div');
   sv1.className = 's6';
   sv1.innerHTML = 'Свойства';
   svoistva.appendChild(sv1);//Открывает окно свойства

   k1.innerHTML=""
   let k3 = document.createElement('div');
   k3.className = 's5';
   k1.appendChild(k3);
   let kkk1 = document.createElement('div');
   kkk1.className = 's3';
   kkk1.innerHTML = 'Противолежащие стороны параллельны';
   k3.appendChild(kkk1);
   let kkk2 = document.createElement('div');
   kkk2.className = 's3';
   kkk2.innerHTML = 'Противолежащие стороны равны';
   k3.appendChild(kkk2);
   let kkk3 = document.createElement('div');
   kkk3.className = 's3';
   kkk3.innerHTML = 'Площадь параллелограмма: S=a*h';
   k3.appendChild(kkk3);

   let paral = document.createElement('div');
   paral.className = 'paral';
   paral.innerHTML = '';
   k3.appendChild(paral);
}
//Трапеция//
function g4(){
   let sv1 = document.createElement('div');
   sv1.className = 's6';
   sv1.innerHTML = 'Свойства';
   svoistva.appendChild(sv1);//Открывает окно свойства

   k1.innerHTML=""
   let k4 = document.createElement('div');
   k4.className = 's5';
   k1.appendChild(k4);
   let trap1 = document.createElement('div');
   trap1.className = 's3';
   trap1.innerHTML = 'Две стороны паралелльны, а две другие - нет';
   k4.appendChild(trap1);
   let trap2 = document.createElement('div');
   trap2.className = 's3';
   trap2.innerHTML = 'Сумма углов равна 360*';
   k4.appendChild(trap2);
   let trap3 = document.createElement('div');
   trap3.className = 's3';
   trap3.innerHTML = 'Сумма углов, прилежащих к боковой стороне, равна 180*';
   k4.appendChild(trap3);
   let trap4 = document.createElement('div');
   trap4.className = 's3';
   trap4.innerHTML = 'Площадь трапеции: s = 1/2(a*h)';
   k4.appendChild(trap4);

   let trapris = document.createElement('div');
   trapris.className = 'trapris';
   trapris.innerHTML = '';
   k4.appendChild(trapris);

   //Кнопка для теста//
   let test2 = document.createElement('button');
   test2.className = 's4';
   test2.innerHTML = 'Пройти тест №2';
   test2.onclick = function(){
      testik2();
   }
   k4.appendChild(test2);
}

//Тест по четырёхугольникам//
function testik2(){
   k1.innerHTML="";
   let tes2 = document.createElement('div');
   tes2.className = 's5';
   k1.appendChild(tes2);
//вопрос//
   let vopros2 = document.createElement('div');
   vopros2.className = 's3';
   vopros2.innerHTML = 'Выберите параллелограмм';
   tes2.appendChild(vopros2);

   let var21 = document.createElement('div');
   var21.className = 's3';
   var21.innerHTML = '';
   tes2.appendChild(var21);
   let var22 = document.createElement('div');
   var22.className = 's3';
   var22.innerHTML = '';
   tes2.appendChild(var22);
   let var23 = document.createElement('div');
   var23.className = 's3';
   var23.innerHTML = '';
   tes2.appendChild(var23);
//вариант 1//
let trapris = document.createElement('div');
trapris.className = 'trapris';
trapris.innerHTML = '';
  var21.appendChild(trapris);
//вариант 2//
let pramougol = document.createElement('div');
   pramougol.className = 'pramougol';
   pramougol.innerHTML = '';
   var22.appendChild(pramougol);
//вариант 3//
let paral = document.createElement('div');
   paral.className = 'paral';
   paral.innerHTML = '';
   var23.appendChild(paral);
}


//Окружность//
function tela(){
   let j0 = document.createElement('div');
   j0.className = 'j0';
   j1.appendChild(j0);

   j0.innerHTML="";

   let j2 = document.createElement('div');
   j2.className = 's1';
   j2.innerHTML = 'Круг'
   j2.onclick = function(){
      q3();
   }
   j0.appendChild(j2);

   let j3 = document.createElement('div');
   j3.className = 's1';
   j3.innerHTML = 'Эллипсоид'
   j3.onclick = function(){
      q4();
   }
   j0.appendChild(j3);
}
//Круг//
function q3(){
   let sv1 = document.createElement('div');
   sv1.className = 's6';
   sv1.innerHTML = 'Свойства';
   svoistva.appendChild(sv1);//Открывает окно свойства

   m1.innerHTML="";
   let m2 = document.createElement('div');
   m2.className = 's5';
   m1.appendChild(m2);
   let kub1 = document.createElement('div');
   kub1.className = 's3';
   kub1.innerHTML = 'Площадь круга: S= ПR^2';
   m2.appendChild(kub1);
   let kub2 = document.createElement('div');
   kub2.className = 's3';
   kub2.innerHTML = 'Длина окружности: d=2ПR';
   m2.appendChild(kub2);
   let kub3 = document.createElement('div');
   kub3.className = 's3';
   kub3.innerHTML = 'Диаметр = 2 радиуса';
   m2.appendChild(kub3);

   let krug = document.createElement('div');
   krug.className = 'krug';
   krug.innerHTML = '';
   m2.appendChild(krug);
}
//Элипсоид//
function q4(){
   let sv1 = document.createElement('div');
   sv1.className = 's6';
   sv1.innerHTML = 'Свойства';
   svoistva.appendChild(sv1);//Открывает окно свойства

   m1.innerHTML="";
   let m3 = document.createElement('div');
   m3.className = 's5';
   m1.appendChild(m3);
   let shar1 = document.createElement('div');
   shar1.className = 's3';
   shar1.innerHTML = 'Эллипсоид - поверхность второго порядка';
   m3.appendChild(shar1);
   let shar2 = document.createElement('div');
   shar2.className = 's3';
   shar2.innerHTML = 'Эллипсоид обладает центральной симметрией относительно начала координат';
   m3.appendChild(shar2);
   let shar3 = document.createElement('div');
   shar3.className = 's3';
   shar3.innerHTML = 'В сечении эллипсоида плоскостью, перпендикулярной любой из координатных осей, получается эллипс';
   m3.appendChild(shar3);

   let elips = document.createElement('div');
   elips.className = 'elips';
   elips.innerHTML = '';
   m3.appendChild(elips);

   //Кнопка для теста//
   let test3 = document.createElement('button');
   test3.className = 's4';
   test3.innerHTML = 'Пройти тест №3';
   test3.onclick = function(){
      testik3();
   }
   m3.appendChild(test3);
}

//Тест по четырёхугольникам//
function testik3(){
   m1.innerHTML="";
   let tes3 = document.createElement('div');
   tes3.className = 's5';
   m1.appendChild(tes3);
//вопрос//
   let vopros3 = document.createElement('div');
   vopros3.className = 's3';
   vopros3.innerHTML = 'Выберите элипсоид';
   tes3.appendChild(vopros3);

   let var31 = document.createElement('div');
   var31.className = 's3';
   var31.innerHTML = '';
   tes3.appendChild(var31);
   let var32 = document.createElement('div');
   var32.className = 's3';
   var32.innerHTML = '';
   tes3.appendChild(var32);
//вариант 1//
let krug = document.createElement('div');
   krug.className = 'krug';
   krug.innerHTML = '';
  var31.appendChild(krug);
//вариант 2//
let elips = document.createElement('div');
   elips.className = 'elips';
   elips.innerHTML = '';
   var32.appendChild(elips);
}