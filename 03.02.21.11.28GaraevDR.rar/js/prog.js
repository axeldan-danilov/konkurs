
function ramka(){

}
function save1(){
   ramkadiv.hidden = true;
   data1.name1 = name1.value;
   data1.name1 = f_razr_json(data1.name1);
   data1.url1 = url1.value;
   data1.url1 = f_razr_json(data1.url1);
   console.log(data1);
   send_BD('http://'+window.location.hostname+'/php/php/ya_maps/save_maps_label.php','data1='+JSON.stringify(data1));
}
function creat1(){
    ramkadiv.hidden = false;
}
function close1(){
    ramkadiv.hidden = true;
 }

function delSimb(txt,t){
    while(txt.indexOf(t)!=-1){

    }
}