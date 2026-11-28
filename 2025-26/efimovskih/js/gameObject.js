class GameObject {
    constructor(x, y, width, height, className) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.element = document.createElement('div');
        this.element.className = `game-object ${className}`;
        this.updateStyle();
    }
    
    updateStyle() {
        this.element.style.position = 'absolute';
        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
        this.element.style.width = this.width + 'px';
        this.element.style.height = this.height + 'px';
    }
    
    update() {
        this.updateStyle();
    }
    
    remove() {
        this.element.remove();
    }
}