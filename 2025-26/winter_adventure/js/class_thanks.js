class c_thanks extends c_draw{
    f_move(){
        super.f_move();
        let x0 = window.innerWidth+10;
        let y0 = -10;
        let a = -Math.atan2(x0-this.x,y0-this.y)*180/Math.PI;
        if(this.x<window.innerWidth*0.9 || this.y>20){
            this.x += this.step/10*Math.cos(a);
            this.y += this.step/10*Math.sin(a);
        }else{
            this.удалить();
        }
    }
}