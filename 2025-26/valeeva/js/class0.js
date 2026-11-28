class c0 {
    constructor(count, время) {
        this.x = 0;
        this.y = 0;
        this.w = window.innerWidth * 0.04;
        this.h = this.w;
        this.alpha = 0;
        this.id = 'id' + count;
        let div_ = document.createElement('div');
        div_.className = 'personaj';
        div_.setAttribute('id', this.id);
        if (время > 0) {
            this.timerID = setTimeout(() => {
                this.удалить_объект();
            }, время);
        }
        let scene1 = document.getElementById('scene1');
        if (scene1) {
            scene1.appendChild(div_);
        } else {
            console.error('Элемент scene1 не найден');
            document.body.appendChild(div_);
        }
        
        this.picture = div_;
        if (typeof window.obj !== 'undefined') {
            window.obj[this.id] = this;
        } else {
            console.error('window.obj не определен');
        }
    }
    
    f0() {
        if (!this.picture || !this.picture.parentNode) return;
        
        this.picture.style.transform = 'rotate(' + (-this.alpha) + 'deg)';
        this.picture.style.width = this.w + 'px';
        this.picture.style.height = this.h + 'px';
        this.picture.style.left = (this.x - this.w / 2) + 'px';
        this.picture.style.top = (this.y - this.h / 2) + 'px';
    }
    
    f1() {}
    
    идти_в(x, y) {
        this.x = x;
        this.y = y;
    }
    
    вперед(шаг) {
        let rad = this.alpha * Math.PI / 180;
        let dx = шаг * Math.sin(rad);
        let dy = -шаг * Math.cos(rad); 
        
        this.x += dx;
        this.y += dy;
    }
    
    повернуться_к(obj2) {
        let dx = obj2.x - this.x;
        let dy = obj2.y - this.y;
        this.alpha = Math.atan2(dy, dx) * 180 / Math.PI;
    }
    
    удалить_объект() {
        if (this.timerID) {
            clearTimeout(this.timerID);
        }
        
        delete window.obj[this.id];
        
        if (this.picture && this.picture.parentNode) {
            this.picture.parentNode.removeChild(this.picture);
        }
    }
}