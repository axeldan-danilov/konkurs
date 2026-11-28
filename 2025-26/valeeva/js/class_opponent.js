class c_opponent extends c0 {
    constructor(count, время) {
        super(count, время);
        let currentScore = typeof window.ball !== 'undefined' ? window.ball : 0;
        let baseSpeed = 0.7;  
        if (currentScore > 50) baseSpeed = 0.84;  
        if (currentScore > 100) baseSpeed = 0.98;  
        if (currentScore > 150) baseSpeed = 1.12;  
        if (currentScore > 200) baseSpeed = 1.26;  
        if (currentScore > 300) baseSpeed = 1.4;  
        this.speed = baseSpeed + (Math.random() * 0.6 - 0.3);
        this.speed = Math.max(0.56, Math.min(this.speed, 2.1));  
    }
    
    f1(){
        this.вперед(this.speed);
        if(this.y > window.innerHeight + 100){
            this.удалить_объект();
        }
    }
}