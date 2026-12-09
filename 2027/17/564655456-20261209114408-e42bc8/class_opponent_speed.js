class c_opponent_speed extends c0{
    f1(){
        this.вперед(2);
        if(time%40==0) this.alpha = Math.random()*160-80;
    }
}