class c_draw{
    x=0;
    y=0;
    step=0;
    gravity = 0;
    jump=false;
    jump_speed = 0;
    collisionHoriz = false;
    constructor(x,y,step,count,classes){
        let d0 = document.createElement('div');
        d0.className = 'personaj';
        d0.setAttribute('id','id'+count);
        d0.style.width = wB + 'px';
        d0.style.height = wB + 'px';
        for(let value of classes) d0.classList.add(value);
        scene1.appendChild(d0);
        this.picture = d0;
        this.x=x;
        this.y=y;
        this.step=step;
    }
    f_move(){
        this.picture.style.left = this.x + 'px';
        this.picture.style.top = this.y + 'px';
        if(this.step>0) this.picture.style.transform = 'scaleX(1)';
        if(this.step<0) this.picture.style.transform = 'scaleX(-1)';
        if(this.y>window.innerHeight) this.удалить();
    }
    удалить(){
        this.picture.remove();
        delete obj[this.picture.getAttribute('id')];
    }

    f_collide(other){
        //если столкнулись с other
        if(this.f_collide_status(this.x,this.y,other.x,other.y)){
            let collVert = this.f_collide_status(this.x-this.step,this.y,other.x,other.y);
            let collHoriz = this.f_collide_status(this.x,this.y-this.gravity-this.jump_speed,other.x,other.y);
            //если столкновение только по вертикали или упираемся точно в верхний угол препятствия)
            if(collVert){ 
                this.y-=this.gravity+this.jump_speed;
                //обнулить ускорения и разрешить новый прыжок 
                if(Math.abs(Math.atan2(other.x-this.x,other.y-this.y)*180/Math.PI)<135) this.jump = false;
                this.jump_speed = 0;
                this.gravity = 0;                
            }else if(collHoriz){
                //если стокновение только по горизонтали
                this.x -= this.step;
                this.collisionHoriz=true;
                
            }
            return true;
        }else{
            return false;
        }
    }
    f_collide_status(x1,y1,x2,y2){
        let w1=wB*0.93;
        let w2=wB*0.93;
        let h1=wB*0.93;
        let h2=wB*0.93;
        return (x1 <= x2 + w2) && (x2 <= x1 + w1) && (y1 <= y2 + h2) && (y2 <= y1 + h1);
    }
    f_collide_status_circul(x1,y1,x2,y2){
        let dx = x1 - x2;
        let dy = y1 - y2;
        let r = wB;
        let c = (dx**2 + dy**2)**0.5;
        if(c < r){
            return true;
        }else{
            return false;
        }
    }
}