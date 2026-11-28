class c_bonus extends c0 {
    f1() {
        this.y += 1; // Скорость падения бонусов
        if (this.y >= window.innerHeight) {
            this.удалить_объект(); // Удаляем бонус, если он достиг нижней части экрана
        }
        this.f_del();
    }
}