function f_post_json_ajax_mysql(url, id, n) {
	let params = id;
	console.log("params: ", params);
	let xhr = new XMLHttpRequest();
	xhr.responseType = "json";
	xhr.open("post", url, true);
	xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
	xhr.addEventListener("readystatechange", () => {
		if (xhr.readyState === XMLHttpRequest.DONE && xhr.status === 200) {
			console.log("n ", n)
			console.log("f_post: ", xhr.response);
			f_result_mysql(xhr.response, n);
		}
		if (xhr.status === 0) {
			alert("Сервер не отвечает.");
		}
	});
	xhr.send(params);
}
