class c_opponent_demon extends c0 {
    constructor(count, время) {
        super(count, время);
        this.health = 3;
        this.maxHealth = 3;
        let baseSpeed = 0.56;  
        let currentScore = typeof window.ball !== 'undefined' ? window.ball : 0;
    
        if (window.level >= 7) baseSpeed = 0.7; 
        if (window.level >= 8) baseSpeed = 0.84;  
        if (window.level >= 9) baseSpeed = 0.98;  
        if (window.level >= 10) baseSpeed = 1.12;  
        
        this.speed = baseSpeed + (Math.random() * 0.4 - 0.2);
        this.speed = Math.max(0.42, Math.min(this.speed, 1.4));  
        this.shootTimer = 0;
        this.shootInterval = 120;
        this.bulletSpeed = 3.5; 
        this.hitEffect = false;
        this.hitTimer = 0;
        this.picture.classList.add('demon');
        this.createHealthIndicator();
    }
    
    createHealthIndicator() {
        this.healthIndicator = document.createElement('div');
        this.healthIndicator.className = 'health-indicator';
        this.healthIndicator.innerHTML = '❤️'.repeat(this.health);
        this.picture.appendChild(this.healthIndicator);
    }
    
    updateHealthIndicator() {
        if (this.healthIndicator) {
            this.healthIndicator.innerHTML = '❤️'.repeat(this.health);
            
            if (this.health === 3) {
                this.healthIndicator.style.borderColor = '#00FF00';
                this.healthIndicator.style.color = '#00FF00';
            } else if (this.health === 2) {
                this.healthIndicator.style.borderColor = '#FFFF00';
                this.healthIndicator.style.color = '#FFFF00';
            } else {
                this.healthIndicator.style.borderColor = '#FF0000';
                this.healthIndicator.style.color = '#FF0000';
            }
        }
    }
    
    f1() {
        this.вперед(this.speed);
        
        if (this.hitEffect) {
            this.hitTimer++;
            if (this.hitTimer % 10 < 5) {
                this.picture.classList.add('damaged');
            } else {
                this.picture.classList.remove('damaged');
            }
            
            if (this.hitTimer > 30) {
                this.hitEffect = false;
                this.hitTimer = 0;
                this.picture.classList.remove('damaged');
            }
        }
        
        this.shootTimer++;
        if (this.shootTimer >= this.shootInterval) {
            this.shoot();
            this.shootTimer = 0;
        
            if (window.level >= 9) {
                this.shootInterval = 90;
            } else if (window.level >= 8) {
                this.shootInterval = 105;
            }
        }
        
        if (this.y > window.innerHeight + 100) {
            this.удалить_объект();
        }
    }
    
    shoot() {
        let bullet = f_creat_obj('c0', 3000, ['demon-bullet'], this.x, this.y + this.h/2, {
            dw: 0.4,
            dh: 0.4,
            alpha: 180
        });
        
        if (bullet && bullet.picture) {
            bullet.bulletSpeed = this.bulletSpeed;
            bullet.f1 = function() {
                this.вперед(this.bulletSpeed);
                
                if (window.cat && this.checkCollisionWithCat && this.checkCollisionWithCat()) {
                    if (this.удалить_объект) this.удалить_объект();
                    gameOver();
                    return;
                }
                
                if (this.y > window.innerHeight + 100 || this.x < -100 || this.x > window.innerWidth + 100) {
                    if (this.удалить_объект) this.удалить_объект();
                }
            };
            
            bullet.checkCollisionWithCat = function() {
                if (!window.cat) return false;
                const bulletLeft = this.x - this.w/2;
                const bulletRight = this.x + this.w/2;
                const bulletTop = this.y - this.h/2;
                const bulletBottom = this.y + this.h/2;
                
                const catLeft = window.cat.x - window.cat.w/2;
                const catRight = window.cat.x + window.cat.w/2;
                const catTop = window.cat.y - window.cat.h/2;
                const catBottom = window.cat.y + window.cat.h/2;
                
                return !(bulletRight < catLeft || 
                        bulletLeft > catRight || 
                        bulletBottom < catTop || 
                        bulletTop > catBottom);
            };
            
            playsound('audio/demon_shoot.wav');
        }
    }
    
    receiveDamage() {
    this.health--;
    this.hitEffect = true;
    this.hitTimer = 0;
    this.updateHealthIndicator();
    let opacity = 0.4 + (this.health / this.maxHealth) * 0.6;
    this.picture.style.opacity = opacity;
    let hitEffect = f_creat_obj('c0', 300, [], this.x, this.y, {
        dw: 1.5,
        dh: 1.5,
        txt: '💥',
        color: '#FF0000'
    });
    
    if (this.health <= 0) {
        setTimeout(() => {
            f_creat_obj('c0', 800, ['bang'], this.x, this.y, {
                dw: 3,
                dh: 3,
                музыка: 'audio/demon_death.wav'
            });
            
            window.enemiesDestroyed++;
            
            if (this.удалить_объект) this.удалить_объект();
        }, 100);
        return true;
    }
    return false;
}
}