const username = document.querySelector(".username");
const sirname1 = document.querySelector(".sirname1");
const password = document.querySelector(".password");
const classroom = document.querySelector(".classroom");
const btn_signup = document.querySelector(".btn-signup");
const outputreg = document.querySelector(".outputreg");

let dreamJSON = "";

btn_signup.addEventListener("click", function (event) {
	event.preventDefault();
	let dataStorage =
		"username=" +
		username.value +
		"&sirname=" +
		sirname1.value +
		"&password1=" +
		password.value +
		"&class=" +
		classroom.value +
		"&dream=" +
		JSON.stringify(dreamJSON) +
		"&fromUser=0";
	// let dataStorage = 1

	console.log(dataStorage);

	f_post_json_ajax_mysql("../php/reg.php", dataStorage, 0);
});

function regSuccesful(response) {
	if (response == 1) {
		outputreg.textContent =
			"Вы успешно зарегистрировали пользователя. Теперь можете авторизоваться.";
	} else {
		outputreg.textContent = "Такой пользователь уже существует.";
	}
}
