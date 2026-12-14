
<?php

session_start();

header("Content-Type: application/json");

require_once "db.php";

// Check if patient is logged in
if (!isset($_SESSION["user_id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Please log in to view your medications."
    ]);
    exit;
}

$user_id = $_SESSION["user_id"];

// Retrieve medications belonging to this patient
$stmt = $conn->prepare(
    "SELECT id, medicine_name, dosage,
            medication_time, frequency
     FROM medications
     WHERE user_id = ?
     ORDER BY created_at DESC"
);

$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();

$medications = [];

while ($row = $result->fetch_assoc()) {
    $medications[] = $row;
}

echo json_encode([
    "success" => true,
    "medications" => $medications
]);

$stmt->close();
$conn->close();

?>
