let ks = new c_ks();
let t0 = new c_tovary(ks,0);
let t1 = new c_tovary(ks,1);
let t2 = new c_tovary(ks,2);
let t3 = new c_tovary(ks,3);
let player0 = new c_player(ks,0);
let player1 = new c_player(ks,1);
let player2 = new c_player(ks,2);
let player3 = new c_player(ks,3);
let houses = [];
for(let i=0; i<=11;i++) houses.push(new c_houses(i));

let this_player = player0;
this_player.f_pribyl();
this_player.picture.classList.add('active');
let this_strM = '';


function f_dohody(event){
    this_player.picture.classList.remove('active');
    player0.picture.getElementsByClassName('many')[0].textContent = player0.f_myHouses()+' ПО ';
    player1.picture.getElementsByClassName('many')[0].textContent = player1.f_myHouses()+' ПО ';
    player2.picture.getElementsByClassName('many')[0].textContent = player2.f_myHouses()+' ПО ';
    player3.picture.getElementsByClassName('many')[0].textContent = player3.f_myHouses()+' ПО ';
}

document.onmousemove = function(event){
    if(typeof(this_strM)=='object'){                
        this_strM.picture.style.left = event.clientX + 'px';
        this_strM.picture.style.top = event.clientY + 'px';
    }
}

function f_ksup(event){
    ks.f_ksup();
    show_price();
}
function f_ksdown(event){
    ks.f_ksdown();
    show_price();
}
function show_price(){
    t0.f_price();
    t1.f_price();
    t2.f_price();
    t3.f_price();
    t0.picture.textContent = `Кол: ${t0.count}, Цена: ${t0.price}`;
    t1.picture.textContent = `Кол: ${t1.count}, Цена: ${t1.price}`;
    t2.picture.textContent = `Кол: ${t2.count}, Цена: ${t2.price}`;
    t3.picture.textContent = `Кол: ${t3.count}, Цена: ${t3.price}`;
}