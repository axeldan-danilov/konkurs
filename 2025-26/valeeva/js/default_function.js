function f_creat_obj(класс, время, имена_классов, x, y, s = {}) {
    if (typeof window.count === 'undefined') {
        window.count = 0;
    }
    if (typeof window.obj === 'undefined') {
        window.obj = {};
    }
    let newObj;
    try {
        switch (класс) {
            case 'c0':
                newObj = new c0(window.count, время);
                break;
            case 'c_opponent':
                if (typeof c_opponent !== 'undefined') {
                    newObj = new c_opponent(window.count, время);
                } else {
                    console.error('Класс c_opponent не определен');
                    return null;
                }
                break;
            case 'c_ally':
                if (typeof c_ally !== 'undefined') {
                    newObj = new c_ally(window.count, время);
                } else {
                    console.error('Класс c_ally не определен');
                    return null;
                }
                break;
            case 'c_move':
                if (typeof c_move !== 'undefined') {
                    newObj = new c_move(window.count, время);
                } else {
                    console.error('Класс c_move не определен');
                    return null;
                }
                break;
            case 'c_opponent_fly':
                if (typeof c_opponent_fly !== 'undefined') {
                    newObj = new c_opponent_fly(window.count, время);
                } else {
                    console.error('Класс c_opponent_fly не определен');
                    return null;
                }
                break;
            case 'c_bonus':
                if (typeof c_bonus !== 'undefined') {
                    newObj = new c_bonus(window.count, время);
                } else {console.error('Класс c_bonus не определeн');
                    return null;}
                    break;
            case 'c_opponent_demon':
                if (typeof c_opponent_demon !== 'undefined') {
                newObj = new c_opponent_demon(window.count, время);
    } 
            else {
        console.error('Класс c_opponent_demon не определен');
        return null;
    }
    break;
            default:
                console.error('Неизвестный класс:', класс);
                return null;
        }
    } catch (error) {
        console.error('Ошибка создания объекта:', error, 'Класс:', класс);
        return null;
    }
    
    if (!newObj || !newObj.picture) {
        console.error('Объект не был создан корректно');
        return null;
    }
    
    for (let name of имена_классов) {
        if (name && typeof name === 'string') {
            newObj.picture.classList.add(name);
        }
    }
    
    if (x !== undefined && x !== 0) newObj.x = x;
    if (y !== undefined && y !== 0) newObj.y = y;
    if (s.dw !== undefined) newObj.w *= s.dw;
    if (s.dh !== undefined) newObj.h *= s.dh;
    if (s.alpha !== undefined) newObj.alpha = s.alpha;
    if (s.сместить !== undefined) newObj.вперед(s.сместить);
    if (s.txt !== undefined) newObj.picture.innerHTML = s.txt;
    if (s.музыка !== undefined) playsound(s.музыка);
    if (s.color !== undefined) newObj.picture.style.color = s.color;
    if (newObj.f0) newObj.f0();
    window.obj['id' + window.count] = newObj;
    window.count++;
    
    return newObj;
}

function playsound(src) {
    try {
        let audio = new Audio(src);
        audio.volume = 0.5;
        audio.play().catch(e => console.log("Audio play failed:", e));
    } catch (e) {
        console.log("Audio error:", e);
    }
}