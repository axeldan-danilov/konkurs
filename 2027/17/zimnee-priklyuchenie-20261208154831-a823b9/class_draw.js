class c_draw {
    constructor(x, y, step, isEnemy = false) {
        this.x = x;
        this.y = y;
        this.step = step;
        this.gravity = 0.5;
        this.velocityY = 0;
        this.isOnGround = false;
        this.groundLevel = window.innerHeight - 100;
        this.isActive = true;
        this.health = 100;
        this.maxHealth = 100;
        this.isEnemy = isEnemy;
        
        this.createElement();
    }
    
    createElement() {
        this.picture = document.createElement('div');
        this.picture.className = 'personaj';
        
        if (this.isEnemy) {
            this.picture.classList.add('enemy');
        } else {
            this.picture.classList.add('hero');
        }
        
        this.picture.style.left = this.x + 'px';
        this.picture.style.top = this.y + 'px';
        document.getElementById('scene1').appendChild(this.picture);
        
        this.healthBar = document.createElement('div');
        this.healthBar.className = 'health-bar';
        this.healthBar.innerHTML = `
            <div class="health-fill"></div>
            <div class="health-text">${this.health}</div>
        `;
        this.picture.appendChild(this.healthBar);
        this.updateHealthBar();
    }
    
    takeDamage(amount) {
        this.health -= amount;
        if (this.health < 0) this.health = 0;
        this.updateHealthBar();
        
        this.picture.style.animation = 'damage 0.3s';
        setTimeout(() => {
            this.picture.style.animation = '';
        }, 300);
        
        if (this.health <= 0) {
            this.die();
        }
    }
    
    updateHealthBar() {
        const healthFill = this.picture.querySelector('.health-fill');
        const healthText = this.picture.querySelector('.health-text');
        if (healthFill && healthText) {
            const percent = (this.health / this.maxHealth) * 100;
            healthFill.style.width = percent + '%';
            healthText.textContent = this.health;
            
            if (percent > 70) healthFill.style.background = '#2ecc71';
            else if (percent > 30) healthFill.style.background = '#f39c12';
            else healthFill.style.background = '#e74c3c';
        }
    }
    
    die() {
        this.isActive = false;
        this.picture.style.animation = 'death 0.5s forwards';
        setTimeout(() => {
            if (this.picture.parentNode) {
                this.picture.remove();
            }
        }, 500);
    }
    
    f_move() {
        if (!this.isActive) return false;
        
        this.x += this.step;
        
        this.velocityY += this.gravity;
        this.y += this.velocityY;
        
        if (this.y >= this.groundLevel) {
            this.y = this.groundLevel;
            this.velocityY = 0;
            this.isOnGround = true;
        } else {
            this.isOnGround = false;
        }
        
        if (this.x < 0) {
            this.x = 0;
            if (this.isEnemy) this.step *= -1;
        }
        if (this.x > worldWidth - 100) {
            this.x = worldWidth - 100;
            if (this.isEnemy) this.step *= -1;
        }
        
        const screenX = this.x - backgroundPosition;
        this.picture.style.left = screenX + 'px';
        this.picture.style.top = this.y + 'px';
        
        if (this.step > 0) {
            this.picture.style.transform = 'scaleX(1)';
        } else if (this.step < 0) {
            this.picture.style.transform = 'scaleX(-1)';
        }
        
        return true;
    }
    
    checkCollision(other) {
        if (!this.isActive || !other.isActive) return false;
        
        return this.x < other.x + 80 &&
               this.x + 80 > other.x &&
               this.y < other.y + 80 &&
               this.y + 80 > other.y;
    }
}