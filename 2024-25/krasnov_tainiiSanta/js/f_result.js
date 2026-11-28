function f_result_mysql(response, n) {
	if (typeof response != "undefined") {
		switch (n) {
			case 0:
				console.log("f_result:", response);
				regSuccesful(response);
				break;
			case 1:
				console.log("f_result: ", response);
				if (response.length > 0) {
					setCookie("id", response[0].id);
					setCookie("username", response[0].username);
					setCookie("class", response[0].class);
					window.location.href = "profile.html";
					console.log("if");
				} else {
					console.log("else");
					alter.textContent = "Неверный логин или пароль.";
				}
				break;
			case 2:
				console.log("f_result: ", response);
				break;
			case 3:
				console.log("f_result:", response);
			case 4:
				if (response.length != 0) {
					console.log(response);
					window.location.href =
						"../pages/room.html";
				} else {
					let dataStorage = "code=" + getCookie("code");
					f_post_json_ajax_mysql("../php/play.php", dataStorage, 10);
				}
				break;
			case 5:
				generateNewElement(response);
				setResponse(response); // Просто вызываем без присваивания
				break;

			case 6:
				console.log("f_result: ", response);
				let j;
				rasp = randomUser(response); // Заполняем `rasp`
				console.log("f_result: rasp сформирован", rasp);

				let dataStorage = "array=" + JSON.stringify(rasp);
				console.log(dataStorage);
				f_post_json_ajax_mysql("../php/writeFrom.php", dataStorage, 7);

				spin();
				f_post_json_ajax_mysql("../php/writeProf.php", j, 12);
				break;
			case 7:
				console.log("write: ", response);
				break;
			case 8:
				console.log("prof: ", response);
				writeProf(response);
				break;
			case 9:
				console.log("Room: ", response);
				writeProfRoom(response);
				break;
			case 10:
				if (response == 1) {
					window.location.href =
						"../pages/room.html";
				} else {
					output.textContent = "Вы ввели неверный код комнаты.";
					popup_input.value = "";
				}
				break;
			// case 11:
			// 	console.log("check: ", response);
			// 	checkuser(response);
			case 12:
				setTimeout(f_main_popup_rasp, 3000, response);
				break;
		}
	} else {
		console.log("Ошибка запроса");
	}
}
