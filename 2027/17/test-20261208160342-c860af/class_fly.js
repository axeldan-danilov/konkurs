class c_fly extends c_jump {
    constructor(x, y, step, isEnemy = false) {
        super(x, y, step, isEnemy);
        
        if (!this.isEnemy) {
            this.picture.classList.add('fly');
        } else {
            this.picture.classList.add('enemy-fly');
        }
        
        this.gravity = 0.3;
        this.maxJumps = 999;
        this.flyPower = -8;
        this.isFlying = false;
    }
    
    f_move() {
        if (this.isEnemy && Math.random() < 0.05) {
            this.isFlying = Math.random() < 0.7;
        }
        
        if (this.isFlying) {
            this.velocityY = this.flyPower;
        }
        
        return super.f_move();
    }
    
    f_jump() {
        this.isFlying = true;
    }
    
    stopFlying() {
        this.isFlying = false;
    }
}