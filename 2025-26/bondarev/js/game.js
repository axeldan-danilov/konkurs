class Game {
  constructor() {
    this.boss = new Boss();
    this.bonus = new Bonus();
    this.score = 0;
    this.answer = 0;
    this.time = 10;
    this.timer = null;

    this.start();
  }

  start() {
    this.bindButtons();
    this.updateUI();
    this.newQuestion();
  }

  bindButtons() {
    document.querySelectorAll(".answer").forEach(btn => {
      btn.onclick = () => this.checkAnswer(btn.textContent);
    });
  }

  newQuestion() {
    clearInterval(this.timer);
    this.time = 10;
    time.textContent = this.time;
    message.textContent = "";

    this.startTimer();

    let a = Math.floor(Math.random() * 10) + 1;
    let b = Math.floor(Math.random() * 10) + 1;
    let ops = ["+", "-", "*", "/"];
    let op = ops[Math.floor(Math.random() * ops.length)];

    if (op === "/") a *= b;

    this.answer = eval(`${a}${op}${b}`);
    question.textContent = `${a} ${op} ${b} = ?`;

    let vars = [
      this.answer,
      this.answer + 1,
      this.answer - 1
    ].sort(() => Math.random() - 0.5);

    document.querySelectorAll(".answer")
      .forEach((b, i) => b.textContent = vars[i]);
  }

  startTimer() {
    this.timer = setInterval(() => {
      this.time--;
      time.textContent = this.time;

      if (this.time === 0) {
        this.boss.heal(10);
        message.textContent = "⏳ Время вышло!";
        this.next();
      }
    }, 1000);
  }

  checkAnswer(value) {
    clearInterval(this.timer);

    if (value == this.answer) {
      this.bonus.correct();
      let m = this.bonus.getMultiplier();
      this.boss.damage(10 * m);
      this.score += 10 * m;

      message.textContent =
        m === 2 ? "🔥 УДВОЕННЫЙ УРОН!" : "✅ Верно!";
    } else {
      this.bonus.wrong();
      this.boss.heal(5);
      message.textContent = "❌ Ошибка!";
    }

    this.next();
  }

  next() {
    this.updateUI();
    this.checkEnd();
    this.newQuestion();
  }

  updateUI() {
    bossHp.textContent = this.boss.hp;
    score.textContent = this.score;
  }

  checkEnd() {
    if (this.boss.hp <= 0) {
      alert("🎉 Победа! Босс побеждён!");
      location.reload();
    }
    if (this.boss.hp >= 250) {
      alert("💀 Поражение! Учи математику!");
      location.reload();
    }
  }
}