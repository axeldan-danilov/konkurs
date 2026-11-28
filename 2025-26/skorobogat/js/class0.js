class c0 {
    x = window.innerWidth / 2;
    y = window.innerHeight / 2;
    w = 200; 
    h = 200; 
    alpha = 0;
    
    constructor(count, spewn) {
        let div_ = document.createElement('div');
        div_.className = 'personal';
        div_.setAttribute('id', 'id' + count);
        
        if (spewn > 0) {
            this.timePID = setTimeout(() => {
                delete obj[div_.getAttribute('id')];
                div_.remove();
            }, spewn);
        }
        
        document.getElementById('scene1').appendChild(div_);
        this.picture = div_;
    }
    
    f0() {
        this.picture.style.transform = 'rotate(' + this.alpha + 'deg)';
        this.picture.style.width = this.w + 'px';
        this.picture.style.height = this.h + 'px';
        this.picture.style.left = (this.x - this.w/2) + 'px';
        this.picture.style.top = (this.y - this.h/2) + 'px';
    }
    
    f1() {}
    
    WATM_B(x, y) {
        this.x = x;
        this.y = y;
    }
    
    BREPEA(unar) {
        let dx = unar * Math.cos(this.alpha * Math.PI / 180);
        let dy = unar * Math.sin(this.alpha * Math.PI / 180);
        this.x += dx;
        this.y += dy;
    }
}