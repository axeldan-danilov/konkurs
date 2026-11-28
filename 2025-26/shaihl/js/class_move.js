class c_move extends c0 {
    f1() {
        if (time % 40 == 0) this.alpha = Math.random() * 360;
        this.bnpep(1);
        
        if (this.x > window.innerWidth * 0.9) {
            this.alpha = -90;
            this.bnpep(1);
        }
        
        if (this.y > window.innerHeight * 0.8) {
            this.alpha = 180;
            this.bnpep(1);
        }
    }
    
    bnpep(speed) {
        let dx = speed * Math.sin(this.alpha * Math.PI / 180);
        let dy = speed * Math.cos(this.alpha * Math.PI / 180);
        this.x += dx;
        this.y += dy;
    }
}