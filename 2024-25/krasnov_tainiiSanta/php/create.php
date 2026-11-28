<?php
include "connect_user.php";

$userId = $_COOKIE['id'];
$codeRoom = $_POST['code'];

$response = mysqli_query($link, "INSERT INTO createRoom (userId, code) VALUES ('$userId', '$codeRoom')");

echo $response;
?>