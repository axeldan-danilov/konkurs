class c_lasercannon extends c0{
    q=0;
    ls=0;
    f1(){
        this.alpha = Math.atan2(cursor.x-this.x,cursor.y-this.y)*180/Math.PI;
        this.y=obj_move.y+60;
        this.x=obj_move.x;
        if(this.ls==1){
            f_creat_obj('c_laserally',0,['laserally'],this.x,this.y,{dw:0.15,dh:0.15,alpha:this.alpha,сместить:obj_move.w/2,bgcolor:bulletcolor});
        }
        if(keys.KeyQ && this.q==0){
            f_creat_obj('c_allylaser',5000,['allylaser'],this.x,this.y,{dw:0.07,dh:20,alpha:this.alpha,направляющий:this});
            this.q=1;
            this.ls=1;
            setTimeout(() => {
                this.q=0;
            }, 20000);
            setTimeout(() => {
                this.ls=0;
            }, 5000);
        }
    }
}