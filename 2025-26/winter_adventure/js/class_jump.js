class c_jump extends c_go{
    f_move(){
        super.f_move();
        if(this.jump){
            if(this.jump_speed<=0) this.jump_speed += wB/100;
            this.y += this.jump_speed;
        }
    }
    f_jump(){
        if(!this.jump){
            this.jump_speed = -wB/3;
            this.jump = true; 
        }        
    }
}