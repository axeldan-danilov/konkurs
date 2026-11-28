class c_snaryad extends c0 {
    constructor(count, spewn, startX, startY, angle) {
        super(count, 2000); 
        this.x = startX;
        this.y = startY;
        this.alpha = angle;
        this.speed = 15;
        this.w = 30;
        this.h = 30;
        
        this.picture.style.backgroundImage = "url('image/звезда.png')";
        this.picture.style.backgroundSize = 'cover';
    }
    
    f1() {
        this.BREPEA(this.speed);
        
        if (this.x < -50 || this.x > window.innerWidth + 50 ||
            this.y < -50 || this.y > window.innerHeight + 50) {
            delete obj[this.picture.getAttribute('id')];
            this.picture.remove();
            return false;
        }
        return true;
    }
}