class c_opponent extends c0{
    f1(){
        this.вперед(1);
        if(time%40==0) this.alpha = Math.random()*160-80;
        if(this.picture.className.indexOf('false_obj')>=0){
            if(this.y >= window.innerHeight) {
                // Просто удаляем объект, без проверки условий игры
                this.удалить_объект();
            }
        }
    }
}