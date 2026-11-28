let z='';K1=1;K=1;KM = K;KO=0;zn1='';zn2='';zn3='';zn4='';zn5='';zn6='';zv = '*';ran1 = 1;ran2 = 5;Obu=0;Obuk=0;page=1;Lvli=1;Sc=0;ScN=0;SMode=0;UvProv=0;
let visotaProv=0;Scx=0;RecordN=0;
let Kz=[0,0,0,0,0,0]
let lvlNew=[5,10,15,20,25,30,35,40,50]
//1zn,2zn,3zn,4zn,1um,{}2um,5zn,6zn,''
let znak=['-','+','*',''];
let lvl=[1,2,3,4,5,6,7,8,9,10];
let lvlx=['Nlvl1','Nlvl2','Nlvl3','Nlvl4','Nlvl5','Nlvl6','Nlvl7','Nlvl8','Nlvl9','Nlvl10'];
let ProvZ=['ZN1','ZN2','ZN3','ZN4','ZN5','ZN6'];
function Znk(){
    var Kz=0;Kz1=0;
    for(var i = 1; i < 7; i++) {
        if (SMode==0){
            if (K<=lvlNew[3]){
                z[i] = znak[RandChis(0, 2)];
            }else if(K<=lvlNew[7]){
                z[i] = znak[RandChis(0, 3)];
            }else{
                z[i] = znak[RandChis(0, 4)];
            }
            if (z[i]=="*"){
                Kz+=1;}
            if (z[i]==""){
                Kz1+=1;}
        }else{
            if (K1<=lvlNew[3]){
                z[i] = znak[RandChis(0, 2)];
            }else{
                z[i] = znak[RandChis(0, 3)];
            }
            if (z[i]=="*"){
                Kz+=1;}
            if (z[i]==""){
                Kz1+=1;}
        }
    }
    if (K<=lvlNew[4] & Kz>1){
        //console.log("kz",Kz);
        Znk(K);
    }else if (Kz>2 || Kz1>2){
        //console.log("kz",Kz);
        Znk(K);
    }
}
function Uvedom2(){
    U2ved.style.display = 'none';
    OBUCC.style.display = 'none';
}

