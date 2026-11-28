class sprite1 
{ 
    x;
    posX = 0;
    count = 0; //коэффициент – позиция картинки в файле img
    img = new Image();
    ctx;
    select_anim=0;
    
    constructor(cvs,img)
        {
        this.ctx = cvs.getContext("2d");
        this.img.src = img;//загружаем фото
        }
            
    f_anim(x,y)
    { 
    switch (this.select_anim){
        case 0:
                this.count += 1;
                if (this.img.height*this.count > (this.img.width-this.img.height/2))
                   {
                   this.count = 0;
                   }
                   //console.log (x+':'+y);
                this.posX = this.img.height*this.count;
               
                this.ctx.drawImage(this.img,this.posX,0,this.img.height,this.img.height,x,y, this.img.height,this.img.height);
            break;
         case 1:
                this.count += 1;
                if (this.img.height*this.count > (this.img.width-this.img.height/2))
                   {
                   this.count -=1 ;
                   }
                   //console.log (x+':'+y);
                this.posX = this.img.height*this.count;
               
                this.ctx.drawImage(this.img,this.posX,0,this.img.height,this.img.height,x,y, this.img.height,this.img.height);
            break;
            case 2:
                this.count += 1;
                if (this.img.height*this.count > (this.img.width-this.img.height/2))
                   {
                   this.count =15 ;
                   }
                   //console.log (x+':'+y);
                this.posX = this.img.height*this.count;
               
                this.ctx.drawImage(this.img,this.posX,0,this.img.height,this.img.height,x,y, this.img.height,this.img.height);
            break;
    }
     
    }
}