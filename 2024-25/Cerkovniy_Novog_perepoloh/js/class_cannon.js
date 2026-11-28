class c_cannon extends c0{
    f1(){
        this.x=obj_move.x-50;
        this.y=obj_move.y;
        if(time%20==0)f_creat_obj('c_ally',0,['ally'],this.x,this.y,{dw:0.07,dh:0.07,alpha:obj_move.alpha+Math.random()*10-5,сместить:this.w/2,bgcolor:bulletcolor});
        if(time%20==0)f_creat_obj('c_ally',0,['ally'],this.x,this.y,{dw:0.07,dh:0.07,alpha:obj_move.alpha+Math.random()*10-5,сместить:this.w/2,bgcolor:bulletcolor});
        if(time%20==0)f_creat_obj('c_ally',0,['ally'],this.x,this.y,{dw:0.07,dh:0.07,alpha:obj_move.alpha+Math.random()*10-5,сместить:this.w/2,bgcolor:bulletcolor});
    }
}