function CNewG(){
    if (K>50){
        U2ved.style.display = 'block';
        OBUCC.style.display = 'block';
        LvlProv();
        return;
    }
    z='';zv='*';
    zn1="";zn2="";zn3="";zn4="";zn5="";zn6="";
    document.getElementById("ZX").innerHTML = "*";
    document.getElementById("ZN1").innerHTML = "*";
    document.getElementById("ZN2").innerHTML = "*";
    document.getElementById("ZN3").innerHTML = "*";
    document.getElementById("ZN4").innerHTML = "*";
    document.getElementById("ZN5").innerHTML = "*";
    document.getElementById("ZN6").innerHTML = "*";
    LvlProv();
    CProvZn1();
    Kz=[0,0,0,0,0,0]
    Provzn=0;
    if (K==50){
        document.getElementById("Lv").innerHTML = 'X';
    }else{
        document.getElementById("Lv").innerHTML = K;
    }
    n=[];
    z=[];
    if (K>=41 & K<50){
        ran1 = Math.floor(1);
        ran2 = Math.floor(10);
    }else if (K<=40){
        ran1 = K-Math.floor(K/1.1);
        ran2 = Math.floor(K/3)+3;
    }else if (K==50){
        ran1 = Math.floor(1);
        ran2 = Math.floor(100);
    }
    for(var i = 0; i < 7; i++) {
        n[i] = RandChis(ran1, ran2);
    }
    Znk();
    if (K<=lvlNew[0]){
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0);
        Num2.style.display = 'none';
        ZN2.style.display = 'none';
        Num3.style.display = 'none';
        ZN3.style.display = 'none';
        Num4.style.display = 'none';
        ZN4.style.display = 'none';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'none';
        bd4.style.display = 'none';
    }
    else if(K<=lvlNew[1]){
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'none';
        ZN3.style.display = 'none';
        Num4.style.display = 'none';
        ZN4.style.display = 'none';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'none';
        bd4.style.display = 'none';
    }
    else if(K<=lvlNew[2]){
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'none';
        ZN4.style.display = 'none';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'none';
        bd4.style.display = 'none';
    }else if(K<=lvlNew[3]){
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0)+z[4]+n[4].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        document.getElementById("Num4").innerHTML = n[4];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'inline-block';
        ZN4.style.display = 'inline-block';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'none';
        bd4.style.display = 'none';
    }else if(K<=lvlNew[5]){
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0)+z[4]+n[4].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        document.getElementById("Num4").innerHTML = n[4];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'inline-block';
        ZN4.style.display = 'inline-block';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'inline-block';
        bd4.style.display = 'none';
    }else if(K<=lvlNew[6]){
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0)+z[4]+n[4].toFixed(0)+z[5]+n[5].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        document.getElementById("Num4").innerHTML = n[4];
        document.getElementById("Num5").innerHTML = n[5];        
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'inline-block';
        ZN4.style.display = 'inline-block';
        Num5.style.display = 'inline-block';
        ZN5.style.display = 'inline-block';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'inline-block';
        bd4.style.display = 'none';
    }else if(K<=lvlNew[7]){
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0)+z[4]+n[4].toFixed(0)+z[5]+n[5].toFixed(0)+z[6]+n[6].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        document.getElementById("Num4").innerHTML = n[4];
        document.getElementById("Num5").innerHTML = n[5];
        document.getElementById("Num6").innerHTML = n[6];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'inline-block';
        ZN4.style.display = 'inline-block';
        Num5.style.display = 'inline-block';
        ZN5.style.display = 'inline-block';
        Num6.style.display = 'inline-block';
        ZN6.style.display = 'inline-block';
        bd3.style.display = 'inline-block';
        bd4.style.display = 'none';
    }else if(K<=lvlNew[8]){
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0)+z[4]+n[4].toFixed(0)+z[5]+n[5].toFixed(0)+z[6]+n[6].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        document.getElementById("Num4").innerHTML = n[4];
        document.getElementById("Num5").innerHTML = n[5];
        document.getElementById("Num6").innerHTML = n[6];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'inline-block';
        ZN4.style.display = 'inline-block';
        Num5.style.display = 'inline-block';
        ZN5.style.display = 'inline-block';
        Num6.style.display = 'inline-block';
        ZN6.style.display = 'inline-block';
        bd3.style.display = 'inline-block';
        bd4.style.display = 'inline-block';
    }
    r=eval(rs);
    if ((K<=49) & (r>50+K*4 || r<1)){
        //console.log(r)
        CNewG();
    }else if ((K==50) & (r<1 || r>1000)){
        CNewG();
    }else{
        document.getElementById("Num0").innerHTML = n[0];
        document.getElementById("Num1").innerHTML = n[1];
        document.getElementById("NumR").innerHTML = r;
        console.log(rs,r);
        if (K==41){
            alert("открылся новый знак «|» , если его поставить между числами, они объединятся в одно число. Например: 5|2 = 52");
        }
    }
}
function CNewG1(){
    Provzn=0;
    z='';zv='*';
    zn1="";zn2="";zn3="";zn4="";zn5="";zn6="";
    document.getElementById("ZX").innerHTML = "*";
    document.getElementById("ZN1").innerHTML = "*";
    document.getElementById("ZN2").innerHTML = "*";
    document.getElementById("ZN3").innerHTML = "*";
    document.getElementById("ZN4").innerHTML = "*";
    document.getElementById("ZN5").innerHTML = "*";
    document.getElementById("ZN6").innerHTML = "*";
    Kz=[0,0,0,0,0,0]
    n=[];
    z=[];
    if (K1>=41 & K1<=45){
        ran1 = Math.floor(1);
        ran2 = Math.floor(10);
    }else{
    ran1 = K1-Math.floor(K1/1.1);
    ran2 = Math.floor(K1/3)+3;
    }
    for(var i = 0; i < 7; i++) {
        n[i] = RandChis(ran1, ran2);
    }
    Znk();
    if (K1<=lvlNew[0]){
        //console.log('++1',K1)
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0);
        Num2.style.display = 'none';
        ZN2.style.display = 'none';
        Num3.style.display = 'none';
        ZN3.style.display = 'none';
        Num4.style.display = 'none';
        ZN4.style.display = 'none';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'none';
        bd4.style.display = 'none';
    }else if(K1<=lvlNew[1]){
        //console.log('++2',K1)
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'none';
        ZN3.style.display = 'none';
        Num4.style.display = 'none';
        ZN4.style.display = 'none';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'none';
        bd4.style.display = 'none';
    }else if(K1<=lvlNew[2]){
        //console.log('++3',K1)
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'none';
        ZN4.style.display = 'none';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'none';
        bd4.style.display = 'none';
    }else if(K1<=lvlNew[3]){
        //console.log('++4',K1)
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0)+z[4]+n[4].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        document.getElementById("Num4").innerHTML = n[4];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'inline-block';
        ZN4.style.display = 'inline-block';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'none';
        bd4.style.display = 'none';
    }else if(K1<=lvlNew[5]){
        //console.log('++5',K1)
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0)+z[4]+n[4].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        document.getElementById("Num4").innerHTML = n[4];
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'inline-block';
        ZN4.style.display = 'inline-block';
        Num5.style.display = 'none';
        ZN5.style.display = 'none';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'inline-block';
        bd4.style.display = 'none';
    }else{
       // console.log('++6',K1)
        rs=n[0].toFixed(0)+z[1]+n[1].toFixed(0)+z[2]+n[2].toFixed(0)+z[3]+n[3].toFixed(0)+z[4]+n[4].toFixed(0)+z[5]+n[5].toFixed(0);
        document.getElementById("Num2").innerHTML = n[2];
        document.getElementById("Num3").innerHTML = n[3];
        document.getElementById("Num4").innerHTML = n[4];
        document.getElementById("Num5").innerHTML = n[5];        
        Num2.style.display = 'inline-block';
        ZN2.style.display = 'inline-block';
        Num3.style.display = 'inline-block';
        ZN3.style.display = 'inline-block';
        Num4.style.display = 'inline-block';
        ZN4.style.display = 'inline-block';
        Num5.style.display = 'inline-block';
        ZN5.style.display = 'inline-block';
        Num6.style.display = 'none';
        ZN6.style.display = 'none';
        bd3.style.display = 'inline-block';
        bd4.style.display = 'none';
    } 
    //console.log(rs);
    r=eval(rs);
    if (r>50+K1*4 || r<1){
        //console.log(r)
        CNewG1();
    }else{
    document.getElementById("Num0").innerHTML = n[0];
    document.getElementById("Num1").innerHTML = n[1];
    document.getElementById("NumR").innerHTML = r;
    console.log(rs,r);
    }
}

