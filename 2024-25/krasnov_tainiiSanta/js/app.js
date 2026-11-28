const header_container = document.querySelector(".header-container");
const header_button = document.querySelector(".header-container >a");
const header_alt = document.querySelector(".header-container >.header-alt");

const btn_create = document.querySelector(".btn-create");
const btn_connectA = document.querySelector(".btn-connect");

if (typeof getCookie("username") == "undefined") {
	btn_connectA.style.display = "none";
}

if (typeof getCookie("username") != "undefined") {
	header_button.remove();
	header_alt.remove();
	header_container.style.display = "flex";
	header_container.style.flexDirection = "column";
	header_container.style.alignItems = "center";
	header_container.style.gap = "5px";

	let username = document.createElement("div");
	username.textContent = `Приветствуем, ${getCookie("username")}`;
	header_container.appendChild(username);

	let for_avatar = document.createElement("div");
	for_avatar.classList.add("header-container-from-avatar");
	header_container.appendChild(for_avatar);

	let avatar = document.createElement("img");
	avatar.setAttribute("src", "../assets/avatar.jpeg");
	avatar.setAttribute("alt", "profile Avatar");
	avatar.classList.add("header-avatar");
	for_avatar.appendChild(avatar);
}

let code;

btn_create.addEventListener("click", function () {
	if (typeof getCookie("id") != "undefined") {
		code = generateRandomCode();
		setCookie("code", code);
		let code_for_bd = "code=" + code;
		f_post_json_ajax_mysql("../php/create.php", code_for_bd, 3);

	} else {
		window.location.href =
			"../pages/regLogin.html";
	}
});



function generateRandomCode() {
	const hexCodes = "0123456789ABCDEF";
	let code = "";
	for (let i = 0; i < 6; i++) {
		code += hexCodes[Math.floor(Math.random() * hexCodes.length)];
	}
	return code;
}
