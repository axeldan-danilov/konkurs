class c_opponent extends c0 {
    f1() {
        this.y += 0.45; // Уменьшаем скорость падения (было 1)
        if (this.y >= window.innerHeight) {
            this.удалить_объект();
        }
        this.f_del();
    }
}