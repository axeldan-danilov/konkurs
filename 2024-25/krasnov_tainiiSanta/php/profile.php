<?php
include "connect_user.php";

$data = array();

$dream = $_POST['dream'];
$id = $_COOKIE['id'];

$res = mysqli_query($link, "UPDATE user SET dream = '$dream' WHERE id = '$id'");

echo 1;
?>