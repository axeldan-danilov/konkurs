class c_opponent extends c0{
    f1(){
        this.вперед(0.5); 
        if(time%60==0) this.alpha = Math.random()*120-60;
        if(this.picture.className.indexOf('false_obj')>=0){
            if(this.y >= window.innerHeight) {
                this.удалить_объект();
            }
        }
    }
}