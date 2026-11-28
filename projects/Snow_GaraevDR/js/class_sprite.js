class sprite_anim extends load_move{  
    f_load_img(){       
        if (this.count+1 < (this.img.width/this.img.height)){//если конец анимации, то оставить последний кадр
            this.count++;
        }else{
            if (this.pause==0){//если цикл бесконечный
                this.count = 0;
            }else{
                if(this.pause<-1){//повторить от pause до -1 раз
                    this.count = 0;
                    this.pause++;
                }
            }
        }
        this.posX = this.img.height*this.count;
        ctx.drawImage(this.img,this.posX,0,this.img.height,this.img.height,this.x,this.y,this.w,this.h);
    }
}