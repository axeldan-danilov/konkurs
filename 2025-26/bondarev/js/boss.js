class Boss {
  constructor() {
    this.hp = 200;
  }

  damage(value) {
    this.hp -= value;
  }

  heal(value) {
    this.hp += value;
  }
}