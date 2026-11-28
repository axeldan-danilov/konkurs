class c_opponent extends c0 {
    formula = '';
    
    constructor(count, время) {
        super(count, время);
        this.picture.style.borderRadius = '10px'; //
        
        this.generateFormula();
        this.picture.innerHTML = this.formula;
        
        this.picture.style.fontSize = '14px';
        this.picture.style.fontWeight = 'bold';
        this.picture.style.color = 'black';
        this.picture.style.textAlign = 'center';
        this.picture.style.display = 'flex';
        this.picture.style.alignItems = 'center';
        this.picture.style.justifyContent = 'center';
        this.picture.style.padding = '5px';
    }
    
    generateFormula() {
        const formulas = {
            triangle: ['S = ½·a·h', 'P = a+b+c', 'S = √(p·(p-a)·(p-b)·(p-c))', 'a² = b² + c² - 2bc·cosα'],
            square: ['S = a²', 'P = 4a', 'd = a√2', 'S = ½·d²'],
            circle: ['C = 2πr', 'S = πr²', 'L = α·r', 'S = πd²/4']
        };
        
        const wrongFormulas = [
            'S = a·b', 'P = 2(a+b)', 'V = a³', 'S = 2πr', 
            'P = πr', 'S = ½·a·b', 'd = 2a', 'C = πr²'
        ];
        
        if (Math.random() < 0.7) {
            const shape = ['triangle', 'square', 'circle'][Math.floor(Math.random() * 3)];
            this.formula = formulas[shape][Math.floor(Math.random() * formulas[shape].length)];
        } else {
            this.formula = wrongFormulas[Math.floor(Math.random() * wrongFormulas.length)];
        }
    }
    
    f1() {
        this.bnepe(2); // 
    }
    
    bnepe(speed) {
        this.y += speed;
        if (this.y > window.innerHeight) {
            this.удалить_объект();
        }
    }
}