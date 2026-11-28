document.getElementById("d2").innerHTML = 'Ваш счёт '+i;

modal = document.getElementById('mod1');
modal2 = document.getElementById('mod2');
modal3 = document.getElementById('mod3');
modal4 = document.getElementById('mod4');
modal5 = document.getElementById('mod5');

btn = document.getElementById("B100");
btn2 = document.getElementById("B200");
btn3 = document.getElementById("B300");
btn4 = document.getElementById("B400");
btn5 = document.getElementById("B500");

span = document.getElementsByClassName("close")[0];

btn.onclick = function() {
    modal.style.display = "block";
}
btn2.onclick = function() {
    modal2.style.display = "block";
}
btn3.onclick = function() {
    modal3.style.display = "block";
}
btn4.onclick = function() {
    modal4.style.display = "block";
}
btn5.onclick = function() {
    modal5.style.display = "block";
}

span.onclick = function() {
    modal.style.display = "none";
    modal2.style.display = "none";
    modal3.style.display = "none";
    modal4.style.display = "none";
    modal5.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
    if (event.target == modal2) {
        modal2.style.display = "none";
    }
    if (event.target == modal3) {
        modal3.style.display = "none";
    }
    if (event.target == modal4) {
        modal3.style.display = "none";
    }
    if (event.target == modal5) {
        modal5.style.display = "none";
    }
}