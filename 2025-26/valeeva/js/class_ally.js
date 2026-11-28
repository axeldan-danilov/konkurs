class c_ally extends c0 {
    constructor(count, время) {
        super(count, время);
        this.isMissed = false; 
    }
    
    f1() {
        this.вперед(10);
        if (this.y < -100 || this.x < -100 || this.x > window.innerWidth + 100) {
            if (!this.isMissed) {
                this.isMissed = true;
                
                if (window.hitStreak > 0) {
                    window.hitStreak = 0;
                    window.missCounter++;

                    f_creat_obj('c0', 300, [], this.x, this.y, {
                        dw: 1.5,
                        dh: 1.5,
                        txt: '💔',
                        color: '#FF0000'
                    });
                    
                    updateStreakDisplay();
                }
            }
            this.удалить_объект();
        }
    }
}