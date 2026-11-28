class Equation {
    constructor() {
        this.equations = [
            { question: "2x + 5 = 15", correct: 5, wrong: [10, 8, 3] },
            { question: "3x - 7 = 8", correct: 5, wrong: [3, 7, 10] },
            { question: "4x = 20", correct: 5, wrong: [4, 10, 6] },
            { question: "x/2 = 6", correct: 12, wrong: [3, 8, 10] },
            { question: "5x + 3 = 18", correct: 3, wrong: [4, 2, 5] },
            { question: "2(x + 3) = 16", correct: 5, wrong: [10, 7, 3] },
            { question: "x/3 = 4", correct: 12, wrong: [7, 9, 15] },
            { question: "x - 8 = 12", correct: 20, wrong: [4, 16, 24] },
            { question: "2x - 5 = 11", correct: 8, wrong: [3, 6, 10] }
        ];
        this.usedEquations = [];
    }
    
    getRandomEquation() {
        // Если все уравнения использованы, начинаем заново
        if (this.usedEquations.length >= this.equations.length) {
            this.usedEquations = [];
        }
        
        let available = [];
        for (let i = 0; i < this.equations.length; i++) {
            if (!this.usedEquations.includes(i)) {
                available.push(i);
            }
        }
        
        if (available.length === 0) return this.equations[0];
        
        const randomIndex = available[Math.floor(Math.random() * available.length)];
        this.usedEquations.push(randomIndex);
        this.current = randomIndex;
        
        return this.equations[randomIndex];
    }
    
    getCurrentEquation() {
        return this.equations[this.current];
    }
    
    getAnswerOptions() {
        const eq = this.equations[this.current];
        const options = [...eq.wrong, eq.correct];
        return this.shuffleArray(options);
    }
    
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
}