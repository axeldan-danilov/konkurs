class c_opponent extends c0{
    f1() {
        this.вперед(1); // Двигаем объект вперед на 1 единицу
        if(time%40==0) this.alpha = Math.random()*160-80; // Каждые 40 таймов обновляем значение alpha случайным образом
        if(this.picture.className.indexOf('false_obj')>=0){ // Проверяем, принадлежит ли текущий объект к классу 'false_obj'
            if(this.y >= window.innerHeight) alert('Ваш результат: ' + ball); // Если объект достиг нижней границы окна, показываем результат
        }
    }
}