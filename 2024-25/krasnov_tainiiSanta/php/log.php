<?php
include "connect_user.php";

$data = array();

$username = $_POST['username'];
$password1 = $_POST['password1'];

// $username = "sdf";
// $password1 = "sdff";

$res = mysqli_query($link,"SELECT id, username, class FROM user WHERE username = '$username' and password1 = '$password1'");

if ($row = mysqli_fetch_assoc($res)) {
    $data[] = $row;
} 
echo json_encode($data);
?>