function RandChis(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min)) + min;
}
function CZP(){
    z="+"
    zv="+"
    document.getElementById("ZX").innerHTML = zv;
}
function CZM(){
    z="-"
    zv="−"
    document.getElementById("ZX").innerHTML = zv;
}
function CZU(){
    z="*"
    zv="×"
    document.getElementById("ZX").innerHTML = zv;
}
function CZN(){
    z=""
    zv="|"
    document.getElementById("ZX").innerHTML = zv;
}
function CNZ1(){
    zn1=z
    document.getElementById("ZN1").innerHTML = zv;
    if (zv!="*"){
    Kz[0]=1;}
    iZn=1;
    CProvZn();
}
function CNZ2(){
    zn2=z
    document.getElementById("ZN2").innerHTML = zv;
    if (zv!="*"){
    Kz[1]=1;}
    iZn=2;
    CProvZn();
}
function CNZ3(){
    zn3=z
    document.getElementById("ZN3").innerHTML = zv;
    if (zv!="*"){
    Kz[2]=1;}
    iZn=3;
    CProvZn();
}
function CNZ4(){
    zn4=z
    document.getElementById("ZN4").innerHTML = zv;
    if (zv!="*"){
    Kz[3]=1;}
    iZn=4;
    CProvZn();
}
function CNZ5(){
    zn5=z
    document.getElementById("ZN5").innerHTML = zv;
    if (zv!="*"){
    Kz[4]=1;}
    iZn=5;
    CProvZn();
}
function CNZ6(){
    zn6=z
    document.getElementById("ZN6").innerHTML = zv;
    if (zv!="*"){
    Kz[5]=1;}
    iZn=6;
    CProvZn();
}
function CProvZn(){
    if (z=="" & zv!="*"){
        document.getElementById(ProvZ[iZn-1]).style.width= '20px';
        document.getElementById(ProvZ[iZn-1]).style.font= '20px Tahoma';
    }else{
        document.getElementById(ProvZ[iZn-1]).style.width= '70px';
        document.getElementById(ProvZ[iZn-1]).style.font= '50px Tahoma';
    }
}
function CProvZn1(){
    for(var i = 0; i < 6; i++){
        document.getElementById(ProvZ[i]).style.width= '70px';
        document.getElementById(ProvZ[i]).style.font= '50px Tahoma';
    }
}
function NEVSEZN(UvedX){
    Uved.style.display = 'block';
    OBUCC.style.display = 'block';
    if (UvedX==1){
        UvedX="Не все знаки расставлены.";
    }else if (UvedX==2){
        UvedX="Правильно :)";
    }else if (UvedX==3){
        UvedX="Неправильно, попробуй ещё раз.";
    }
    document.getElementById("Uved1").innerHTML = UvedX;
}
function Uvedom(){
    OBUCC.style.display = 'none';
    Uved.style.display = 'none';
}
function CGprov(){
    if (Obu==1 & Obuk==1){
        alert("Правильно, вы прошли обучение");
    }else if (Obu==0){
        if (SMode==0){
        Provzn=1;
        let Kzn=Kz[0]+Kz[1]+Kz[2]+Kz[3]+Kz[4]+Kz[5];
        if (K<=lvlNew[0]){
            if (Kzn==1){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0);
            }else{
                Provzn=0;
                NEVSEZN(1);
            }
        }else if (K<=lvlNew[1]){
            if (Kzn==2){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0)+zn2+n[2].toFixed(0);
            }else{
                Provzn=0;
                NEVSEZN(1);
            }
        }else if (K<=lvlNew[2]){
            if (Kzn==3){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0)+zn2+n[2].toFixed(0)+zn3+n[3].toFixed(0);
            }else{
                Provzn=0;
                NEVSEZN(1);
            }
        }else if (K<=lvlNew[5]){
            if (Kzn==4){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0)+zn2+n[2].toFixed(0)+zn3+n[3].toFixed(0)+zn4+n[4].toFixed(0);
            }else{
                Provzn=0;
                NEVSEZN(1);
            }
        }else if (K<=lvlNew[6]){
            if (Kzn==5){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0)+zn2+n[2].toFixed(0)+zn3+n[3].toFixed(0)+zn4+n[4].toFixed(0)+zn5+n[5].toFixed(0);
            }else{
                Provzn=0;
                NEVSEZN(1);
            }
        }else if (K<=lvlNew[8]){
            if (Kzn==6){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0)+zn2+n[2].toFixed(0)+zn3+n[3].toFixed(0)+zn4+n[4].toFixed(0)+zn5+n[5].toFixed(0)+zn6+n[6].toFixed(0);
            }else{
                Provzn=0;
                NEVSEZN(1); 
            }
        }
        if (Provzn==1){
            console.log("__",rv);
            rv=eval(rv);
            if (rv==r) {
                K+=1;
                if (K<=50){
                    NEVSEZN(2); }
                if (K>KM){
                    KM=K;
                }
                ran2=K+5;
                CNewG();
            } else {
                NEVSEZN(3); 
            }
        }
    }else if (NFail==0){
        Provzn=1;
        let Kzn=Kz[0]+Kz[1]+Kz[2]+Kz[3]+Kz[4]+Kz[5];
        if (K1<=lvlNew[0]){
            if (Kzn==1){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0);
            }else{
                Provzn=0;
                UvedomX1(1);
            }
        }else if (K1<=lvlNew[1]){
            if (Kzn==2){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0)+zn2+n[2].toFixed(0);
            }else{
                Provzn=0;
                UvedomX1(1);
            }
        }else if (K1<=lvlNew[2]){
            if (Kzn==3){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0)+zn2+n[2].toFixed(0)+zn3+n[3].toFixed(0);
            }else{
                Provzn=0;
                UvedomX1(1);
            }
        }else if (K1<=lvlNew[5]){
            if (Kzn==4){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0)+zn2+n[2].toFixed(0)+zn3+n[3].toFixed(0)+zn4+n[4].toFixed(0);
            }else{
                Provzn=0;
                UvedomX1(1);
            }
        }else{
            if (Kzn==5){
                rv=n[0].toFixed(0)+zn1+n[1].toFixed(0)+zn2+n[2].toFixed(0)+zn3+n[3].toFixed(0)+zn4+n[4].toFixed(0)+zn5+n[5].toFixed(0);
            }else{
                Provzn=0;
                UvedomX1(1);
            }
        }
        if (Provzn==1){
            console.log("__",rv);
            rv=eval(rv);
            if (rv==r) {
                UvedomX1(2);
                K1+=1;
                ran2=K1+5;
                CNewG1();
                poletUP();
            } else {
                UvedomX1(3);
            }
        }
    }
    }
}
function OBT(){
    OBc.style.display = 'none';
    OBUCH();
}
function OBF(){
    OBc.style.display = 'none';
    OBUCC.style.display = 'none';
    OBUCT.style.display = 'block';
}
function OBCT() {
    OBUCT.style.display = 'none';
    OBc.style.display = 'block';
    OBUCC.style.display = 'block';
    
}
function OBUCH() {
    Obu=1; 
    document.getElementById("Lv").innerHTML = "обучение";
    document.getElementById("Num0").innerHTML = 7;
    document.getElementById("Num1").innerHTML = 3;
    document.getElementById("Num2").innerHTML = 5;
    document.getElementById("NumR").innerHTML = 5;
    document.getElementById("ZN1").innerHTML = "*";
    document.getElementById("ZN2").innerHTML = "*";
    Num2.style.display = 'inline-block';
    ZN2.style.display = 'inline-block';
    Num3.style.display = 'none';
    ZN3.style.display = 'none';
    Num4.style.display = 'none';
    ZN4.style.display = 'none';
    Num5.style.display = 'none';
    ZN5.style.display = 'none';
    Num6.style.display = 'none';
    ZN6.style.display = 'none';
    bd3.style.display = 'none';
    bd4.style.display = 'none';
    OBUCT.style.display = 'none';
    OBUCC.style.display = 'block';
    OBc0.style.display = 'block';
}
function dal0(){
    O2Bc.style.display = 'block';
    OBc0.style.display = 'none';
}
function dal(){
    O2Bc.style.display = 'none';
    O3Bc.style.display = 'block';
}
function dal2(){
    CZP();
    O3Bc.style.display = 'none';
    O4Bc.style.display = 'block';
}
function dal3(){
    O4Bc.style.display = 'none';
    O5Bc.style.display = 'block';
}
function dal4(){
    O5Bc.style.display = 'none';
    O6Bc.style.display = 'block';
    O6c=0;
    CNZ1();
}
function dal51(){
    O6c=1;
    CZM();
}
function dal52(){
    if (O6c==1){
        O6Bc.style.display = 'none';
        O7Bc.style.display = 'block';
        CNZ2();
        Obuk=1;
    }
}
function dal6(){
    CGprov();
    O7Bc.style.display = 'none';
    OBUCC.style.display = 'none';
    OBUCT.style.display = 'block';
    Obu=0; 
    document.getElementById("ZN1").innerHTML = "*";
    document.getElementById("ZN2").innerHTML = "*";
    document.getElementById("ZN3").innerHTML = "*";
    document.getElementById("ZN4").innerHTML = "*";
    Kz=[0,0,0,0,0,0]
    CNewG();
}

