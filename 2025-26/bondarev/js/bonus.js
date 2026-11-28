class Bonus {
  constructor() {
    this.streak = 0;
    this.doubleDamage = false;
  }

  correct() {
    this.streak++;
    if (this.streak === 3) {
      this.doubleDamage = true;
      this.streak = 0;
    }
  }

  wrong() {
    this.streak = 0;
  }

  getMultiplier() {
    if (this.doubleDamage) {
      this.doubleDamage = false;
      return 2;
    }
    return 1;
  }
}