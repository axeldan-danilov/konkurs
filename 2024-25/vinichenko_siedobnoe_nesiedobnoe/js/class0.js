class c0{ // Первоначальное случайное позиционирование и определение размера объекта
    x = Math.random()*window.innerWidth*0.9; // Произвольное горизонтальное положение
    y = window.innerHeight/2; // Вертикальный центр
    w = window.innerWidth*0.05; // Ширина относительно экрана
    h = this.w; // Высота совпадает с шириной (квадратный объект)
    alpha = 0; // Начальный угол поворота
    constructor(count,время){ // Создание нового элемента div для объекта
        let div_ = document.createElement('div');
        div_.className = 'personaj';
        div_.setAttribute('id','id'+count);
        setTimeout(function(){ // Установление тайм-аута для удаления объекта по истечении указанного времени
            div_.className="";
            div_.innerHTML="";
            delete obj[div_.getAttribute('id')];
            div_.remove();
        },время);
        div_.setAttribute('onclick','f_click(event)'); // Добавить обработчик события click
        // Добавление в игровую сцену
        scene1.appendChild(div_);
        this.picture = div_;
    }
    f0(){ // Обновление положение объекта на экране
        this.picture.style.left = this.x + 'px';
        this.picture.style.top = this.y + 'px';
    } 
    идти_в(x,y){ // Перемещение объекта по определенным координатам
        this.x = x;
        this.y = y;
    }
    // Перемещение объекта вперед в зависимости от текущего угла
    вперед(шаг){
        // Рассчет движения с помощью тригонометрии
        let dx = шаг*Math.sin(this.alpha*Math.PI/180);
        let dy = шаг*Math.cos(this.alpha*Math.PI/180);
        this.x += dx;
        this.y += dy;
    }
}



