<?php
include "connect_user.php";

$data = array();
$codeRoom = $_POST['code'];
$userId = $_COOKIE['id'];

$createId = mysqli_query($link, "SELECT id FROM createRoom WHERE code = '$codeRoom'");

if ($row = mysqli_fetch_assoc($createId)) {
    mysqli_query($link, "INSERT INTO play (userId, createId) VALUES ('$userId', '$row[id]')");
    $data[] = $row;
    echo 1;
    // echo $row['id'];
} else {
    echo 0;
}

// echo json_encode($data);


// if (isset($codeRoom)) {
//     if ($data) {
        
//         echo 1;
        

//     } else {
//         echo 0;
//     }
// }
?>