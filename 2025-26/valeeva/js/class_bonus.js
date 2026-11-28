if (typeof c0 === 'undefined') {
    console.error('Класс c0 не определен! Убедитесь, что class0.js загружен перед class_bonus.js');
}
class c_bonus extends c0 {
    constructor(count, время) {
        super(count, время);
        this.type = 'doubleScore'; 
        this.lifetime = 300; 
        this.blinkTimer = 0;
    }
    
    f1() {
        this.вперед(2);
        this.blinkTimer++;
        
        if (this.blinkTimer % 20 < 10) {
            this.picture.style.boxShadow = '0 0 25px rgba(255, 215, 0, 0.9)';
        } else {
            this.picture.style.boxShadow = '0 0 15px rgba(255, 215, 0, 0.6)';
        }
        
        this.lifetime--;
        if (this.lifetime <= 0) {
            this.удалить_объект();
        }
        
        if (this.y > window.innerHeight + 100) {
            this.удалить_объект();
        }
    }
}