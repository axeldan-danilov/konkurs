class c_opponent_speed extends c0{
    f1(){
        this.вперед(0.5);
        if(time%20==0) this.alpha = Math.random()*160-60;
    }
}