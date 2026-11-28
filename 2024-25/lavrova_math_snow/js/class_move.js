class c_move extends c0{
    f1(){
        if(time%50==0) this.alpha = Math.random()*1800;
        this.вперед(1);
        if(this.x>window.innerWidth*0.6){
            this.alpha = -90;
            this.вперед(2);
        }
        if(this.y>window.innerHeight*0.6){
            this.alpha = 180;
            this.вперед(2);
        }
    }
}