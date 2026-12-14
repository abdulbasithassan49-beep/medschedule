
<?php

session_start();

header("Content-Type: application/json");

if (!isset($_SESSION["user_id"])) {
    http_response_code(401);
    echo json_encode(["error" => "Not logged in"]);
    exit;
}

require "db.php";

$userId = $_SESSION["user_id"];

$stmt = $conn->prepare(
    "SELECT matric_number, full_name, email, phone
     FROM users
     WHERE id = ?"
);

$stmt->bind_param("i", $userId);
$stmt->execute();

$stmt->bind_result(
    $matricNumber,
    $fullName,
    $email,
    $phone
);

if ($stmt->fetch()) {

    echo json_encode([
        "id" => $userId,
        "matric_number" => $matricNumber,
        "full_name" => $fullName,
        "email" => $email,
        "phone" => $phone
    ]);

} else {

    http_response_code(404);
    echo json_encode(["error" => "Patient not found"]);

}

$stmt->close();
$conn->close();

?>
