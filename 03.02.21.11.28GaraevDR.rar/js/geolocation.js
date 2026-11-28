let data1 = {
    cd:[],
    name1:'',
    url1:'',
}
let data0 = [];

send_BD('http://'+window.location.hostname+'/php/php/ya_maps/load_maps_label.php','');

function init() {
    var myPlacemark,
        myMap = new ymaps.Map('map', {
            center: [61.254035, 73.396221],
            zoom: 14
        }, {
            searchControlProvider: 'yandex#search'
        });

    // Слушаем клик на карте.
    myMap.events.add('click', function (e) {
        var coords = e.get('coords');
        data1.cd = coords;

        // Если метка уже создана – просто передвигаем ее.
        if (myPlacemark) {
            myPlacemark.geometry.setCoordinates(coords);
        }
        // Если нет – создаем.
        else {
            myPlacemark = createPlacemark(coords);
            myMap.geoObjects.add(myPlacemark);
            // Слушаем событие окончания перетаскивания на метке.
            myPlacemark.events.add('dragend', function () {
                getAddress(myPlacemark.geometry.getCoordinates());
            });
        }
        getAddress(coords);
    });

    let cd1;
    if(data0.length>0){    
        data0.forEach(function(item){    
            console.log(item);
            if(typeof(item.coord)=="string"){
                cd1 = JSON.parse(item.coord); 
            }               
            myMap.geoObjects.add(new ymaps.Placemark(cd1.cd, {
                balloonContent: cd1.name1
            }, {
                preset: 'islands#icon',
                iconColor: '#0095b6',
            }))
        });
    }   

    // Создание метки.
    function createPlacemark(coords) {
        return new ymaps.Placemark(coords, {
            iconCaption: 'поиск...'
        }, {
            preset: 'islands#violetDotIconWithCaption',
            draggable: true
        });
    }

    // Определяем адрес по координатам (обратное геокодирование).
    function getAddress(coords) {
        myPlacemark.properties.set('iconCaption', 'поиск...');
        ymaps.geocode(coords).then(function (res) {
            var firstGeoObject = res.geoObjects.get(0);

            myPlacemark.properties
                .set({
                    // Формируем строку с данными об объекте.
                    iconCaption: [
                        // Название населенного пункта или вышестоящее административно-территориальное образование.
                        firstGeoObject.getLocalities().length ? firstGeoObject.getLocalities() : firstGeoObject.getAdministrativeAreas(),
                        // Получаем путь до топонима, если метод вернул null, запрашиваем наименование здания.
                        firstGeoObject.getThoroughfare() || firstGeoObject.getPremise()
                    ].filter(Boolean).join(', '),
                    // В качестве контента балуна задаем строку с адресом объекта.
                    balloonContent: firstGeoObject.getAddressLine()
                });
                adres = firstGeoObject.properties._data.text;
                document.getElementById('adres').innerHTML = 'Адрес: '+firstGeoObject.properties._data.text+', квартира <input type="text" size="7" name="kv">'+' Укажите телефон для подтверждения заказа: +7<input type="text" name="phone"></br></br><button onclick="f_adres()">Сохранить</button>';
        });
    }
}

function f_adres(){
    console.log(adres + ', кв.' +document.getElementsByName('kv')[0].value+', тел.:'+document.getElementsByName('phone')[0].value);
    document.getElementById('adres_zakaz').innerHTML = 'Адрес: ' + adres + ', кв.' +document.getElementsByName('kv')[0].value+', тел.:'+document.getElementsByName('phone')[0].value;
    document.getElementById('adres').innerHTML = 'Адрес: ' + adres + ', кв.' +document.getElementsByName('kv')[0].value+', тел.:'+document.getElementsByName('phone')[0].value;
}

function send_BD(url,id){
    let params = id;
    let xhr = new XMLHttpRequest();
    xhr.responseType =	"json";
    xhr.open("post", url, true);
    xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhr.addEventListener("readystatechange", () => { 
        if (xhr.readyState === XMLHttpRequest.DONE && xhr.status === 200) { 
            console.log(xhr.response);
	    if(xhr.response.length > 0){	    	
            data0 = xhr.response;//записываем все загруженные метки
        }
        ymaps.ready(init);
        // Здесь мы можем обращаться к свойству объекта и получать	его значение
        }
        if (xhr.status === 0){
            alert('Сервер не отвечает.');
        }
    });    
    xhr.send(params);    
}