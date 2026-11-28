class c_opponent extends c_go{
    constructor(x,y,step,count,classes){
        super(x,y,step,count,classes);
    }
     f_move(){
        super.f_move(); 
        if(this.collisionHoriz){
            this.step = -this.step;
            this.x += this.step;
            this.collisionHoriz = false;
        } 
     }
}