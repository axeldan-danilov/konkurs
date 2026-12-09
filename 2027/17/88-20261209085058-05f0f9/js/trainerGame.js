class Game {
    constructor() {
        this.nodes = [];
        this.score = 0;
        this.hp = 3;
        this.lvl = 1;
        this.targetAns = 0;
        this.lt = 0;
        this.spawnTimer = 0;
        this.snd = new AudioEngine();

        this.bgCan = document.getElementById('bg-canvas');
        this.bgCtx = this.bgCan.getContext('2d');
        this.stars = [];

        this.init();
    }

    init() {
        window.addEventListener('resize', () => {
            this.bgCan.width = window.innerWidth;
            this.bgCan.height = window.innerHeight;
            this.initStars();
        });
        window.dispatchEvent(new Event('resize'));

        document.getElementById('start-btn').onclick = () => {
            this.snd.res();
            this.start();
        };
    }

    initStars() {
        this.stars = [];
        for (let i = 0; i < 100; i++) {
            this.stars.push({
                x: Math.random() * this.bgCan.width,
                y: Math.random() * this.bgCan.height,
                s: Math.random() * 2
            });
        }
    }

    start() {
        document.getElementById('start-screen').classList.add('hidden');
        this.newTarget();
        requestAnimationFrame(t => this.loop(t));
    }

    newTarget() {
        const p = Math.floor(Math.random() * (this.lvl + 3)); // Усложнение с уровнем
        this.targetAns = Math.pow(2, p);
        document.getElementById('target-p').innerText = p;
    }

    spawn() {
        const isRight = Math.random() > 0.7;
        let val;
        if (isRight) {
            val = this.targetAns;
        } else {
            let fakeP;
            do { fakeP = Math.floor(Math.random() * 10); }
            while (Math.pow(2, fakeP) === this.targetAns);
            val = Math.pow(2, fakeP);
        }

        const speed = 100 + (this.lvl * 20);
        const node = {
            val: val,
            isCorrect: (val === this.targetAns),
            x: Math.random() * (window.innerWidth - 100) + 10,
            y: -100,
            speed: speed,
            el: document.createElement('div')
        };

        node.el.className = 'data-node';
        node.el.innerText = val;
        node.el.style.left = node.x + 'px';
        node.el.onclick = () => this.handleHit(node);
        document.body.appendChild(node.el);
        this.nodes.push(node);
    }

    handleHit(node) {
        if (node.val === this.targetAns) {
            this.score += 10;
            this.snd.playCoin();
            if (this.score % 50 === 0) this.lvl++;
            this.newTarget();
            this.nodes.forEach(n => n.isCorrect = (n.val === this.targetAns));
        } else {
            this.dmg();
        }
        this.removeNode(node);
        this.updUI();
    }

    removeNode(node) {
        node.el.remove();
        this.nodes = this.nodes.filter(n => n !== node);
    }

    dmg() {
        this.hp--;
        this.snd.playHit();
        this.updUI();
        if (this.hp <= 0) this.gameOver();
    }

    gameOver() {
        document.getElementById('over-screen').classList.remove('hidden');
        document.getElementById('final-score').innerText = this.score;
    }

    loop(ts) {
        if (this.hp <= 0) return;
        const dt = (ts - this.lt) / 1000;
        this.lt = ts;

        this.bgCtx.fillStyle = '#000';
        this.bgCtx.fillRect(0, 0, this.bgCan.width, this.bgCan.height);
        this.bgCtx.fillStyle = '#0f0';
        this.stars.forEach(s => {
            s.y += s.s;
            if (s.y > this.bgCan.height) s.y = 0;
            this.bgCtx.fillRect(s.x, s.y, s.s, s.s);
        });

        this.spawnTimer += dt;
        if (this.spawnTimer > 1.2 / (this.lvl * 0.5 + 1)) {
            this.spawn();
            this.spawnTimer = 0;
        }

        for (let i = this.nodes.length - 1; i >= 0; i--) {
            const n = this.nodes[i];
            n.y += n.speed * dt;
            n.el.style.top = n.y + 'px';

            if (n.y > window.innerHeight) {
                if (n.val === this.targetAns) this.dmg();
                this.removeNode(n);
            }
        }
        requestAnimationFrame(t => this.loop(t));
    }

    updUI() {
        document.getElementById('score').innerText = this.score;
        document.getElementById('lvl').innerText = this.lvl;
        document.getElementById('hp').innerText = "❤".repeat(Math.max(0, this.hp));
    }
}
const game = new Game();