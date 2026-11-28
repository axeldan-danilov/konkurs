class c_bang extends c0{
    f1(){        
        let d = Math.random()*4+2;
        f_creat_obj('c0',300,['ally1'],this.x+Math.random()*120-60,this.y+Math.random()*80-40,{dw:1/d,dh:1/d,alpha:Math.random()*360});
    }
}