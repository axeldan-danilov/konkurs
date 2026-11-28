if (typeof getCookie("code") != "undefined") {
	document.querySelector(".main-code").textContent =
		"Ваш код комнаты - " + getCookie("code");
}

// let dataStorage = "code=" + getCookie("code");

// f_post_json_ajax_mysql("../php/checkuser.php", dataStorage, 11);

// function checkuser(response) {
// 	if (response == 0) {
// 		document.querySelector(".btn-play").remove();
// 	}
// }
