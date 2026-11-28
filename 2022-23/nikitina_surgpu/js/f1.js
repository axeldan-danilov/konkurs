var sum = 0;
var i = 0;
var ind = 0;

let test = document.querySelector('#test');

let questions = [
    {
        text: 'Найдите два числа, если их сумма равна 36, а произведение 315', 
        o:[1,1,0.5,0.5,1,1],
		right: ['21 и 15', '15 и 21','15','21','21 15','15 21'],
    },
    {
        text: 'Из пункта А в пункт В, расстояние между которыми 700 км, выехал автобус. Из-за непогоды водитель уменьшил обычную скорость на 10 км в час, и автобус ехал на 1 час 40 минут дольше. Сколько часов автобус обычно тратит на дорогу?',
        o:[1,0.5,1],
        right: ['10 часов','10','10ч'],
    },
    {
        text: 'Катер проплыл по течению 90 км за некоторое время. За то же время он бы проплыл против течения 70 км. Какое расстояние за это же время проплывет плот?',
        o:[1,0.5],
        right: ['10 км','10'],
    },
    {
        text: 'Решите неравенство: ((х-1)/3)-х>1',
        o:[1,1],
        right: ['x<-2','-2>x'],
    },
    {
        text: 'Решите неравенство: (((sqrt5)+2)-(sqrt2+sqrt7))x<=0',
        o:[1,1],
        right: ['x<=0','0>=x'],
    },
    {
        text: 'Решите неравенство 16х>13x+45',
        o:[1,1],
        right: ['x>15','15<x'],
    },
    {
        text: 'Вершины треугольника АВС делят окружность, описанную около треугольника,в отношении 2:3:4. Найти углы этого треугольника',
        o:[1,1,1,1,1],
        right: ['40,60,80', '60,40,80','80,60,40','40,80,60','60,80,40']
    },
    {
        text: 'Радиус окружности равен 10 см, а расстояние от одного конца диаметра до точки окружности-16 см. Найти расстояние от другого конца диаметра до этой точки',
        o:[1],
        right: ['12'],
    },
    {
        text: 'Решите уравнение 9x^(-1)-6x^(-1)=-1',
        o:[1,0.5,1],
        right: ['x=-3', '-3','-3=x'],
    },
    {
        text: 'В спортивном зале находятся футбольные и волейбольные мячи. Число футбольных мячей относится к числу волейбольных как 5:9. Сколько всего мячей в спортивном зале, если волейбольных мячей 45?',
        o:[0.5,1],
        right: ['70','70 мячей'],
    },
];    

for (let question of questions) { 
	let div = document.createElement('div');
	test.appendChild(div);
	
	let p = document.createElement('p');
	p.innerHTML = question.text;
	div.appendChild(p);
	
	let input = document.createElement('input');
	input.dataset.right = ind;//question.right;
    ind=ind+1;
	div.appendChild(input);
}

let button = document.querySelector('#button');
button.addEventListener('click', function(k) {
	let inputs = document.querySelectorAll('#test input');
	sum=0;
	for (let input of inputs) {
		input.classList.remove('correct');
		input.classList.remove('incorrect');
		
		if ((questions[input.dataset.right].right.indexOf(input.value)>=0)&&(input.value!='')) {
            sum+=(questions[input.dataset.right].o[questions[input.dataset.right].right.indexOf(input.value)]);
            console.log(sum);
			input.classList.add('correct');
		} else {
			input.classList.add('incorrect');
		}
	}
});