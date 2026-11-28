const questions = [
	{
		question: "Компьютерная сеть – это",
		answers: [
			"это совокупность компьютеров, объединенных каналами связи, по которым осуществляется прием и передача информации", 
			"это совокупность компьютеров,  регламентирующих только активацию данных в сети", 
			"протокол действии пользователей в сети" 
			],
		correct: 1,
	},
	{
		question: "Что означает CSS?",
		answers: [
			"локальные, глобальные, региональные",
			"клиентские, корпоративные, международные",
			"социальные, развлекательные, бизнес-ориентированные"
		],
		correct: 1,
	},
	{
		question: "Предоставляющий свои ресурсы пользователям сети компьютер?",
		answers: [
			"Пользовательский",
			"Клиент",
			"Сервер"
		],
		correct: 3,
	},
	{
		question: "Что подразумевается под сетью, которая разрабатывается в рамках одного учреждения, предприятия?",
		answers: ["Локальная сеть", "Глобальная сеть", "Интернет-сеть" 
		],
		correct: 1,
	},
	{
		question: "Глобальную компьютерную сеть обозначают следующим образом:",
		answers: ["LAN",
		 "MAN", 
		 "WAN" 
		],
		correct: 3,
	},
	{
		question: "Баннер – это:",
		answers: ["небольшая картинка часто с некоторым завлекательным текстом, не включающая в себя гиперссылку", 
		"небольшая картинка часто с некоторым завлекательным текстом, нажимая на которую Вы попадаете на рекламируемый ресурс ", 
		"информационное пространство с содержанием ресурса" 
		],
		correct: 2,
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
