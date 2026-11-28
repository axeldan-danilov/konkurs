<?php
header('Access-Control-Allow-Origin: *');
$data = array(); //массив для вывода
include "connect_user.php"; //подключение БД
$login = trim($_POST['login']);
$pass=trim($_POST['pass']);
$name=trim($_POST['name']);
$res = mysqli_query($link,"SELECT * FROM users WHERE login='$login' ");
if($row = mysqli_fetch_assoc($res)){
  echo 0;
}else{
  mysqli_query($link,"INSERT INTO users (login,pass,name) VALUES ('$login','$pass','$name')");
  echo 1;
}
?>