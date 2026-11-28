let responseW = [];

function setResponse(newResponse) {
	if (!Array.isArray(newResponse) || newResponse.length === 0) {
		console.error(
			"setResponse: переданный массив пуст или не является массивом",
			newResponse
		);
		return;
	}
	responseW = newResponse;
	console.log("setResponse: массив успешно загружен", responseW);
	createWheel();
}

function randomColor() {
	return {
		r: Math.floor(Math.random() * 255),
		g: Math.floor(Math.random() * 255),
		b: Math.floor(Math.random() * 255),
	};
}

function toRad(deg) {
	return deg * (Math.PI / 180.0);
}

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const width = canvas.width;
const height = canvas.height;
const centerX = width / 2;
const centerY = height / 2;
const radius = width / 2;

let currentDeg = 0;
let step = 0;
let colors = [];
let itemDegs = {};

function createWheel() {
	if (!responseW || responseW.length === 0) return;

	step = 360 / responseW.length;
	colors = responseW.map(() => randomColor());
	itemDegs = {};
	draw();
}

draw();

function draw() {
	ctx.clearRect(0, 0, width, height);
	ctx.beginPath();
	ctx.arc(centerX, centerY, radius, toRad(0), toRad(360));
	ctx.fillStyle = `rgb(33,33,33)`;
	ctx.fill();

	let startDeg = currentDeg;
	for (let i = 0; i < responseW.length; i++, startDeg += step) {
		let endDeg = startDeg + step;
		let color = colors[i];
		let colorStyle = `rgb(${color.r},${color.g},${color.b})`;

		ctx.beginPath();
		ctx.arc(centerX, centerY, radius - 2, toRad(startDeg), toRad(endDeg));
		ctx.fillStyle = `rgb(${color.r - 30},${color.g - 30},${color.b - 30})`;
		ctx.lineTo(centerX, centerY);
		ctx.fill();

		ctx.beginPath();
		ctx.arc(centerX, centerY, radius - 30, toRad(startDeg), toRad(endDeg));
		ctx.fillStyle = colorStyle;
		ctx.lineTo(centerX, centerY);
		ctx.fill();

		ctx.save();
		ctx.translate(centerX, centerY);
		ctx.rotate(toRad((startDeg + endDeg) / 2));
		ctx.textAlign = "center";
		ctx.fillStyle =
			color.r > 150 || color.g > 150 || color.b > 150 ? "#000" : "#fff";
		ctx.font = "bold 24px serif";
		ctx.fillText(responseW[i].username, 130, 10);
		ctx.restore();

		itemDegs[responseW[i].username] = { startDeg, endDeg };
	}
}

let speed = 0;
let maxRotation = 0;
let pause = false;

function animate() {
	if (pause) return;
	speed *= 0.98;
	if (speed < 0.01) {
		speed = 0;
		pause = true;
	}
	currentDeg += speed;
	draw();
	window.requestAnimationFrame(animate);
}

function spin() {
	console.log("spin(): проверяем responseW", responseW);
	if (speed !== 0 || !responseW || responseW.length === 0) return;

	const userId = getCookie("id"); // Получаем ID текущего пользователя
	console.log("spin(): id пользователя из куки:", userId);

	const targetId = rasp[userId]; // Кому должно выпасть
	console.log("spin(): целевой ID (кому должно выпасть):", targetId);

	const selectedItem = responseW.find(user => user.id == targetId); // Ищем пользователя
	if (!selectedItem) {
		console.error("spin(): Ошибка при выборе целевого элемента", responseW);
		return;
	}
	console.log("spin(): выбран элемент", selectedItem);

	maxRotation = 360 * 6 - (itemDegs[selectedItem.username]?.endDeg || 0) + 10;
	pause = false;
	speed = maxRotation / 60;
	window.requestAnimationFrame(animate);
}
