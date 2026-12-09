class c_princess extends c0 {
    f1() {
        this.вперед(1); // скорость движения
        if (time % 40 == 0) this.alpha = Math.random() * 160 - 80; // случайное отклонение
        if (this.picture.className.indexOf('true_obj') >= 0) {
            if (this.y >= window.innerHeight) {
                // Удаляем принцессу, но не завершаем игру сразу
                this.удалить_объект();
            }
        }
    }
}