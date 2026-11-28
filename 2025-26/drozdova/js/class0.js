class c0 {
    constructor(count, время) {
        this.x = window.innerWidth / 2;
        this.y = window.innerHeight / 2;
        this.w = 60;
        this.h = 60;
        this.alpha = 0;
        this.id = 'id' + count;
        this.animationFrame = 0;
        
        this.picture = document.createElement('div');
        this.picture.id = this.id;
        this.picture.className = 'personaj';
        document.getElementById('scene1').appendChild(this.picture);
        
        if (время > 0) {
            setTimeout(() => {
                if (this.picture && this.picture.parentNode) {
                    this.picture.remove();
                }
            }, время);
        }
    }
    
    f0() {
        this.picture.style.left = (this.x - this.w/2) + 'px';
        this.picture.style.top = (this.y - this.h/2) + 'px';
        this.picture.style.width = this.w + 'px';
        this.picture.style.height = this.h + 'px';
        this.picture.style.transform = `rotate(${this.alpha}deg)`;
    }
    
    вперед(шаг) {
        const rad = this.alpha * Math.PI / 180;
        this.x += Math.sin(rad) * шаг;
        this.y -= Math.cos(rad) * шаг;
    }
    
    повернуться_к(obj) {
        const dx = obj.x - this.x;
        const dy = obj.y - this.y;
        this.alpha = Math.atan2(dx, -dy) * 180 / Math.PI;
    }
    
    удалить_объект() {
        if (this.picture && this.picture.parentNode) {
            this.picture.remove();
        }
    }
    
    animateFlap() {
        this.animationFrame++;
        const scale = 1 + 0.1 * Math.sin(this.animationFrame * 0.2);
        this.picture.style.transform = `rotate(${this.alpha}deg) scaleY(${scale})`;
    }
}