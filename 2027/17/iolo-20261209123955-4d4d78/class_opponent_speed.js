class c_opponent_speed extends c0{
    f1(){
        this.вперед(3);
        if(time%40==0) this.alpha = Math.random()*160-80;
        
        if(this.picture.className.indexOf('false_obj')>=0){
            if(this.y >= window.innerHeight) {
                alert('Планктон украл формулу! Игра окончена. Ваш счет: ' + ball);
                location.reload();
            }
        }
    }
}