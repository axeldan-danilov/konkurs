class c_answer extends c0{
    xspeed = 3;
    f1(){
        this.y += speed;
        if(this.y >= window.innerHeight) this.удалить_объект();
        if(t == 1){
            this.x += this.xspeed;
            if(time%50==0){
                this.xspeed *=-1;
            }
        }
        
    }
}