class c_opponent_fly extends c0 {
    constructor(count, время) {
        super(count, время);
        this.health = 2;
        this.maxHealth = 2;
        let baseSpeed = 1.05;  
        let currentScore = typeof window.ball !== 'undefined' ? window.ball : 0;
        if (currentScore > 50) baseSpeed = 1.19;  
        if (currentScore > 100) baseSpeed = 1.33;  
        if (currentScore > 150) baseSpeed = 1.47;  
        if (currentScore > 200) baseSpeed = 1.61;  
        if (currentScore > 300) baseSpeed = 1.75;  
        this.speed = baseSpeed + (Math.random() * 0.6 - 0.3);
        this.speed = Math.max(0.7, Math.min(this.speed, 2.45));  
        this.hitEffect = false;
        this.hitTimer = 0;
        this.picture.style.opacity = '1';
        this.picture.style.border = '2px solid #800080';
        this.picture.style.boxShadow = '0 0 10px rgba(128, 0, 128, 0.5)';
    }
    
    f1() {
        this.вперед(this.speed);
        if (this.hitEffect) {
            this.hitTimer++;
            if (this.hitTimer % 10 < 5) {
                this.picture.style.border = "2px solid #FF0000";
                this.picture.style.boxShadow = "0 0 15px rgba(255, 0, 0, 0.8)";
            } else {
                this.picture.style.border = "2px solid #FFD700";
                this.picture.style.boxShadow = "0 0 10px rgba(255, 215, 0, 0.6)";
            }
        
            if (this.hitTimer > 30) { 
                this.hitEffect = false;
                this.hitTimer = 0;
                this.picture.style.border = "2px solid #800080";
                this.picture.style.boxShadow = "0 0 10px rgba(128, 0, 128, 0.5)";
            }
        }
        if(this.y > window.innerHeight + 100){
            this.удалить_объект();
        }
    }
    receiveDamage() {
        this.health--;
        this.hitEffect = true;
        this.hitTimer = 0;
        let opacity = 0.3 + (this.health / this.maxHealth) * 0.7;
        this.picture.style.opacity = opacity;

        if (this.health <= 0) {
            setTimeout(() => {
                if (this.удалить_объект) this.удалить_объект();
            }, 50);
            return true;
        }
        return false;
    }
    удалить_объект() {
        this.picture.style.border = 'none';
        this.picture.style.boxShadow = 'none';
        this.picture.style.opacity = '0';
        super.удалить_объект();
    }
}