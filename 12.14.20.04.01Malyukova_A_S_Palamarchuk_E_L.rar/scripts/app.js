const headElem = document.getElementById("head");
const buttonsElem = document.getElementById("buttons");
const pagesElem = document.getElementById("pages");

//Класс, который представляет сам тест
class Quiz
{
	constructor(type, questions, results)
	{
		//Тип теста: 1 - классический тест с правильными ответами, 2 - тест без правильных ответов
		this.type = type;
		//Массив с вопросами
		this.questions = questions;
		//Массив с возможными результатами
		this.results = results;
		//Количество набранных очков
		this.score = 0;
		//Номер результата из массива
		this.result = 0;
		//Номер текущего вопроса
		this.current = 0;
	}

	Click(index)
	{
		//Добавляем очки
		let value = this.questions[this.current].Click(index);
		this.score += value;

		let correct = -1;

		//Если было добавлено хотя одно очко, то считаем, что ответ верный
		if(value >= 1)
		{
			correct = index;
		}
		else
		{
			//Иначе ищем, какой ответ может быть правильным
			for(let i = 0; i < this.questions[this.current].answers.length; i++)
			{
				if(this.questions[this.current].answers[i].value >= 1)
				{
					correct = i;
					break;
				}
			}
		}

		this.Next();

		return correct;
	}

	//Переход к следующему вопросу
	Next()
	{
		this.current++;
		
		if(this.current >= this.questions.length) 
		{
			this.End();
		}
	}

	//Если вопросы кончились, этот метод проверит, какой результат получил пользователь
	End()
	{
		for(let i = 0; i < this.results.length; i++)
		{
			if(this.results[i].Check(this.score))
			{
				this.result = i;
			}
		}
	}
} 

//Класс, представляющий вопрос
class Question 
{
	constructor(text, answers)
	{
		this.text = text; 
		this.answers = answers; 
	}

	Click(index) 
	{
		return this.answers[index].value; 
	}
}

//Класс, представляющий ответ
class Answer 
{
	constructor(text, value) 
	{
		this.text = text; 
		this.value = value; 
	}
}

//Класс, представляющий результат
class Result 
{
	constructor(text, value)
	{
		this.text = text;
		this.value = value;
	}

	//Этот метод проверяет, достаточно ли очков набрал пользователь
	Check(value)
	{
		if(this.value <= value)
		{
			return true;
		}
		else 
		{
			return false;
		}
	}
}

//Массив с результатами
const results = 
[
	new Result("Изучи тему ещё раз, " +name, 0),
	new Result("Ты уже неплохо разбираешься, " +name, 8),
	new Result("Твой уровень выше среднего, " +name, 13),
	new Result("Ты в совершенстве изучил тему, " +name, 20)
];

