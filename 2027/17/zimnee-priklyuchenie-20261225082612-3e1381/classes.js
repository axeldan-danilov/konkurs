class c_draw {
    constructor(x, y, width, height, color) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

class c_move extends c_draw {
    constructor(x, y, width, height, color, speed) {
        super(x, y, width, height, color);
        this.speed = speed;
    }

    move(direction) {
        switch(direction) {
            case 'up': this.y -= this.speed; break;
            case 'down': this.y += this.speed; break;
            case 'left': this.x -= this.speed; break;
            case 'right': this.x += this.speed; break;
        }
    }
}

class c_collision extends c_move {
    isColliding(other) {
        return !(
            this.x > other.x + other.width ||
            this.x + this.width < other.x ||
            this.y > other.y + other.height ||
            this.y + this.height < other.y
        );
    }
}

class c_shooting extends c_collision {
    shoot(bullets) {
        bullets.push(new c_bullet(this.x + this.width / 2, this.y, 5, 10, 'red', 5));
    }
}

class c_bullet extends c_move {
    update() {
        this.move('up');
    }
}