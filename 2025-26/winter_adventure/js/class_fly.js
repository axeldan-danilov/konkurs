class c_fly extends c_jump{
    f_move(){
        super.f_move();

        if(this.jump){
            this.picture.classList.add('fly');
            if(Math.random()*10>4) this.jump_speed-=Math.random()*4;  
        }else{
            this.picture.classList.remove('fly');
        }

    }
}