function OPM(){
    if (SMode==0){
    Clvl1.style.display = 'block';
    Clvl2.style.display = 'block';
    NlvlCL.style.display = 'block';
    NlvlOP.style.display = 'none';
    selMode.style.display = 'block';
    LvlProv();
    }else{
        NlvlCL.style.display = 'block';
        NlvlOP.style.display = 'none';
        selMode.style.display = 'block';
    }
}
function CLM(){
    Clvl1.style.display = 'none';
    Clvl2.style.display = 'none';
    NlvlCL.style.display = 'none';
    NlvlOP.style.display = 'block';
    selMode.style.display = 'none';
}
function LeftM(){
    if (page>1){
        page-=1;
        for(var i = 0; i < 10; i++){
            lvl[i]-= 10;
        }
        for(var i = 0; i < 10; i++){
            document.getElementById(lvlx[i]).innerHTML = lvl[i];
        }
    }else if (page==9){
        page+=1;
        for(var i = 0; i < 10; i++){
            lvl[i]+= 10;
        }
        for(var i = 0; i < 10; i++){
            document.getElementById(lvlx[i]).innerHTML = lvl[i];
        }
        //document.getElementById(lvlx[9]).innerHTML = '90';
    }
    LvlProv();
}
function RightM(){
    if (page<4){
        page+=1;
        for(var i = 0; i < 10; i++){
            lvl[i]+= 10;
        }
        for(var i = 0; i < 10; i++){
            document.getElementById(lvlx[i]).innerHTML = lvl[i];
        }
    }else if (page==4){
        page+=1;
        for(var i = 0; i < 10; i++){
            lvl[i]+= 10;
        }
        for(var i = 0; i < 9; i++){
            document.getElementById(lvlx[i]).innerHTML = lvl[i];
        }
        document.getElementById(lvlx[9]).innerHTML = 'X';
    }
    LvlProv();
}
function LvlProv(){
    for(var i = 0; i < 10; i++){
        if (lvl[i]==KM){
            document.getElementById(lvlx[i]).style.background= "#f6fd2c";
            document.getElementById(lvlx[i]).style.color= 'black';
        }else if (lvl[i]<=KM){
            document.getElementById(lvlx[i]).style.background= '#ececec';
            document.getElementById(lvlx[i]).style.color= 'black';
        }else{
            document.getElementById(lvlx[i]).style.background= '#1d1d1d';
            document.getElementById(lvlx[i]).style.color= 'white';
        }
    }
}
function CNlvl1(){
    if (KM>=lvl[0]){
    K=lvl[0];
    CNewG();}}
