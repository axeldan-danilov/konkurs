//меню
// -------
//Пункты меню (название, ссылка)
var itemMenu = new Array (
  new Array ("Главная", "index.html"),
  new Array ("История", "Как был создан компьютерный вирус.html"),
  new Array ("Виды", "Виды компьютерных вирусов.html"),
  new Array ("Опасные вирусы", "Самые опасные опасные компьютерные вирусы.html"),
  new Array ("Профилактика", "Лечения и профилактические меры компьютера.html"),
  new Array ("Литература", "Литература.html")
);
//Построение меню
//Входные параметры:
//NotA - номер позиции, которая не ссылка
function putMenu(NotA)
{
	var str = "<ul>";
	for (var i = 0; i < itemMenu.length; i++)
	 {
	 str += "<li>";
	 if (i != NotA) str += '<a href = "'+itemMenu[i][1]+'">';
	 str += itemMenu[i][0];
	 if (i != NotA) str+='</a>';
	 }
	 str+="</ul>";
	 document.write(str);
}
// Заголовок сайта
// ---------
// Входные параметры:
// link = true, если заголовок ссылка
function putTitle (link) {
	var str = '<img src = "images/Безымянный (2).png" width = 650 height = 150 border = 0' +
	'alt = "Компьютерные вирусы"' +
	'title = "Компьютерные вирусы">';
if (link) str = '<a href = "index.html">' + str + '</a>';
document.write(str);
}
// Подвал
// --------
function putBottom()
{
	var str = ' <a' +
	'href = "mailto:artemcurgut22227@mail.ru"</a>'; 
	 document.write(str);
}

