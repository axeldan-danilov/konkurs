class c_go extends c_draw {
    constructor(x, y, step, isEnemy = false) {
        super(x, y, step, isEnemy);
    }
    
    f_move() {
        if (this.isEnemy && Math.random() < 0.02) {
            this.step *= -1;
        }
        return super.f_move();
    }
}