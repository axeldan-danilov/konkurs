class c_stroiMat{
    constructor(d0){
        this.move = true;
        this.picture = d0;
        this.alpha = -90;
        this.x = d0.style.left;
        this.y = d0.style.top;
        let this1 = this;
        this_strM = this;
        d0.onmousedown = function(event){
            this_strM = this1;
            this1.x = d0.style.left;
            this1.y = d0.style.top;
        }
        d0.onmouseup = function(event){
            this_strM = '';
            if(this1.x==this1.picture.style.left && this1.y==this1.picture.style.top){
                this1.alpha+=90;
                this1.picture.style.rotate = this1.alpha+'deg';
            }
        }
        
    }
}