//Массив с вопросами
const questions = 
[
	new Question("Многоугольник с тремя сторонами (или тремя углами) — это ...",
	[
		new Answer("пятиугольник", 0),
		new Answer("четырехугольник", 0),
		new Answer("треугольник", 1),
	]),

	new Question("Если все три угла острые, то это ... треугольник.", 
	[
		new Answer("остроугольный ", 1),
		new Answer("тупоугольный", 0),
		new Answer("прямоугольный", 0),
	]),

	new Question("Если один из углов прямой, то это ... треугольник.", 
	[
		new Answer("остроугольный ", 0),
		new Answer("тупоугольный", 0),
		new Answer("прямоугольный", 1),
	]),

	new Question("Если один из углов тупой, то это ... треугольник.", 
	[
		new Answer("остроугольный ", 0),
		new Answer("тупоугольный", 1),
		new Answer("прямоугольный", 0),
	]),

	new Question("В прямоугольном треугольнике стороны, образующие прямой угол, называются ...", 
	[
		new Answer("медианами", 0),
		new Answer("катетами", 1),
		new Answer("биссектрисами", 0),
	]),

	new Question("В прямоугольном треугольнике сторона, противоположная прямому углу, называется ...", 
	[
		new Answer("высотой", 0),
		new Answer("катетом", 0),
		new Answer("гипотенузой", 1),
	]),

	new Question("Если в треугольнике две стороны равны, то этот треугольник ...", 
	[
		new Answer("прямоугольный", 0),
		new Answer("равнобедренный", 1),
		new Answer("неравносторонний", 0),
	]),

	new Question("Если в треугольнике все три его стороны равны, то этот треугольник ...", 
	[
		new Answer("равносторонний", 1),
		new Answer("равнобедренный", 0),
		new Answer("неравносторонний", 0),
	]),

	new Question("Перпендикуляр, опущенный из любой вершины на противоположную сторону - это ... треугольника.", 
	[
		new Answer("медиана", 0),
		new Answer("биссектриса", 0),
		new Answer("высота", 1),
	]),

	new Question("Ортоцентр — это точка пересечений трех ... треугольника.", 
	[
		new Answer("высот", 1),
		new Answer("медиан", 0),
		new Answer("биссектрис", 0),
	]),

	new Question("Отрезок, соединяющий любую вершину треугольника с серединой противоположной стороны — это ...", 
	[
		new Answer("медиана", 1),
		new Answer("биссектриса", 0),
		new Answer("высота", 0),
	]),

	new Question("Центр тяжести — это точка пересечения трех ... треугольника.", 
	[
		new Answer("высот", 0),
		new Answer("медиан", 1),
		new Answer("биссектрис", 0),
	]),

	new Question("Отрезок, соединяющий вершину треугольника с противоположной стороной и делящий угол пополам — это ...", 
	[
		new Answer("медиана", 0),
		new Answer("биссектриса", 1),
		new Answer("высота", 0),
	]),

	new Question("Центр вписанного круга — это точка пересечения трех ... треугольника.", 
	[
		new Answer("высот", 0),
		new Answer("медиан", 0),
		new Answer("биссектрис", 1),
	]),

	new Question("Перпендикуляр, проведенный из средней точки отрезка (стороны) — это ...", 
	[
		new Answer("высота", 0),
		new Answer("серединный перпендикуляр", 1),
		new Answer("медиана", 0),
	]),

	new Question("Центр описанного круга — это точка пересечения трех ... треугольника.", 
	[
		new Answer("биссектрис", 0),
		new Answer("высот", 0),
		new Answer("серединных перпендикуляров", 1),
	]),

	new Question("Сумма углов треугольника равна ...", 
	[
		new Answer("360 градусов", 0),
		new Answer("120 градусов", 0),
		new Answer("180 градусов", 1),
	]),

	new Question("Сумма острых углов прямоугольного треугольника равна ...", 
	[
		new Answer("90 градусов", 1),
		new Answer("180 градусов", 0),
		new Answer("60 градусов", 0),
	]),
	
	new Question("В равностороннем треугольнике каждый угол равен ...", 
	[
		new Answer("90 градусов", 0),
		new Answer("30 градусов", 0),
		new Answer("60 градусов", 1),
	]),

	new Question("Каждая сторона треугольника меньше ... двух других сторон.", 
	[
		new Answer("разности", 0),
		new Answer("суммы", 1),
		new Answer("произведения", 0),
	]),

];

//Сам тест
const quiz = new Quiz(1, questions, results);

Update();

//Обновление теста
function Update()
{
	//Проверяем, есть ли ещё вопросы
	if(quiz.current < quiz.questions.length) 
	{
		//Если есть, меняем вопрос в заголовке
		headElem.innerHTML = quiz.questions[quiz.current].text;

		//Удаляем старые варианты ответов
		buttonsElem.innerHTML = "";

		//Создаём кнопки для новых вариантов ответов
		for(let i = 0; i < quiz.questions[quiz.current].answers.length; i++)
		{
			let btn = document.createElement("button");
			btn.className = "button";

			btn.innerHTML = quiz.questions[quiz.current].answers[i].text;

			btn.setAttribute("index", i);

			buttonsElem.appendChild(btn);
		}
		
		//Выводим номер текущего вопроса
		pagesElem.innerHTML = (quiz.current + 1) + " / " + quiz.questions.length;

		//Вызываем функцию, которая прикрепит события к новым кнопкам
		Init();
	}
	else
	{
		//Если это конец, то выводим результат
		buttonsElem.innerHTML = "";
		headElem.innerHTML = quiz.results[quiz.result].text;
		pagesElem.innerHTML = "Заработанные тобой очки: " + quiz.score;
	}
}

function Init()
{
	//Находим все кнопки
	let btns = document.getElementsByClassName("button");

	for(let i = 0; i < btns.length; i++)
	{
		//Прикрепляем событие для каждой отдельной кнопки
		//При нажатии на кнопку будет вызываться функция Click()
		btns[i].addEventListener("click", function (e) { Click(e.target.getAttribute("index")); });
	}
}

function Click(index) 
{
	//Получаем номер правильного ответа
	let correct = quiz.Click(index);

	//Находим все кнопки
	let btns = document.getElementsByClassName("button");

	//Делаем кнопки серыми
	for(let i = 0; i < btns.length; i++)
	{
		btns[i].className = "button button_passive";
	}

	//Если это тест с правильными ответами, то мы подсвечиваем правильный ответ зелёным, а неправильный - красным
	if(quiz.type == 1)
	{
		if(correct >= 0)
		{
			btns[correct].className = "button button_correct";
		}

		if(index != correct) 
		{
			btns[index].className = "button button_wrong";
		} 
	}
	else
	{
		//Иначе просто подсвечиваем зелёным ответ пользователя
		btns[index].className = "button button_correct";
	}

	//Ждём секунду и обновляем тест
	setTimeout(Update, 1000);
}