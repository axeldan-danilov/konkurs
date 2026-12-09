class c_answer extends c0 {
    constructor(count, время) {
        super(count, время);
        this.value = 0;
        this.isCorrect = false;
        this.speed = 0.2 + Math.random() * 0.2;
        this.colorClass = this.colorClass || 'color' + (Math.floor(Math.random() * 4) + 1);
    }
    
    f0() {
        super.f0();
        if (this.colorClass && !this.picture.classList.contains(this.colorClass)) {
            this.picture.classList.add(this.colorClass);
        }
        this.picture.style.color = 'white';
    }
    
    f1() {
        this.y += this.speed;
        if (this.y > window.innerHeight + 100) {
            this.удалить_объект();
        }
    }
}