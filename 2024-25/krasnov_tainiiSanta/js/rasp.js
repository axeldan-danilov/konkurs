const btn_play = document.querySelector(".btn-play");
const main_popup_rasp = document.querySelector(".main-popup-rasp");
const main_popup_rasp_output = document.querySelector(".main-who-rasp");

let rasp = [];

function postZ_6() {
	let dataStorage = "code=" + getCookie("code");
	f_post_json_ajax_mysql("../php/rasp.php", dataStorage, 6);
}

btn_play.addEventListener("click", postZ_6);

function randomUser(response) {
	let resp = [];
	for (let i = 0; i < response.length; i++) {
		resp.push(response[i].id);
	}
	let mas_copy = Object.assign([], resp);

	if (resp.length == 3) {
		rasp[mas_copy[0]] = mas_copy[2];
		rasp[mas_copy[2]] = mas_copy[1];
		rasp[mas_copy[1]] = mas_copy[0];
	} else if (resp.length == 2) {
		rasp[mas_copy[0]] = mas_copy[1];
		rasp[mas_copy[1]] = mas_copy[0];
	} else {
		resp.forEach(element => {
			let i = Math.trunc(Math.random() * mas_copy.length);
			console.log(i);
			while (element == mas_copy[i]) {
				console.log(element);
				if (mas_copy.length == 1) {
					rasp[resp[resp.length - 1]] = rasp[resp[resp.length - 2]];
					rasp[resp[resp.length - 2]] = mas_copy[i];
					mas_copy = [];

					break;
				}

				i++;
				if (i >= mas_copy.length) {
					i = 0;
				}
			}
			if (mas_copy.length > 0) {
				rasp[element] = mas_copy[i];
				mas_copy.splice(i, 1);
			}
		});
	}
	console.log(rasp);
	return rasp;
}

function f_main_popup_rasp(response) {
	main_popup_rasp.style.display = "flex";
	main_popup_rasp_output.textContent =
		"Вы дарите подарок: " + response[0].username;
	console.log(response);
}
