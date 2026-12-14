
<?php

session_start();

header("Content-Type: application/json");

require_once "db.php";

// Check if patient is logged in
if (!isset($_SESSION["user_id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Please log in before booking an appointment."
    ]);
    exit;
}

// Collect appointment details
$doctor_id = trim($_POST["doctor_id"] ?? "");
$doctor_name = trim($_POST["doctor_name"] ?? "");
$date = trim($_POST["date"] ?? "");
$time = trim($_POST["time"] ?? "");
$appointment_type = trim($_POST["appointment_type"] ?? "");
$fullname = trim($_POST["fullname"] ?? "");
$phone = trim($_POST["phone"] ?? "");
$reason = trim($_POST["reason"] ?? "");

$user_id = $_SESSION["user_id"];

// Validate required fields
if (
    !$doctor_id || !$doctor_name || !$date ||
    !$time || !$appointment_type || !$fullname ||
    !$phone || !$reason
) {
    echo json_encode([
        "success" => false,
        "message" => "Please fill in all appointment details."
    ]);
    exit;
}

// Check for an existing booking
$check = $conn->prepare(
    "SELECT id FROM appointments
     WHERE doctor_id = ?
     AND appointment_date = ?
     AND appointment_time = ?
     AND status IN ('Pending', 'Confirmed')
     LIMIT 1"
);

$check->bind_param("sss", $doctor_id, $date, $time);
$check->execute();

$result = $check->get_result();

if ($result->num_rows > 0) {
    echo json_encode([
        "success" => false,
        "message" => "This doctor is already booked for that date and time. Please choose another time."
    ]);
    exit;
}

// Save appointment
$stmt = $conn->prepare(
    "INSERT INTO appointments
    (user_id, doctor_id, doctor_name, appointment_date,
     appointment_time, appointment_type, fullname, phone, reason)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
);

$stmt->bind_param(
    "issssssss",
    $user_id,
    $doctor_id,
    $doctor_name,
    $date,
    $time,
    $appointment_type,
    $fullname,
    $phone,
    $reason
);
if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Appointment booked successfully! Record ID: " . $stmt->insert_id,
        "appointment_id" => $stmt->insert_id
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Database error: " . $stmt->error
    ]);
}

$stmt->close();
$check->close();
$conn->close();

?>
