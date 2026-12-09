class c_bonus extends c0 {
    constructor(count, время) {
        super(count, время);
        this.x = Math.random() * window.innerWidth;
        this.y = -100;
        this.speedY = 0.25 + Math.random() * 0.1;
        this.waveAmplitude = 50 + Math.random() * 70;
        this.waveFrequency = 0.025 + Math.random() * 0.015;
        this.waveTime = Math.random() * 10;
        this.centerX = this.x;
        this.rotationSpeed = (Math.random() - 0.5) * 0.6;
        this.currentRotation = 0;
        this.pulseTime = 0;
        this.pulseSpeed = 0.035 + Math.random() * 0.015;
        this.baseSize = window.innerWidth * 0.045;
        this.w = this.baseSize;
        this.h = this.baseSize;
        this.isStarBonus = true;
        if (this.timerID) {
            clearTimeout(this.timerID);
            this.timerID = null;
        }
    }
    f0() {
        super.f0();
        this.currentRotation += this.rotationSpeed;
        this.pulseTime += this.pulseSpeed;
        const pulseScale = Math.sin(this.pulseTime) * 0.04 + 1.0;
        const glowTime = Date.now() * 0.0003;
        const glowIntensity = Math.sin(glowTime) * 0.25 + 0.75;
        const glowSize = 8 + glowIntensity * 12;
        this.picture.style.transform = `
            rotate(${this.currentRotation}deg) 
            scale(${pulseScale})
        `;
        this.picture.style.filter = `
            brightness(1.05) 
            drop-shadow(0 0 ${glowSize}px rgba(255, 215, 0, ${glowIntensity}))
        `;
    }
    
    f1() {
        this.y += this.speedY;
        this.waveTime += this.waveFrequency;
        const waveOffset = Math.sin(this.waveTime) * this.waveAmplitude;
        const targetX = this.centerX + waveOffset;
        this.x += (targetX - this.x) * 0.08;
        const halfWidth = this.w / 2;
        const minX = halfWidth + 15;
        const maxX = window.innerWidth - halfWidth - 15;
        if (this.x < minX) {
            this.x = minX;
            this.centerX = this.x + this.waveAmplitude * 0.3;
        } else if (this.x > maxX) {
            this.x = maxX;
            this.centerX = this.x - this.waveAmplitude * 0.3;
        }
        const verticalBob = Math.sin(this.waveTime * 1.3) * 1;
        const finalY = this.y + verticalBob;
        this.picture.style.top = (finalY - this.h/2) + 'px';
        if (this.y > window.innerHeight + 200) {
            this.y = -100;
            this.x = Math.random() * window.innerWidth;
            this.centerX = this.x;
            this.picture.style.opacity = '0';
            setTimeout(() => {
                if (this.picture) {
                    this.picture.style.opacity = '1';
                }
            }, 100);
        }
    }
    удалить_объект() {
        if (this.timerID) {
            clearTimeout(this.timerID);
            this.timerID = null;
        }
        delete obj[this.picture.getAttribute('id')];
        if (this.picture && this.picture.parentNode) {
            this.picture.remove();
        }
    }
}