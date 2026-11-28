function proverit(){
    pr_otv_zadachi_1 = 4440;
    pr_otv_zadachi_2 = 0;
    pr_otv_zadachi_3 = 520;
    pr_otv_zadachi_4 = 285;
    pr_otv_zadachi_5 = 1050;
    pr_otv_zadachi_6 = 30;
    pr_otv_zadachi_7 = 6;
    pr_otv_zadachi_8 = 8;
    pr_otv_zadachi_9 = 1;
    otv_uch_1 = document.getElementById('v_1').value;
    otv_uch_2 = document.getElementById('v_2').value;
    otv_uch_3 = document.getElementById('v_3').value;
    otv_uch_4 = document.getElementById('v_4').value;
    otv_uch_5 = document.getElementById('v_5').value;
    otv_uch_6 = document.getElementById('v_6').value;
    otv_uch_7 = document.getElementById('v_7').value;
    otv_uch_8 = document.getElementById('v_8').value;
    otv_uch_9 = document.getElementById('v_9').value;
    let ball = 0;
    if(otv_uch_1 == pr_otv_zadachi_1){
    ball +=1;
    }
    if(otv_uch_2 == pr_otv_zadachi_2){
    ball +=1;
    }
    if(otv_uch_3 == pr_otv_zadachi_3){
    ball +=1;
    }
    if(otv_uch_4 == pr_otv_zadachi_4){
        ball +=1;
        }
    if(otv_uch_5 == pr_otv_zadachi_5){
        ball +=1;
        }
     if(otv_uch_6 == pr_otv_zadachi_6){
        ball +=1;
        }
     if(otv_uch_7 == pr_otv_zadachi_7){
            ball +=1;
            }
     if(otv_uch_8 == pr_otv_zadachi_8){
            ball +=1;
            }
     if(otv_uch_9 == pr_otv_zadachi_9){
            ball +=1;
            }
    vsego_zadach = 9;
    procent_vip = ball/vsego_zadach * 100;
    document.getElementById('rezultat').innerHTML = "Задания выполнены верно на "+procent_vip+"%.";
       }
      
   function f_3(){
         document.getElementById("vr").innerHTML="<img src='https://sun9-44.userapi.com/impg/4Myggugl613By83-LoUnZ00f9mcYQQIjTi7DFg/qVbXaJXkXQ4.jpg?size=779x1080&quality=96&proxy=1&sign=9c76ce3afce145e74ff63f1bb0221fcd'>";
     }
     