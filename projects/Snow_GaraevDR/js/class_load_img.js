class load_img{
    dx;
    dy;//векторы скорости 
    x;
    y;//координаты объекта
    w;
    h;//ширина высота объекта
    txt;//текст задания
    collis;//может ли объект сталкиваться
    otvet;//правильный ли ответ
    pause=0;//когда нужно удалить объект (0-бесконечный цикл, 1-остановить на последнем кадре, -1-удалить после последнего кадра)
    img;//картинка
    posX = 0;//спрайт анимация
    count = 0;//спрайт анимация
    life = 1;
    constructor(){
        this.img = new Image();
    }
    f_load_img(){
        //ctx.drawImage(this.img,this.x,this.y,this.w,this.h);
        ctx.drawImage(this.img,this.posX,0,this.img.height,this.img.height,this.x,this.y,this.w,this.h);
        if (this.txt != ''){
            ctx.strokeStyle = 'white';
            ctx.fillStyle = 'black';
            ctx.font = "bold 25px Arial";
            ctx.textAlign = 'center';    
            ctx.fillText (this.txt, this.x+this.w/2, this.y);
            ctx.strokeText(this.txt, this.x+this.w/2, this.y);
        }
    }
    f_move(){
        
    }
    f_move_hand(){
        
    }
    f_prov_zony(){
        
    }
    
}