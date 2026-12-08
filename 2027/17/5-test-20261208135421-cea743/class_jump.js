class c_jump extends c_go {
    constructor(x, y, step, isEnemy = false) {
        super(x, y, step, isEnemy);
        this.jumpPower = -15;
        this.maxJumps = 2;
        this.jumpCount = 0;
        this.jumpCooldown = 0;
    }
    
    f_jump() {
        if (this.jumpCount < this.maxJumps && this.jumpCooldown <= 0) {
            this.velocityY = this.jumpPower;
            this.isOnGround = false;
            this.jumpCount++;
            this.jumpCooldown = 30;
        }
    }
    
    f_move() {
        const isActive = super.f_move();
        
        if (this.isEnemy && this.isOnGround && Math.random() < 0.01) {
            this.f_jump();
        }
        
        if (this.jumpCooldown > 0) {
            this.jumpCooldown--;
        }
        
        if (this.isOnGround) {
            this.jumpCount = 0;
        }
        
        return isActive;
    }
}