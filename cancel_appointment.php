
<?php

session_start();

header("Content-Type: application/json");

require_once "db.php";

// Check whether the patient is logged in
if (!isset($_SESSION["user_id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Please log in first."
    ]);
    exit;
}

$user_id = $_SESSION["user_id"];
$appointment_id = intval($_POST["appointment_id"] ?? 0);

if ($appointment_id <= 0) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid appointment selected."
    ]);
    exit;
}

// Cancel only an appointment belonging to this patient
$stmt = $conn->prepare(
    "UPDATE appointments
     SET status = 'Cancelled'
     WHERE id = ? AND user_id = ? AND status IN ('Pending', 'Confirmed')"
);

$stmt->bind_param("ii", $appointment_id, $user_id);
$stmt->execute();

if ($stmt->affected_rows > 0) {
    echo json_encode([
        "success" => true,
        "message" => "Appointment cancelled successfully."
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Appointment could not be cancelled."
    ]);
}

$stmt->close();
$conn->close();

?>
