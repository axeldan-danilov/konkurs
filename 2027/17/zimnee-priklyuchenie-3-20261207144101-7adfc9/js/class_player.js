class c_player{
    constructor(ks,id){
        this.id = id;
        this.money = 3;
        this.ks = ks;
        this.myHouses = [];
        this.picture = document.getElementById('player'+id);
        this.picture.getElementsByClassName('many')[0].textContent = this.money;
        let this1 = this;
        this.picture.onclick = function(event){
            if(!this1.picture.classList.contains('active')){
                this_player.picture.classList.remove('active');
                this_player = this1;
                this_player.picture.classList.add('active');
                this_player.f_pribyl();
            }
        }
    }
    f_pribyl(){
        let prib = 0;
        let kubik1 = Math.round(Math.random()*5+1);
        let kubik2 = Math.round(Math.random()*5+1);
        let kubiki = kubik1 + kubik2;
        updateDiceFaceKOSTI(kubik1,kubik2);
        if(this.ks.table_kosty[this.ks.ks].includes(kubiki)){//если кости в диапазоне разрешенных значений для текущей ключевой ставки, то получить прибыль
            prib = this.f_myHouses();
            this.money += prib;
            updateColorKOSTI('lightgreen');
        }else{
            updateColorKOSTI('red');
        }
        this.picture.getElementsByClassName('many')[0].textContent = this.money+' (+'+prib+')';
    }
    f_myHouses(){
        let summ = 0;
        for(let key in this.myHouses){
            summ += this.myHouses[key].dohod;
        }
        return summ;
    }
}