function f_post_json_ajax_mysql(url,id,n){//клиент-серверный запрос
    load_gif.hidden = false; 
    let params = id;
    let xhr = new XMLHttpRequest();
    xhr.responseType =	"json";
    xhr.open("post", url, true);
    xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhr.addEventListener("readystatechange", () => { 
        if (xhr.readyState === XMLHttpRequest.DONE && xhr.status === 200) {
            f_result_mysql(xhr.response,n);
            load_gif.hidden = true; 
        // Здесь мы можем обращаться к свойству объекта и получать	его значение
        }
        if (xhr.status === 0){
            alert('Сервер не отвечает.');
        }
    });    
    xhr.send(params);    
}