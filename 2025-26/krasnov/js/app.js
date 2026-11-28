let input_name = document.querySelector(".input-name");
let input_mess = document.querySelector(".input-message");
let btn_gen = document.querySelector(".btn-gen");

btn_gen.addEventListener("click", function () {
	console.log(input_name.value, input_mess.value);

	// setCookie("name", input_name.value);
	// setCookie("mess", input_mess.value);

	localStorage.setItem("name", input_name.value);
	localStorage.setItem("mess", input_mess.value);

	// console.log(JSON.parse(localStorage.getItem("user")));
});
