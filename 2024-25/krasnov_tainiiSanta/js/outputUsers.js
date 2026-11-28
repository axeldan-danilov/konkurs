const main_list = document.querySelector(".main-list");

window.addEventListener("DOMContentLoaded", function () {
	let dataStorage = "code=" + getCookie("code");
	f_post_json_ajax_mysql("../php/outputUsers.php", dataStorage, 5);
});

function generateNewElement(response) {
	for (let i = 0; i < response.length; i++) {
		let li = document.createElement("li");
		li.classList.add("main-wrapper");
		main_list.appendChild(li);

		let div_for_img = document.createElement("div");
		div_for_img.classList.add("main-container-for-avatar");
		li.appendChild(div_for_img);

		let img = document.createElement("img");
		img.classList.add("main-avatar");
		img.setAttribute("src", "../assets/avatar.jpeg");
		img.setAttribute("alt", "user avatar");
		div_for_img.appendChild(img);

		let div_username = document.createElement("div");
		div_username.classList.add("main-list__item");
		div_username.textContent = `${i + 1}. ${response[i].username}`;
		li.appendChild(div_username);
	}
}
