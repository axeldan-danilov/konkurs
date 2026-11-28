let name = document.querySelector(".block-name");
let mess = document.querySelector(".block-mess");
let gallery = document.querySelector(".block-gallery");

let name_mass = ["Алёна", "Иван", "Данил", "Савелий", "Мария"];

let mess_mass = [
	"Спасибо, что всегда рядом, даже когда я молчу. Ты мой тихий якорь ❤️",
	"Спасибо за твою улыбку по утрам. Она делает весь день легче.",
	"Спасибо, что веришь в меня больше, чем я сам. Это правда много значит.",
	"Спасибо за дурацкие шутки в 3 ночи. Без них было бы скучно жить.",
	"Спасибо просто за то, что ты — это ты. И за то, что ты со мной.",
];

for (i = 0; i < 5; i++) {
	let div = document.createElement("div");
	div.classList.add("block-card");

	let div_name = document.createElement("div");
	div_name.classList.add("block-name");
	div_name.textContent = name_mass[i];

	let div_mess = document.createElement("div");
	div_mess.classList.add("block-mess");
	let mess_p = document.createElement("p");
	mess_p.textContent = mess_mass[i];
	div_mess.appendChild(mess_p);

	div.appendChild(div_name);
	div.appendChild(div_mess);

	gallery.appendChild(div);
}

let div = document.createElement("div");
div.classList.add("block-card");

let div_name = document.createElement("div");
div_name.classList.add("block-name");
div_name.textContent = localStorage.getItem("name");

let div_mess = document.createElement("div");
div_mess.classList.add("block-mess");
let mess_p = document.createElement("p");
mess_p.textContent = localStorage.getItem("mess");
div_mess.appendChild(mess_p);

div.appendChild(div_name);
div.appendChild(div_mess);

gallery.appendChild(div);
