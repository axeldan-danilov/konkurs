const popup = document.querySelector(".main-popup");
const btn_connect = document.querySelector(".btn-connect");
const btn_popup = document.querySelector(".main-popup__btn");
const popup_input = document.querySelector(".main-popupInput");
const output = document.querySelector(".main-popup__output");

btn_connect.addEventListener("click", function () {
	if (popup.style.display == "none") {
		popup.style.display = "flex";

		btn_popup.addEventListener("click", function () {
			let dataStorage = "code=" + popup_input.value;

			setCookie("code", popup_input.value);
			f_post_json_ajax_mysql("../php/checkplay.php", dataStorage, 4);
		});
	} else {
		popup.style.display = "none";
	}
});
