
<?php

session_start();

header("Content-Type: application/json");

require_once "db.php";

// Ensure the patient is logged in
if (!isset($_SESSION["user_id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Please log in to view your appointments."
    ]);
    exit;
}

$user_id = $_SESSION["user_id"];

// Retrieve only this patient's appointments
$stmt = $conn->prepare(
    "SELECT * FROM appointments
     WHERE user_id = ?
     ORDER BY appointment_date DESC, appointment_time DESC"
);

$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();

$appointments = [];

while ($row = $result->fetch_assoc()) {
    $appointments[] = $row;
}

echo json_encode([
    "success" => true,
    "appointments" => $appointments
]);

$stmt->close();
$conn->close();

?>
