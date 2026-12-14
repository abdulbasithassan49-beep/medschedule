
<?php

session_start();

header("Content-Type: application/json");

require_once "db.php";

// Check if patient is logged in
if (!isset($_SESSION["user_id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Please log in to remove medication."
    ]);
    exit;
}

$user_id = $_SESSION["user_id"];
$medication_id = intval($_POST["medication_id"] ?? 0);

// Validate medication ID
if ($medication_id <= 0) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid medication record."
    ]);
    exit;
}

// Delete only medication belonging to this patient
$stmt = $conn->prepare(
    "DELETE FROM medications
     WHERE id = ? AND user_id = ?"
);

$stmt->bind_param("ii", $medication_id, $user_id);

if ($stmt->execute()) {

    if ($stmt->affected_rows > 0) {
        echo json_encode([
            "success" => true,
            "message" => "Medication removed successfully."
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Medication record not found."
        ]);
    }

} else {
    echo json_encode([
        "success" => false,
        "message" => "Unable to remove medication."
    ]);
}

$stmt->close();
$conn->close();

?>
