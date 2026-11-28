const username_login = document.querySelector(".login-username");
const password_login = document.querySelector(".login-password");
const btnLogin = document.querySelector(".btn-login");
const alter = document.querySelector(".alter");

btnLogin.addEventListener("click", function (event) {
	event.preventDefault();
	let dataStorage =
		"username=" + username_login.value + "&password1=" + password_login.value;

	f_post_json_ajax_mysql("../php/log.php", dataStorage, 1);
});