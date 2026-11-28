class c_opponent extends c0{
    constructor(count, время){
        super(count, время);

        // 25% шанс быть правильным ответом
        if(Math.random() < 0.25){
            this.value = f.answer;
        }else{
            this.value = f.answer + Math.floor(Math.random()*10 - 5);
            if(this.value <= 0) this.value = f.answer + 1;
        }
    }

    f1(){
        this.вперед(window.innerHeight * 0.002);
        // вращение астероида
        this.rotate += 2.4;

        // ограничение по X
        this.x = Math.max(
            this.w / 2,
            Math.min(this.x, window.innerWidth - this.w / 2)
        );

        // если улетел за низ экрана — удалить
        if(this.y > window.innerHeight + this.h){
            streak = 0;                                    // сброс серии
            ASTEROID_SPAWN = ASTEROID_SPAWN_BASE;          // сброс сложности
            ball = Math.max(0, ball - 1);                  // штраф -1 очко
            bonusTime -= 4000;                             // штраф -4 секунд
            this.удалить_объект();
        }
    }
}