function CNlvl2(){
    if (KM>=lvl[1]){
    K=lvl[1];
    CNewG();}}
function CNlvl3(){
    if (KM>=lvl[2]){
    K=lvl[2];
    CNewG();}}
function CNlvl4(){
    if (KM>=lvl[3]){
    K=lvl[3];
    CNewG();}}
function CNlvl5(){
    if (KM>=lvl[4]){
    K=lvl[4];
    CNewG();}}
function CNlvl6(){
    if (KM>=lvl[5]){
    K=lvl[5];
    CNewG();}}
function CNlvl7(){
    if (KM>=lvl[6]){
    K=lvl[6];
    CNewG();}}
function CNlvl8(){
    if (KM>=lvl[7]){
    K=lvl[7];
    CNewG();}}
function CNlvl9(){
    if (KM>=lvl[8]){
    K=lvl[8];
    CNewG();}}
function CNlvl10(){
    if (KM>=lvl[9]){
    K=lvl[9];
    CNewG();}}

function SelcMode(){
    OBUCC.style.display = 'block';
    mode.style.display = 'block';
    CLM();
}
function modeC(){
    OBUCT.style.display = 'block';
    Cont3.style.display = 'block';
    oblaka.style.display = 'none';
    Fmis.style.display = 'none';
    NScorR.style.display = 'none';
    NlvlOP.style.display = 'block';
    GO.style.display = 'none';
    SMode=0;
    start();
}
function modeI(){
    OBUCT.style.display = 'none';
    OBUCC.style.display = 'block';
    Plane.style.display = 'block';
    mode.style.display = 'none';
    ScorC.style.display = 'block';
    Cont3.style.display = 'none';
    oblaka.style.display = 'block';
    Iobuch.style.display = 'block';
    Fmis.style.display = 'none';
    NScorR.style.display = 'block';
    NlvlOP.style.display = 'none';
    GO.style.display = 'block';
    visota1=100; visota2=100; visota3=272;
    SMode=1; K1=1;
    document.getElementById("Scor").innerHTML = 0;
    CNewG1();
}
function modeI2(){
    Iobuch.style.display = 'none';
    Iobuc2h.style.display = 'block';
    startModeI();
}
function startModeI(){
    let startI = Date.now();
    let timerI = setInterval(function() {
    let timePassedI = Date.now() - startI;
    if (timePassedI < 1000) {
        document.getElementById("Iobuc2h1").innerHTML = 3;
    }else if (timePassedI < 2000) {
        document.getElementById("Iobuc2h1").innerHTML = 2;
    }else if (timePassedI < 3000){
        document.getElementById("Iobuc2h1").innerHTML = 1;
    }else if (timePassedI >= 3000){
        clearInterval(timerI);
        polet();
        Iobuc2h.style.display = 'none';
        OBUCC.style.display = 'none';
        return;
    }
    }, 20);
}

