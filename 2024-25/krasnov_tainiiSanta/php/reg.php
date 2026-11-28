<?php
include "connect_user.php";

$data = array();

$username = $_POST['username'];
$sirname = $_POST['sirname'];
$password = $_POST['password1'];
$class = $_POST['class'];
$dream = $_POST['dream'];
$fromUser = $_POST['fromUser'];

$res = mysqli_query($link, "SELECT id FROM user WHERE username = '$username' and sirname = '$sirname'");

if ($row = mysqli_fetch_assoc($res)) {
    $data[] = $row;
}

if (json_encode(count($data)) == 0) {
    $resp = mysqli_query($link,"INSERT INTO user (username, sirname, password1, class, dream, fromUser) VALUES ('$username', '$sirname', '$password', '$class', '$dream', '$fromUser')");
    echo 1;
} else {
    echo 0;
}
?>