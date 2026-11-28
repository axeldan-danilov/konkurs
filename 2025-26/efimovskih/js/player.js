class Player extends GameObject {
    constructor() {
        super(100, 250, 60, 80, 'player');
        this.jumping = false;
        this.speed = 0;
        this.gravity = 0.5;
        this.element.style.background = 'radial-gradient(circle at 30% 20%, #4fc3f7, #1565c0)';
        this.element.style.borderRadius = '30% 70% 70% 30% / 30% 30% 70% 70%';
        this.element.style.boxShadow = '0 0 20px #4fc3f7';
        this.element.style.animation = 'run 0.3s infinite';
    }
    
    jump() {
        if (!this.jumping) {
            this.jumping = true;
            this.speed = -15;
            this.element.style.animation = 'jump 0.8s';
        }
    }
    
    update() {
        if (this.jumping) {
            this.speed += this.gravity;
            this.y += this.speed;
            
            if (this.y >= 250) {
                this.y = 250;
                this.jumping = false;
                this.element.style.animation = 'run 0.3s infinite';
            }
        }
        super.update();
    }
}