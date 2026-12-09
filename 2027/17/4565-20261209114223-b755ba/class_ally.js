class c_ally extends c0 {
    constructor(count, время) {
        super(count, время);
        this.speed = 10;
    }
    
    f1() {
        this.вперед(this.speed);
        
        if (this.y < -50 || this.y > window.innerHeight + 50) {
            this.удалить_объект();
        }
    }
}