class c_plankton extends c0 {
    f1() {
        this.вперед(1); 
        if (time % 40 == 0) this.alpha = Math.random() * 160 - 80; 
        if (this.picture.className.indexOf('true_obj') >= 0) {
            if (this.y >= window.innerHeight) {
                this.удалить_объект();
            }
        }
    }
}