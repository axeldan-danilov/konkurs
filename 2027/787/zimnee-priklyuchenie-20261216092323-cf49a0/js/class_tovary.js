class c_tovary{
    constructor(ks,id){
        this.id = id;
        this.price = 1;//текущая цена
        this.count = 10;
        this.ks = ks;
        this.picture = document.getElementById('tovary'+id);
        let this1 = this;
        this.picture.onclick = function(event){
            this1.f_minus(this_player);
            event.currentTarget.textContent = `Кол: ${this1.count}, Цена: ${this1.price}`;
            console.log(this_player);
        }
        this.table_price_={
            1:1,
            2:2,
            3:4,
            4:8,
            5:12,
            6:16,
            7:20,
            8:30,
        };
    }
    f_minus(obj){//покупка
        if(obj.money>=this.price && this.count>0){
            this.count--;
            obj.money -= this.price;
            obj.picture.getElementsByClassName('many')[0].textContent = obj.money+' (-'+this.price+')';
            this.f_create();
        }       
        this.f_price();
    }
    f_plus(obj){//продажа
        if(this.count<10){
            this.count++;
            obj.money += Math.trunc(this.price/2);
            obj.picture.getElementsByClassName('many')[0].textContent = obj.money+' (+'+Math.trunc(this.price/2)+')';
        }         
        this.f_price();
    }
    f_price(){//изменяет цену исходя из разницы мм остатки товаров минус ключевая ставка
        let mm = (10-this.count)*(-3) + this.ks.table_ks[this.ks.ks];
        this.price = this.table_price(mm);
    }
    table_price(mm){//в зависимости от мм возвращает цену (натуральное число)
        if(mm>=0){
            return 1;
        }else{
            return this.table_price_[Math.trunc(Math.abs(mm)/4)+1];
        }
    }
    f_create(){
        let d0 = document.createElement('div');
        d0.className = 'stroi_mat stroi_mat'+this.id;
        //перемещение и вращение
        scene1.appendChild(d0);
        let strM = new c_stroiMat(d0);
    }
}