const tag = document.querySelector(".main-tag");
const main_dream = document.querySelector(".main-dream");
const btn_save = document.querySelector(".btn-save");

const profile_from = document.querySelector(".main-list__item1");
const profile_dream = document.querySelector(".main-list__item2");
const main_room = document.querySelector(".main-list__item3");

window.addEventListener("DOMContentLoaded", function () {
	let n;
	let data;
	f_post_json_ajax_mysql("../php/writeProf.php", n, 8);
	f_post_json_ajax_mysql("../php/outputRoom.php", data, 9);
});

if (typeof getCookie("id") != "undefined") {
	tag.textContent = "Здравствуйте, " + getCookie("username");
}

btn_save.addEventListener("click", function () {
	let dataStorage = "dream=" + main_dream.value;
	let fDataStorage = dataStorage.split(" ");

	setCookie("dream", main_dream.value);
	console.log(fDataStorage);

	f_post_json_ajax_mysql("../php/profile.php", fDataStorage, 2);
});

if (typeof getCookie("dream") != "undefined") {
	main_dream.value = getCookie("dream");
}

function writeProf(response) {
	profile_from.textContent = "Кому даришь: " + response[0].username;
	profile_dream.textContent = "Какие у него пожелания: " + response[0].dream;
}

function writeProfRoom(response) {
	main_room.textContent = "Ваши коды созданных комнат: ";
	for (let i = 0; i < response.length; i++) {
		console.log(response[i].code);

		let div = document.createElement("div");
		div.textContent = response[i].code;
		console.log(div);
		console.log(main_room);
		main_room.appendChild(div);
	}
}
