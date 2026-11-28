class c_move extends c0 {
    constructor(count, время) {
        super(count, время);
        // Случайным образом выбираем вертикальное положение (верхнее, среднее, нижнее).
        this.verticalPosition = Math.floor(Math.random() * 3);
        // Случайным образом выбераем начальное направление
        this.direction = Math.random() < 0.5 ? 1 : -1;
        // Устанавливаем начальную горизонтальную начальную точку в зависимости от направления
        this.x = this.direction > 0 ? 0 : window.innerWidth * 0.9;
        // Устанавливаем вертикальное положение
        switch(this.verticalPosition) {
            case 0: // Сверху
                this.y = window.innerHeight * 0.2;
                break;
            case 1: // Середина
                this.y = window.innerHeight * 0.5; 
                break;
            case 2: // Снизу
                this.y = window.innerHeight * 0.8;
                break;
        }
        // Скорость передвижения
        this.speed = level === 2 ? 1 + Math.random() * 1 : 2 + Math.random() * 2; // Изменяемая скорость
    }
    f1() {
        // Горизонтальное перемещение
        this.x += this.speed * this.direction;
        // Проверяем границы экрана и измените направление
        if (this.direction > 0 && this.x > window.innerWidth * 0.9) {
            this.direction = -1; // Налево
        }
        if (this.direction < 0 && this.x < 0) {
            this.direction = 1; // Направо
        }
        // Дополнительно: Добавление небольшого вертикального колебания
        if (time % 40 == 0) {
            this.y += Math.random() * 10 - 5;
        }
    }
}
