class c_ally extends c0 {
    f1() {
        this.bnepa(8); //
    }
    
    bnepa(speed) {
        this.y -= speed;
        if (this.y < 0) {
            this.удалить_объект();
        }
    }
}