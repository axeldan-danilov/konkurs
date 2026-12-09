class c0{
    x = Math.random()*window.innerWidth*0.9;
    y = window.innerHeight/2;
    h = window.innerHeight*0.05;
    w = this.h;
    alpha = 0;
    constructor(count,время){
        let div_ = document.createElement('div');
        div_.className = 'personaj';
        div_.setAttribute('id','id'+count);
        if(время>0){
            this.timerID = setTimeout(function(){
                delete obj[div_.getAttribute('id')];
                div_.remove();
            },время);
        }        
        div_.setAttribute('onclick','f_click(event)');
        div_.setAttribute('onmousedown','f_mousedown(event)');
        div_.setAttribute('onmouseup','f_mouseup(event)');
        scene1.appendChild(div_);
        this.picture = div_;
    }
    f0(){
        this.picture.style.rotate = -this.alpha + 'deg';
        this.picture.style.width = this.w + 'px';
        this.picture.style.height = this.h + 'px';
        this.picture.style.left = this.x - (this.w/2) + 'px';
        this.picture.style.top = this.y - (this.h/2) + 'px';
    }
    f1(){}
    f2(){
        let n = window.innerWidth;
        let n1 = window.innerHeight;
        if(this.x<-n || this.x>2*n || this.y<-n1 || this.y>2*n1) this.удалить_объект();
    }
    идти_в(x,y){
        this.x = x;
        this.y = y;
    }
    вперед(шаг){
        let dx = шаг*Math.sin(this.alpha*Math.PI/180);
        let dy = шаг*Math.cos(this.alpha*Math.PI/180);
        this.x += dx;
        this.y += dy;
    }
    повернуться_к(obj2){
        this.alpha = Math.atan2(obj2.x-this.x,obj2.y-this.y)*180/Math.PI;
    }
    удалить_объект(){
        clearTimeout(this.timerID);
        delete obj[this.picture.getAttribute('id')];
        this.picture.remove();
    }
    вышел_за_экран(){
        if(this.x<0) return -2;
        if(this.y<0) return -1;
        if(this.x>window.innerWidth) return 2;        
        if(this.y>window.innerHeight) return 1;        
        return 0;
    }  
    столкнулись(obj2,kR,form){
        if(typeof(kR)=='undefined') kR = 1;
        let r1 = this.h;
        if(this.w<this.h) r1 = this.w;
        let r2 = obj2.h;
        if(obj2.w<obj2.h) r2 = obj2.w;
        if(((obj2.x-this.x)**2+(obj2.y-this.y)**2)**0.5 <= (r1*kR/2+r2/2)){
            return true;
        }else{
            if(typeof(form)=='undefined'){//если не задан параметр формы объекта
                return false;
            }else{
                return this.столкнулся_с_прямоугольником(obj2,kR);
            }
        }
    }
    столкнулся_с_прямоугольником(obj2,kR){
        if(typeof(kR)=='undefined') kR = 1;
        //находим точку, ближе к противнику
        let a = Math.atan2(obj2.x-this.x,obj2.y-this.y)*180/Math.PI - this.alpha;
        let k1 = 1;
        if(Math.abs(a)>90) k1 = -1;
        let dx = Math.tan(k1*a*Math.PI/180)*this.h/2;
        let dy = this.w/2/Math.tan(Math.abs(a)*Math.PI/180);
        if(Math.abs(dx)>=(this.w/2)) dx = Math.tan(a*Math.PI/180)*dy;
        if(Math.abs(dy)>=(this.h/2)) dy = dx/Math.tan(a*Math.PI/180);
        let thisX = this.x + dx*kR;
        let thisY = this.y + dy*kR;

        let r = ((obj2.w/2)**2+(obj2.h/2)**2)**0.5;
        //находим координаты углов при 0 градусов
        let k = [ 
            {   x0: obj2.x-obj2.w/2,
                y0: obj2.y+obj2.h/2   },
            {   x0: obj2.x+obj2.w/2,
                y0: obj2.y-obj2.h/2   }
        ];
        //находим координаты этих же углов при повороте фигуры на угол (alpha+alpha0)
        for(let key in k){
            let aold = Math.atan2(k[key].x0-obj2.x,k[key].y0-obj2.y)*180/Math.PI;
            k[key].x1 = obj2.x + r*Math.sin((aold+obj2.alpha)*Math.PI/180);
            k[key].y1 = obj2.y + r*Math.cos((aold+obj2.alpha)*Math.PI/180);
        }
        //находим функции для горизонтальных и вертикальных прямых, наклоненных к оси Ох на угол alpha
        for(let i=0;i<=1;i++){
            k[i].fg = thisY > k[i].y1 + Math.tan(-obj2.alpha*Math.PI/180)*(thisX-k[i].x1);
            if(obj2.alpha%90==0) k[i].fg = thisX < k[i].x1;
            if(obj2.alpha%180==0) k[i].fg = thisY > k[i].y1;
            if(obj2.alpha>=-90 && obj2.alpha<90) k[i].fg = !k[i].fg;

            k[i].fv = thisY > k[i].y1 + Math.tan((-obj2.alpha+90)*Math.PI/180)*(thisX-k[i].x1);
            if((obj2.alpha+90)%90==0) k[i].fv = thisX > k[i].x1;
            if((obj2.alpha+90)%180==0) k[i].fv = thisY > k[i].y1;
            if(obj2.alpha==-180) k[i].fv = thisX < k[i].x1;
            if(obj2.alpha>0 && obj2.alpha<=180) k[i].fv = !k[i].fv;            
        }
        if(k[0].fg && k[0].fv && !k[1].fg && !k[1].fv){
            return true;
        }else{
            return false;
        }
    }
}