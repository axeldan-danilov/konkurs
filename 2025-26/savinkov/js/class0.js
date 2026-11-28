class Circle {
    constructor(id) {
        this.id = id;
        
        this.x = Math.random() * window.innerWidth * 0.9;
        this.y = window.innerHeight / 2;
        
        this.size = window.innerHeight * 0.04;
        
        this.angle = Math.random() * 360;
        
        let binaryNumbers = ['1', '10', '11', '100', '101', '110', '111'];
        let randomIndex = Math.floor(Math.random() * binaryNumbers.length);
        let binaryNum = binaryNumbers[randomIndex];
        
        this.decimalValue = parseInt(binaryNum, 2);
        
        this.element = document.createElement('div');
        this.element.className = 'circle';
        this.element.id = 'circle' + id;
        this.element.innerHTML = this.decimalValue;
        
        this.element.onclick = () => this.onClick();
        
        let gameArea = document.getElementById('scene1');
        if (gameArea) {
            gameArea.appendChild(this.element);
        }
        
        setTimeout(() => {
            if (this.element.parentNode) {
                this.element.remove();
            }
            if (objects['obj' + this.id]) {
                delete objects['obj' + this.id];
            }
        }, 100000);
    }
    
    updatePosition() {
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
        this.element.style.width = this.size + 'px';
        this.element.style.height = this.size + 'px';
    }
    
    move() {
        if (time % 50 == 0) {
            this.angle = Math.random() * 360;
        }
        
        let speed = 1.5;
        this.x += speed * Math.sin(this.angle * Math.PI / 180);
        this.y += speed * Math.cos(this.angle * Math.PI / 180);
        
        if (this.x < 0) this.x = 0;
        if (this.x > window.innerWidth - this.size) this.x = window.innerWidth - this.size;
        if (this.y < 0) this.y = 0;
        if (this.y > window.innerHeight - this.size) this.y = window.innerHeight - this.size;
    }
    
    onClick() {
        let centerBinary = document.getElementById('osn').textContent;
        let correctDecimal = parseInt(centerBinary, 2);
        
        let isCorrect = (this.decimalValue === correctDecimal);
        
        if (isCorrect) {
            this.element.classList.add('correct');
            
            // Удаляем дополнительные шарики при правильном ответе (до 3 шариков)
            let removedCount = 0;
            for(let key in objects) {
                if (removedCount >= 3) break;
                
                if (objects[key] && objects[key].id !== this.id) {
                    objects[key].element.classList.add('incorrect');
                    
                    setTimeout(() => {
                        if (objects[key].element.parentNode) {
                            objects[key].element.remove();
                        }
                        delete objects[key];
                    }, 500);
                    
                    removedCount++;
                }
            }
            
            // С шансом 30% создаем звезду на месте шарика
            if (Math.random() < 0.3) {
                createStar(this.x, this.y);
            }
        } else {
            this.element.classList.add('incorrect');
        }
        
        updateScore(isCorrect);
        
        setTimeout(() => {
            if (this.element.parentNode) {
                this.element.remove();
            }
            if (objects['obj' + this.id]) {
                delete objects['obj' + this.id];
            }
        }, 1000);
    }
}

// Класс для звездочек-бонусов
class Star {
    constructor(id, x, y) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.size = window.innerHeight * 0.03;
        this.speed = 3;
        this.angle = Math.random() * 360;
        
        this.element = document.createElement('div');
        this.element.className = 'star';
        this.element.id = id;
        this.element.innerHTML = '★';
        this.element.style.fontSize = this.size + 'px';
        
        this.element.onclick = () => this.onClick();
        
        let gameArea = document.getElementById('scene1');
        if (gameArea) {
            gameArea.appendChild(this.element);
        }
        
        // Автоматическое удаление через 15 секунд
        setTimeout(() => {
            this.remove();
        }, 15000);
    }
    
    updatePosition() {
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
    }
    
    move() {
        // Движение по случайной траектории
        if (time % 80 == 0) {
            this.angle = Math.random() * 360;
        }
        
        this.x += this.speed * Math.sin(this.angle * Math.PI / 180);
        this.y += this.speed * Math.cos(this.angle * Math.PI / 180);
        
        // Отскок от границ
        if (this.x < 0 || this.x > window.innerWidth - this.size) {
            this.angle = -this.angle;
        }
        if (this.y < 50 || this.y > window.innerHeight - 100) {
            this.angle = 180 - this.angle;
        }
    }
    
    onClick() {
        // Даем бонус за сбор звезды
        updateScore(true, true);
        
        // Создаем эффект сбора
        this.element.style.transition = 'all 0.5s';
        this.element.style.transform = 'scale(2)';
        this.element.style.opacity = '0';
        
        setTimeout(() => {
            this.remove();
        }, 500);
    }
    
    remove() {
        if (this.element.parentNode) {
            this.element.remove();
        }
        if (stars[this.id]) {
            delete stars[this.id];
        }
    }
}