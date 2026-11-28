class c_saw extends c0{
    deltaAlpha = 0;
    f1(){        
        let x0 = this.направляющий.x;
        let y0 = this.направляющий.y;
        let r = this.направляющий.w/2+80;
        this.x = r*Math.cos(this.deltaAlpha) + x0;
        this.y = r*Math.sin(this.deltaAlpha) + y0;
        this.deltaAlpha+=0.15;
    }
}