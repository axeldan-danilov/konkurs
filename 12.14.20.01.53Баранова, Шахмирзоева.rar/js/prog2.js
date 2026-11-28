let count = 0;
let sum = 0;
console.log(test[count]);
console.log(test.length);

function f_next (){
    count++;
    if(count<test.length){
      
      console.log(test[count]);
    } else {
      alert ("Молодец!!! Ты выполнил все задания!");
    }  
    document.getElementById ('d1').innerHTML = test[count].v;
    document.getElementById ('d2').innerHTML = '';
test[count].o.forEach(function(item,i) {
  document.getElementById ('d2').innerHTML+='<div class="b1" onclick="f_otv('+i+')">'+item+'</div>';
});
}

function f_back (){
  count--;
  if(count>=(0)){
    
    console.log(test[count]);
  } else {
    count = test.length-1;
    console.log(test[count]);
  } 
  document.getElementById ('d1').innerHTML = test[count].v;
  document.getElementById ('d2').innerHTML = '';
test[count].o.forEach(function(item,i) {
  document.getElementById ('d2').innerHTML+='<div class="b1" onclick="f_otv('+i+')">'+item+'</div>';
});
}

document.getElementById ('d1').innerHTML = test[count].v;

document.getElementById ('d2').innerHTML = '';
test[count].o.forEach(function(item,i) {
  document.getElementById ('d2').innerHTML+='<div class="b1" onclick="f_otv('+i+')">'+item+'</div>';
});

function f_otv(i){
  if (i==test[count].p) {
    f_next();
  }
  else {
    f_back();
}
}


  

