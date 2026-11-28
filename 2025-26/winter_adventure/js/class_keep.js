class c_keep extends c_jump{
    tokeep = false;
    f_move(){
        super.f_move();
        if(this.collisionHoriz && this.tokeep){
            console.log('jj');
            this.jump = false;
            this.jump_speed = 0;
            this.gravity = 0;
        }else{
            this.collisionHoriz=false;
        }
    }
}