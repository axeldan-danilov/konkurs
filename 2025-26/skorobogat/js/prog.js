let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = false;
let oshibki = 0;
let zadanieTime = 40;
let zadanieIndex = 0;
let mouseX = 0;
let mouseY = 0;
let flashRed = 0;

const zadaniya = [
    { text: "Собирай зеленые и синие леденцы", colors: ["зеленый", "синий"] },
    { text: "Собирай фиолетовые и красные леденцы", colors: ["фиолетовый", "красный"] },
    { text: "Собирай красные и оранжевые леденцы", colors: ["красный", "оранжевый"] }
];
let passedZadanii = 0;
const totalZadanii = zadaniya.length;
    
let frog = null;

function f_preloader() {
    ball = 0;
    oshibki = 0;
    zadanieTime = 40;
    zadanieIndex = 0;
    passedZadanii = 0;
    document.getElementById('schet').textContent = 'Очки: 0';
    document.getElementById('oshibki').textContent = 'Ошибки: 0/5';
    document.getElementById('vremya').textContent = 'Задание сменится через: ' + zadanieTime;
    document.getElementById('preloader').style.display = 'none';
    pause = false;

     if (frog && frog.picture) {
        for (let key in obj) {
            if (obj[key] === frog) {
                delete obj[key];
                break;
            }
        }
        frog.picture.remove();
    }
    
    frog = new c0(count, 0);
    frog.picture.style.backgroundImage = "url('image/ам-ням.png')";
    frog.picture.style.backgroundSize = 'cover';
    obj['id' + count] = frog;
    count++;
    
    document.getElementById('zadanie').textContent = zadaniya[zadanieIndex].text;
    
    setInterval(() => {
        if (!pause) {
            let colors = ["зеленый", "красный", "синий", "фиолетовый", "оранжевый"];
            let color = colors[Math.floor(Math.random() * colors.length)];
            let ledenec = new c_ledenec(count, 0, color);
            obj['id' + count] = ledenec;
            count++;
        }
    }, 800);
    
    setInterval(() => {
    if (!pause) {
        zadanieTime--;
        if (zadanieTime <= 0) {
            passedZadanii++;
            
            if (passedZadanii >= totalZadanii) {
                pause = true;
                document.getElementById('preloader').style.display = 'flex';
                document.getElementById('preloader').innerHTML = `
                    <h2 style="color: gold;"> Отлично! Ты прошел игру!</h2>
                    <p>Финальный счет: ${ball} очков</p>
                    <p>Ошибок допущено: ${oshibki}</p>
                    <p style="color: #969bff; font-size:28px; margin-top:30px;">НАЖМИ ДЛЯ НОВОЙ ИГРЫ</p>
                `;
                return; 
            }
            
            zadanieIndex = (zadanieIndex + 1) % zadaniya.length;
            zadanieTime = 40; 
            document.getElementById('zadanie').textContent = zadaniya[zadanieIndex].text;
        }
        document.getElementById('vremya').textContent = 'Задание сменится через: ' + zadanieTime;
    }
}, 1000);
    
    drow();
}

function drow() {
    if (pause) return;
    
    time++;
    if (frog) {
        let dx = mouseX - frog.x;
        let dy = mouseY - frog.y;
        frog.alpha = Math.atan2(dy, dx) * 180 / Math.PI;
        frog.f0();
    }
    
   if (flashRed > 0) {
    frog.picture.style.backgroundImage = "url('image/грустный.png')";
    flashRed--;
} else {
    frog.picture.style.backgroundImage = "url('image/ам-ням.png')";
}
    for (let key in obj) {
        if (obj[key] && obj[key].f1) {
            if (!obj[key].f1()) {
                delete obj[key];
            } else {
                obj[key].f0();
            }
        }
    }
    for (let key1 in obj) {
        if (!obj[key1] || !obj[key1].picture) continue;
        
        if (obj[key1] instanceof c_snaryad) {
            for (let key2 in obj) {
                if (!obj[key2] || key1 === key2 || !(obj[key2] instanceof c_ledenec)) continue;
                
                let dx = obj[key1].x - obj[key2].x;
                let dy = obj[key1].y - obj[key2].y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 35) {
                    let currentZadanie = zadaniya[zadanieIndex];
                    let isCorrect = currentZadanie.colors.includes(obj[key2].color);
                    
                    if (isCorrect) {
                        ball += 10;
                    } else {
                        oshibki++;
                        flashRed = 200;
                        
                        if (oshibki >= 5) {
                            pause = true;
                            document.getElementById('preloader').style.display = 'flex';
                            document.getElementById('preloader').innerHTML = `
                                <h2>Игра окончена!</h2>
                                <p>Допущено 5 ошибок!</p>
                                <p>Вы набрали ${ball} очков</p>
                                <p>Нажмите для новой игры</p>
                            `;
                        }
                    }
                    
                    delete obj[key1];
                    if (obj[key1] && obj[key1].picture) obj[key1].picture.remove();
                    delete obj[key2];
                    if (obj[key2] && obj[key2].picture) obj[key2].picture.remove();
                    
                    document.getElementById('schet').textContent = 'Очки: ' + ball;
                    document.getElementById('oshibki').textContent = 'Ошибки: ' + oshibki + '/5';
                   
                    break;
                }
            }
        }
    }
    
    requestAnimationFrame(drow);
}

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

document.addEventListener('click', (e) => {
    if (pause || !frog) return;
    
    let dx = mouseX - frog.x;
    let dy = mouseY - frog.y;
    let angle = Math.atan2(dy, dx) * 180 / Math.PI;
    
    let snaryad = new c_snaryad(count, 0, frog.x, frog.y, angle);
    obj['id' + count] = snaryad;
    count++;
});

document.getElementById('zadanie').textContent = zadaniya[zadanieIndex].text;