function polet(){
    visota1=100; visota2=100; visota3=272;Ovisota1=1366;Ovisota2=1266;Ovisota3=1166;Ovisota4=766;Ovisota5=966;Ovisota6=1166;Ovisota7=966;prozrch1=100;prozrch2=100;prozrch3=100;prozrch4=100;prozrch5=100;prozrch6=100;prozrch7=100;PlaneDeg=0;NFail=0;
    Lvlxtime = 80; Lvltime=0;ScN=1;Sc=0;Scx=0;
    let timer = setInterval(function() {
    if (visota1 > 300.8 || SMode==0){
        clearInterval(timer);
        //console.log((Lvltime/50*100).toFixed(0),visota1);
        NFail=1;
        Ffail();
        return;}
    draw();
   //console.log(Lvltime,visota1);
    visota1+=4/Lvlxtime;
    visota2+=4/Lvlxtime*1.36;
    visota3-=4/Lvlxtime*1.36;
    Ovisota1-=4.53*ScN/2;
    Ovisota2-=3.94*ScN/2;
    Ovisota3-=3.52*ScN/2;
    Ovisota4-=3*ScN/2;
    Ovisota5-=2.63*ScN/2;
    Ovisota6-=2.1*ScN/2;
    Ovisota7-=1.434*ScN/2;
    }, 20);
    function draw() {
        document.getElementById("plan").style.top= visota1 + 'px';
        document.getElementById("plan2").style.top= visota2 + 'px';
        document.getElementById("plan2").style.height= visota3 + 'px';
        Lvltime+=1;
        if(Ovisota1<765 & Ovisota1>665){
            prozrch1-=5;
            document.getElementById("oblako1").style.opacity= prozrch1 + "%";
        }else if(Ovisota1<665){
            Ovisota1=1500;
            prozrch1=100;
            document.getElementById("oblako1").style.opacity= prozrch1 + "%";}
        if(Ovisota2<765 & Ovisota2>665){
            prozrch2-=5;
            document.getElementById("oblako2").style.opacity= prozrch2 + "%";
        }else if(Ovisota2<665){
            Ovisota2=1500;
            prozrch2=100;
            document.getElementById("oblako2").style.opacity= prozrch2 + "%";}
        if(Ovisota3<765 & Ovisota3>665){
            prozrch3-=5;
            document.getElementById("oblako3").style.opacity= prozrch3 + "%";
        }else if(Ovisota3<665){
            Ovisota3=1500;
            prozrch3=100;
            document.getElementById("oblako3").style.opacity= prozrch3 + "%";}
        if(Ovisota4<765 & Ovisota4>665){
            prozrch4-=5;
            document.getElementById("oblako4").style.opacity= prozrch4 + "%";
        }else if(Ovisota4<665){
            Ovisota4=1500;
            prozrch4=100;
            document.getElementById("oblako4").style.opacity= prozrch4 + "%";}
        if(Ovisota5<765 & Ovisota5>665){
            prozrch5-=5;
            document.getElementById("oblako5").style.opacity= prozrch5 + "%";
        }else if(Ovisota5<665){
            Ovisota5=1500;
            prozrch5=100;
            document.getElementById("oblako5").style.opacity= prozrch5 + "%";}
        if(Ovisota6<765 & Ovisota6>665){
            prozrch6-=5;
            document.getElementById("oblako6").style.opacity= prozrch6 + "%";
        }else if(Ovisota6<665){
            Ovisota6=1500;
            prozrch6=100;
            document.getElementById("oblako6").style.opacity= prozrch6 + "%";}
        if(Ovisota7<765 & Ovisota7>665){
            prozrch7-=5;
            document.getElementById("oblako7").style.opacity= prozrch7 + "%";
        }else if(Ovisota7<665){
            Ovisota7=1500;
            prozrch7=100;
            document.getElementById("oblako7").style.opacity= prozrch7 + "%";}
        document.getElementById("oblako1").style.left= Ovisota1 + 'px';
        document.getElementById("oblako2").style.left= Ovisota2 + 'px';
        document.getElementById("oblako3").style.left= Ovisota3 + 'px';
        document.getElementById("oblako4").style.left= Ovisota4 + 'px';
        document.getElementById("oblako5").style.left= Ovisota5 + 'px';
        document.getElementById("oblako6").style.left= Ovisota6 + 'px';
        document.getElementById("oblako7").style.left= Ovisota7 + 'px';
        Sc=(Lvltime/50+Scx).toFixed(0);
        ScN+=0.0001
        document.getElementById("Scor").innerHTML = Sc;
    }}
        
