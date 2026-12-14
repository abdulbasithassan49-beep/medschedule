
<?php

session_start();

header("Content-Type: application/json");

require_once "db.php";

// Check if patient is logged in
if (!isset($_SESSION["user_id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Please log in to add medication."
    ]);
    exit;
}

// Collect medication details
$user_id = $_SESSION["user_id"];
$medicine_name = trim($_POST["medicine_name"] ?? "");
$dosage = trim($_POST["dosage"] ?? "");
$medication_time = trim($_POST["medication_time"] ?? "");
$frequency = trim($_POST["frequency"] ?? "");

// Validate required fields
if (
    !$medicine_name ||
    !$dosage ||
    !$medication_time ||
    !$frequency
) {
    echo json_encode([
        "success" => false,
        "message" => "Please fill in all medication details."
    ]);
    exit;
}

// Save medication to database
$stmt = $conn->prepare(
    "INSERT INTO medications
    (user_id, medicine_name, dosage, medication_time, frequency)
    VALUES (?, ?, ?, ?, ?)"
);

$stmt->bind_param(
    "issss",
    $user_id,
    $medicine_name,
    $dosage,
    $medication_time,
    $frequency
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Medication added successfully.",
        "medication_id" => $stmt->insert_id
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Database error: " . $stmt->error
    ]);
}

$stmt->close();
$conn->close();

?>
