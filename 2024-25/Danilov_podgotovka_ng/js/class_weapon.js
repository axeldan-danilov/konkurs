class c_weapon extends c0{
    n_count = 1;
    f1(){
        if(typeof(obj['id'+this.n_count])!='undefined'){
            if(obj['id'+this.n_count].picture.className.indexOf('opponent')>=0){
                if(this.x<window.innerWidth*0.9 || obj['id'+this.n_count].x<window.innerWidth*0.9)
                    this.x += ((obj['id'+this.n_count].x+obj['id'+this.n_count].w/2) - this.x) / 20;
            }else{
                while(obj['id'+this.n_count].picture.className.indexOf('opponent')<0 && this.n_count<count && typeof(obj['id'+(parseInt(this.n_count)+1)])!='undefined')
                    this.n_count++;
            }
        }else{
            while(typeof(obj['id'+this.n_count])=='undefined' && this.n_count<count)
                this.n_count++;
        }
    }
}