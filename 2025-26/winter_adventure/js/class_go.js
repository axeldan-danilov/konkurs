class c_go extends c_draw{
    f_move(){
        super.f_move(); 
        //if(this.y<window.innerHeight*0.8){
            this.gravity += wB/100;
            this.y+=this.gravity;
        /* }else{
            this.gravity = 0;
        } */
        this.x+=this.step;
        if(this.x > window.innerWidth) this.x = 0;
        if(this.x < 0) this.x = window.innerWidth;
    }
}