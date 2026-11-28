class c_opponent_speed extends c0{
    f1(){
        this.вперед(1);
        if(time%40==0) this.alpha = Math.random()*120-60;
    }
}