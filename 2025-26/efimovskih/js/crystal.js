class Crystal extends GameObject {
    constructor() {
        super(800, Math.random() * 300 + 50, 30, 30, 'crystal');
        this.speed = Math.random() * 2 + 3;
        this.element.style.background = 'radial-gradient(circle at 30% 30%, #ffeb3b, #ff9800)';
        this.element.style.borderRadius = '50%';
        this.element.style.boxShadow = '0 0 15px #ffeb3b';
        this.element.style.animation = 'pulse 1s infinite, rotate 4s linear infinite';
    }
    
    update() {
        this.x -= this.speed;
        super.update();
        return this.x < -50;
    }
}