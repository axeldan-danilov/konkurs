class c_move extends c0{
    constructor(count, forceDecimalNumber = null, isCorrectAnswer = false) {
        let decimalNumber;
        
        if (forceDecimalNumber !== null) {
            decimalNumber = forceDecimalNumber;
        } else {
            const binaryNumbers = [1, 10, 11, 100, 101, 110, 111, 1000, 1001, 1010, 1011, 1100, 1101, 1110, 1111];
            const randomIndex = Math.floor(Math.random() * binaryNumbers.length);
            const binaryNumber = binaryNumbers[randomIndex];
            decimalNumber = parseInt(binaryNumber, 2); 
        }
        
        super(count, decimalNumber);
        
        if (isCorrectAnswer) {
            this.w = window.innerHeight * 0.07;
            this.h = window.innerHeight * 0.07;
        }
    }
    
    f1() {
        if(time % 40 == 0) this.alphan = Math.random() * 360;
        this.vper(1);
    }
}