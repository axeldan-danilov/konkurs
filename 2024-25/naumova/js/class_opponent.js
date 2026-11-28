class c_opponent extends c0{
    f1(){
        this.вперед(1);
        if(time%40==0) this.alpha = Math.random()*150-80;
        // if(this.picture.className.indexOf('false_obj')>=0){
        //     if(this.y >= window.innerHeight) alert('Ваш результат: ' + ball);
        // }
        if(ball>=30){
            pause;
            alert('Поздравляем! Вы избавились от злых снеговиков. Спасибо за помощь!');
        }
        if(ball<=-5){
            pause;
            alert('Вы проиграли. К сожалению, гномам не удалось спастись от злых снеговиков.');
        }
    }
}