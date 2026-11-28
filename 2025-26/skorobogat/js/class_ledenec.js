class c_ledenec extends c0 {
    constructor(count, spewn, color) {
        super(count, 10000); 
        this.color = color;
        this.speed = 0.5 + Math.random();
       
        let side = Math.floor(Math.random() * 4);
        switch(side) {
            case 0:
                this.x = Math.random() * window.innerWidth;
                this.y = -50;
                break;
            case 1: 
                this.x = window.innerWidth + 50;
                this.y = Math.random() * window.innerHeight;
                break;
            case 2: 
                this.x = Math.random() * window.innerWidth;
                this.y = window.innerHeight + 50;
                break;
            case 3: 
                this.x = -50;
                this.y = Math.random() * window.innerHeight;
                break;
        }
        
        this.targetX = window.innerWidth / 2;
        this.targetY = window.innerHeight / 2;
        let dx = this.targetX - this.x;
        let dy = this.targetY - this.y;
        this.alpha = Math.atan2(dy, dx) * 180 / Math.PI;
        
        this.picture.style.backgroundImage = `url('image/${color}.png')`;
        this.picture.style.backgroundSize = 'cover';
        this.w = 80;
        this.h = 80;
    }
    
    f1() {
        let dx = this.targetX - this.x;
        let dy = this.targetY - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > 0) {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }
        
        this.picture.style.transform = 'rotate(' + (Date.now() / 10 % 360) + 'deg)';
        
        if (distance < 150 || 
            this.x < -100 || this.x > window.innerWidth + 100 ||
            this.y < -100 || this.y > window.innerHeight + 100) {
            delete obj[this.picture.getAttribute('id')];
            this.picture.remove();
            return false;
        }
        return true;
    }
}