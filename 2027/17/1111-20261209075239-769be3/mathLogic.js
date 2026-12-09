class MathCore {
    static getQuestion(level) {
        const maxPower = Math.min(level + 3, 12);
        const power = Math.floor(Math.random() * maxPower);
        return {
            p: power,
            ans: Math.pow(2, power)
        };
    }
}