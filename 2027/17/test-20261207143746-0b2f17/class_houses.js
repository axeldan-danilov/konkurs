class c_houses{
    constructor(id){
        this.id = id;
        this.dohod = 0;
        this.picture = document.getElementById('house'+id);
        let this1 = this;
        this.picture.onclick = function(event){
            this1.f_newHouses(this_player);
        }
    }
    f_newHouses(player){
        if(confirm('Добавить дом игроку'+player.id+'?')){
            if(confirm('Да - 2, Нет - 1')){
                this.dohod = 2;
                this.picture.remove();
            }else{
                this.dohod = 1;        
                this.picture.textContent = 'P('+player.id+')='+this.dohod;
                if((this.id in player.myHouses)){
                    this.picture.remove();
                }else{
                    let sum = 0;
                    if(this.id in player0.myHouses) sum++;
                    if(this.id in player1.myHouses) sum++;
                    if(this.id in player2.myHouses) sum++;
                    if(this.id in player3.myHouses) sum++;
                    if(this.id in player.myHouses) sum--;
                    if(sum>0){
                        this.picture.classList.add('house2');
                        this.picture.textContent = '';
                    }else{
                    }
                }     
            }
            player.myHouses[this.id] = this;
        }
    }
}