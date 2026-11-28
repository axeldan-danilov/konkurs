<?php
include "connect_user.php";

$data = array();

$array = $_POST['array'];

$array = json_decode($array, true);


foreach ($array as $giver_id => $receiver_id) {
    if ($receiver_id !== null) {
        $giver_id = (int)$giver_id;
        $receiver_id = (int)$receiver_id;

        $res = mysqli_query($link, "UPDATE user SET fromUser = '$receiver_id' WHERE id = '$giver_id'");
        $resp = mysqli_query($link, "SELECT username from user WHERE id = '$giver_id'"); //недоделанно

        while ($row = mysqli_fetch_assoc($resp)) {
            $data[] = $row;
        }
    }
}

echo json_encode($data);
?>
