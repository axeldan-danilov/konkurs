class c_answer extends c0{
    constructor(count, время, value, isRight){
        super(count, время);
        this.value = value;
        this.isRight = isRight;
    }
    
    f1(){
        this.вперед(window.innerHeight * 0.003); // просто падает вниз

        // ограничение по X
        this.x = Math.max(
            this.w / 2,
            Math.min(this.x, window.innerWidth - this.w / 2)
        );

        // если ответ упал за экран — удалить
        if(this.y > window.innerHeight + this.h){
            this.удалить_объект();
        }
    }
}
