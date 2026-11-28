<?php
include "connect_user.php";

$id = $_COOKIE["id"];

$data = array();

$res = mysqli_query($link, "SELECT fromUser FROM user WHERE id = '$id'");
$row = mysqli_fetch_assoc($res);
$fromUser = (int)$row['fromUser'];

$newRes = mysqli_query($link, "SELECT username, dream FROM user WHERE id = '$fromUser'");

if ($row = mysqli_fetch_assoc($newRes)) {
    $data[] = $row;
} 

echo json_encode($data);
?>
