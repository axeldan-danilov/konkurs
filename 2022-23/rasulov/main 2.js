const questions = [
	{
		question: "По заданным IP-адресу узла сети и маске определите адрес сети: IP-адрес: 10.8.248.131 Маска: 255.255.224.0",
		answers: [
			"10.8.224.0", 
			"11.8.224.0", 
			"145.8.224.0" 
			],
		correct: 1,
	},
	{
		question: "Маска подсети 255.255.255.240 и IP-адрес компьютера в сети 162.198.0.44. Определить порядковый номер компьютера в сети.",
		answers: [
			"12",
			"11",
			"8"
		],
		correct: 1,
	},
	{
		question: " По заданным IP-адресу сети и маске определите адрес сети: IP-адрес: 145.92.137.88 Маска: 255.255.240.0",
		answers: [
			"145.92.130.0",
			"145.92.138.0",
			"145.92.128.0"
		],
		correct: 3,
	},
	{
		question: "Для некоторой подсети используется маска 255.255.255.128. Сколько различных адресов компьютеров теоретически допускает эта маска, если два адреса (адрес сети и широковещательный) не используют?",
		answers: ["126", "121", "127" 
		],
		correct: 1,
	},
	{
		question: "Обычно маски записываются в виде четверки десятичных чисел - по тем же правилам, что и IP-адреса. Для некоторой подсети используется маска 255.255.255.224. Сколько различных адресов компьютеров теоретически допускает эта маска, если два адреса (адрес сети и широковещательный) не используют?",
		answers: ["30",
		 "28", 
		 "27" 
		],
		correct: 1,
	},
];

//Находим элементы
const headerContainer = document.querySelector('#header');
const listContainer = document.querySelector('#list');
const submitBtn = document.querySelector('#submit')

//Переменные викторины
let score = 0; //количество  правильных ответов (пользователь пока не дал правильного ответа
let questionIndex = 0; // Текущий вопрос

clearPage()
showQuestion()
submitBtn.onclick = checkAnswer;


function clearPage(){
headerContainer.innerHTML = '';
listContainer.innerHTML ='';
}

function showQuestion(){

//Вопрос
const headerTemplate = '<h2 class="title">%title%</h2>'
const title = headerTemplate.replace('%title%', questions[questionIndex]['question'])
headerContainer.innerHTML = title;

//Варианты ответов
let answerNumber = 1 //Правильный ответ
for (answerText of questions[questionIndex]['answers']) {
	const questionTemplate = `<li>
<label>
	<input value="%number%" type="radio" class="answer" name="answer" />
	<span>%answer%</span>
</label>
</li>`;

const answerHTML = questionTemplate
				.replace('%answer%', answerText)
				.replace('%number%', answerNumber);

listContainer.innerHTML = listContainer.innerHTML + answerHTML;
answerNumber++
}
}

function checkAnswer(){

	//Находим выбранную кнопку
	const checkedRadio = listContainer.querySelector('input[type="radio"]:checked')

	//Если ответ не выбран, мы ничего не делаем, выходим из функции
	if (!checkedRadio){
		submitBtn.blur();
		return
	}

	//Узнаем номер ответа пользователя
	const userAnswer = parseInt(checkedRadio.value);

	//Если пользователь ответил верно, увеличиваем счет
	questions[questionIndex]['correct']

	if (userAnswer === questions[questionIndex]['correct']) {
		score++
	}
	console.log('score = ', score);

	if(questionIndex !== questions.length - 1){
		console.log('Это не последний вопрос');
		questionIndex++;
		clearPage();
		showQuestion();
		return;
	} else {
		console.log('Это последний вопрос');
		clearPage();
		showResults();
	}
}

function showResults(){
	console.log('showResults started!');
	console.log(score);

	const resultsTemplate = 
		`<h2 class="title">%title%</h2>
		<h3 class="summary">%message%</h3>
		<p class="result">%result%</p>`;

	
		let title, message;
		// Варианты заголовков и текста
		if(score === questions.length) {
			title = 'Поздравляем';
			message = 'Вы правильно ответили на все вопросы!';
		} else if((score*100)/questions.length >=50){
			title = 'Неплохой результат'
			message = 'Вы дали более половины правильных ответов';
		} else {
			title = 'Плохо!'
			message = 'Побробуйте заново!';
		}

		//Результат
		let result = `${score} из ${questions.length}`

		//Финальный ответ, подставляем данные в шаблон
		const finalMessage = resultsTemplate
						.replace('%title%', title,)
						.replace('%message%', message)
						.replace('%result%', result)
		headerContainer.innerHTML = finalMessage;
		
	//Меняем кнопку на "Играть снова"
	submitBtn.blur();
	submitBtn.innerText = 'Начать заново';
	submitBtn.onclick = ()=>{history.go()}; 
	//пустая скобка в history.go означает рестарт
}
