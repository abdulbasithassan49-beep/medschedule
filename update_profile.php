
<?php

session_start();

header("Content-Type: application/json");

require "db.php";

// Check whether the user is logged in
if (!isset($_SESSION["user_id"])) {
    http_response_code(401);
    echo json_encode([
        "success" => false,
        "message" => "You are not logged in. Please log in again."
    ]);
    exit;
}

// Get information submitted from the form
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$phone = trim($_POST["phone"] ?? "");

$userId = $_SESSION["user_id"];

// Check that all fields are filled
if ($name === "" || $email === "" || $phone === "") {
    echo json_encode([
        "success" => false,
        "message" => "Please fill in all fields."
    ]);
    exit;
}

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "success" => false,
        "message" => "Enter a valid email address."
    ]);
    exit;
}

// Check whether another user already uses this email
$check = $conn->prepare(
    "SELECT id FROM users WHERE email = ? AND id != ?"
);

if (!$check) {
    echo json_encode([
        "success" => false,
        "message" => "Email check failed: " . $conn->error
    ]);
    exit;
}

$check->bind_param("si", $email, $userId);
$check->execute();
$check->store_result();

if ($check->num_rows > 0) {
    echo json_encode([
        "success" => false,
        "message" => "This email is already in use."
    ]);
    $check->close();
    exit;
}

$check->close();

// Update the user's information in the database
$stmt = $conn->prepare(
    "UPDATE users SET full_name = ?, email = ?, phone = ? WHERE id = ?"
);

if (!$stmt) {
    echo json_encode([
        "success" => false,
        "message" => "Update preparation failed: " . $conn->error
    ]);
    exit;
}

$stmt->bind_param("sssi", $name, $email, $phone, $userId);

if ($stmt->execute()) {

    // Update session information
    $_SESSION["full_name"] = $name;
    $_SESSION["email"] = $email;
    $_SESSION["phone"] = $phone;

    echo json_encode([
        "success" => true,
        "message" => "Profile updated successfully."
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "Database update failed: " . $stmt->error
    ]);

}

$stmt->close();
$conn->close();

?>