function poletUP(){
    let Lvlxtime2 = 6;timex=70;
    timex*=timex/Lvlxtime;
    Scx+=(300-visota1);
    let timer2 = setInterval(function() {
    if (visotaProv==0){
        visotax=visota1;
        visotaProv=1;
    }
    if (((100+(visotax-100)/2)<visota1) & visota1 > 100){
        //console.log('1',(100+(visotax-100)/2),visota1);
        PlaneDeg-=0.25;
        document.getElementById("plan").style.transform= "rotate(" + PlaneDeg+'deg)';
    }else if (((100+(visotax-100)/2)>=visota1)  & visota1 > 100){
        //console.log('2',(100+(visotax-100)/2),visota1);
        if (PlaneDeg<0){
            PlaneDeg+=0.25;
        }
        document.getElementById("plan").style.transform= "rotate(" + PlaneDeg+'deg)';
    }else{
        //console.log('3',(100+(visotax-100)/2),visota1);
        clearInterval(timer2);
        PlaneDeg=0;
        document.getElementById("plan").style.transform= "rotate(" + PlaneDeg+'deg)';
        visotaProv=0;
        return;}
    
    visota1-=timex/10/Lvlxtime2;
    visota2-=timex/10*1.36/Lvlxtime2;
    visota3+=timex/10*1.36/Lvlxtime2;
    }, 20);
    }

