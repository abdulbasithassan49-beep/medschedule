
<?php

require "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $fullname = trim($_POST["fullname"] ?? "");
    $matricNumber = trim($_POST["matric_number"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $phone = trim($_POST["phone"] ?? "");
    $password = $_POST["password"] ?? "";

    // Check required fields
    if (
        empty($fullname) ||
        empty($matricNumber) ||
        empty($email) ||
        empty($phone) ||
        empty($password)
    ) {
        die("Please fill in all required fields.");
    }

    // Check whether matriculation number already exists
    $check = $conn->prepare(
        "SELECT id FROM users WHERE matric_number = ?"
    );

    $check->bind_param("s", $matricNumber);
    $check->execute();
    $check->store_result();

    if ($check->num_rows > 0) {
        $check->close();
        die("This registration number is already registered.");
    }

    $check->close();

    // Hash password
    $hashedPassword = password_hash(
        $password,
        PASSWORD_DEFAULT
    );

    // Save new student
    $stmt = $conn->prepare(
        "INSERT INTO users
        (matric_number, full_name, email, phone, password)
        VALUES (?, ?, ?, ?, ?)"
    );

    $stmt->bind_param(
        "sssss",
        $matricNumber,
        $fullname,
        $email,
        $phone,
        $hashedPassword
    );

    if ($stmt->execute()) {

        $stmt->close();
        $conn->close();

        header("Location: login.html?registered=success");
        exit;

    } else {

        echo "Registration failed: " . $stmt->error;

    }

    $stmt->close();
    $conn->close();
}

?>
