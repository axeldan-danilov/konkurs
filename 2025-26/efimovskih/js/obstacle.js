class Obstacle extends GameObject {
    constructor() {
        super(800, Math.random() * 200 + 200, 40, 40, 'obstacle');
        this.speed = Math.random() * 3 + 5;
        this.element.style.background = 'radial-gradient(circle at 30% 30%, #ff5722, #b71c1c)';
        this.element.style.borderRadius = '50%';
        this.element.style.boxShadow = '0 0 15px #ff5722';
        this.element.style.animation = 'rotate 2s linear infinite';
    }
    
    update() {
        this.x -= this.speed;
        super.update();
        return this.x < -50;
    }
}