function Ffail(){
    RecordN1=parseInt(Sc);
    document.getElementById('Fmis3').innerHTML = Sc;
    if (RecordN<RecordN1){
        RecordN=RecordN1;
        document.getElementById('Fmis1').innerHTML = 'Новый рекорд:';
        document.getElementById('ScorR').innerHTML = RecordN;
    }else{
        document.getElementById('Fmis1').innerHTML = 'Вы проиграли, ваш счёт:';
    }
    Fmis.style.display = 'block';
    OBUCC.style.display = 'block';
}
function UvedomX1(UvedX1){
    if (UvedX1==1){
        UvedX1="Не все знаки расставлены.";
    }else if (UvedX1==2){
        UvedX1="Правильно :)";
    }else if (UvedX1==3){
        UvedX1="Неправильно, попробуй ещё раз.";
    }
    document.getElementById("U1ved1").innerHTML = UvedX1;
     
    if (UvProv==0){
        Uvedom1();
    }else{
        startT = Date.now();
    }

}
function Uvedom1(){
    UvProv=1;
    let UvOpac=0;
    U1ved.style.display = 'block';
    document.getElementById("U1ved").style.opacity= UvOpac + "%";
    startT = Date.now();
    timerT = setInterval(function() {
    timePassedT = Date.now() - startT;
    if (timePassedT < 1000) {
        UvOpac+=5
        document.getElementById("U1ved").style.opacity= UvOpac + "%";
    }else if ((timePassedT > 3000) & (timePassedT < 4000)) {
        UvOpac-=5
        document.getElementById("U1ved").style.opacity= UvOpac + "%";
    }else if (timePassedT >= 4000){
        clearInterval(timerT);
        U1ved.style.display = 'none';
        UvProv=0;
        return;
    }
    }, 20);
}
function GOver(){
    OBUCC.style.display = 'block';
    U3ved.style.display = 'block';
}
function U3vedomY(){
    U3ved.style.display = 'none';
    OBUCC.style.display = 'none';
    visota1=301;
}
function U3vedomN(){
    OBUCC.style.display = 'none';
    U3ved.style.display = 'none';
}
function GPM(){
    let KMcop=KM;
    KM=prompt("введите число, до которого пройдутся уровни");
    if (KM>=1 & KM<=51){
    }else if (KM>51){
        KM=51;
    }else{
        KM=KMcop;
    }
    LvlProv();
}




function start(){
    CNewG();
    selMode.style.display = 'none';
    ScorC.style.display = 'none';
    Plane.style.display = 'none';
    mode.style.display = 'none';
    OBc0.style.display = 'none';
    O2Bc.style.display = 'none';
    O3Bc.style.display = 'none';
    O4Bc.style.display = 'none';
    O5Bc.style.display = 'none';
    O6Bc.style.display = 'none';
    O7Bc.style.display = 'none';
    Clvl1.style.display = 'none';
    Clvl2.style.display = 'none';
    NlvlCL.style.display = 'none';
    oblaka.style.display = 'none';
    Fmis.style.display = 'none';
    Iobuc2h.style.display = 'none';
    Iobuch.style.display = 'none';
    NScorR.style.display = 'none';
    zagruzka.style.display = 'none';
    Uved.style.display = 'none';
    U1ved.style.display = 'none';
    U2ved.style.display = 'none';
    U3ved.style.display = 'none';
    GO.style.display = 'none';
    OBF();
}
start();
