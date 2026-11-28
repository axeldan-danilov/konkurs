class MathQuiz {
    constructor() {
        this.operations = ['+', '-', '*', '/'];
        this.currentProblem = null;
        this.answers = [];
    }

    generateMathProblem() {
        let maxNumber = 10 + (window.level * 3);
        let useParentheses = window.level >= 3; 
        let useDivision = window.level >= 2; 
        let problemText = "";
        let correctAnswer = 0;
        try {
            if (useParentheses && Math.random() > 0.3) {
            
                let a = Math.floor(Math.random() * maxNumber) + 1;
                let b = Math.floor(Math.random() * Math.min(10, maxNumber/2)) + 1;
                let c = Math.floor(Math.random() * Math.min(10, maxNumber/2)) + 1;
                let op1, op2;
                let availableOps1 = ['+', '-'];

                if (useDivision) availableOps1.push('/');
                availableOps1.push('*');
                op1 = availableOps1[Math.floor(Math.random() * availableOps1.length)];
                let availableOps2 = ['+', '-'];

                if (useDivision) availableOps2.push('/');
                availableOps2.push('*');
                op2 = availableOps2[Math.floor(Math.random() * availableOps2.length)];
                if (Math.random() > 0.5) {
                    problemText = `(${a} ${op1} ${b}) ${op2} ${c}`;
                } else {
                    problemText = `${a} ${op2} (${b} ${op1} ${c})`;
                }
            } 
            else {
                let a = Math.floor(Math.random() * maxNumber) + 1;
                let b = Math.floor(Math.random() * Math.min(10, maxNumber/2)) + 1;
                let availableOps = ['+', '-'];

                if (window.level >= 2) availableOps.push('*');
                if (useDivision) availableOps.push('/');
                let op = availableOps[Math.floor(Math.random() * availableOps.length)];

                if (op === '/') {
                    let divisors = [];
                    for (let i = 1; i <= a; i++) {
                        if (a % i === 0) divisors.push(i);
                    }
                    b = divisors[Math.floor(Math.random() * divisors.length)] || 1;
                    if (b === 0) b = 1;
                    problemText = `${a} ÷ ${b}`;
                    correctAnswer = a / b;
                } else if (op === '*') {
                    a = Math.floor(Math.random() * Math.min(8, maxNumber/2)) + 1;
                    b = Math.floor(Math.random() * Math.min(8, maxNumber/2)) + 1;
                    problemText = `${a} × ${b}`;
                    correctAnswer = a * b;
                } else {
                    problemText = `${a} ${op} ${b}`;
                    correctAnswer = op === '+' ? a + b : a - b;
                }
            }
            if (correctAnswer === 0) {
                let expression = problemText
                    .replace(/÷/g, '/')
                    .replace(/×/g, '*');
                correctAnswer = eval(expression);
                if (!Number.isInteger(correctAnswer)) {
                    correctAnswer = Math.round(correctAnswer * 100) / 100;
                }
            }
        } catch (e) {
            console.error('Ошибка генерации примера:', e);
            let a = Math.floor(Math.random() * 10) + 1;
            let b = Math.floor(Math.random() * 10) + 1;
            let op = ['+', '-'][Math.floor(Math.random() * 2)];
            problemText = `${a} ${op} ${b}`;
            correctAnswer = eval(problemText);
        }
        let answers = [correctAnswer];
        let attempts = 0;
        while (answers.length < 3 && attempts < 50) {
            attempts++;
            let deviation;
            
            if (Number.isInteger(correctAnswer)) {
                deviation = Math.floor(Math.random() * 5) + 1;
                if (Math.random() > 0.5) deviation = -deviation;
                let wrongAnswer = correctAnswer + deviation;
    
                if (wrongAnswer !== correctAnswer && 
                    !answers.includes(wrongAnswer) && 
                    wrongAnswer >= 0) {
                    answers.push(wrongAnswer);
                }
            } else {

                deviation = (Math.random() * 2 + 0.5).toFixed(2);
                if (Math.random() > 0.5) deviation = -parseFloat(deviation);
                let wrongAnswer = (parseFloat(correctAnswer) + parseFloat(deviation)).toFixed(2);
                wrongAnswer = parseFloat(wrongAnswer);
                
                if (wrongAnswer !== correctAnswer && 
                    !answers.includes(wrongAnswer) && 
                    wrongAnswer >= 0) {
                    answers.push(wrongAnswer);
                }
            }
        }
        
        if (answers.length < 3) {
            answers.push(correctAnswer + 1);
            answers.push(correctAnswer - 1);
            answers = [...new Set(answers)].slice(0, 3);
        }
        
        answers = answers.sort(() => Math.random() - 0.5);
        answers = answers.map(answer => {
            if (typeof answer === 'number' && !isNaN(answer)) {
                return answer;
            }
            return 0;
        });
        
        this.currentProblem = {
            text: problemText,
            correct: correctAnswer,
            answers: answers.slice(0, 3)
        };
        
        return this.currentProblem;
    }
}

window.mathQuiz = new MathQuiz();