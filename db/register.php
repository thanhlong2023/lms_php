<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

require 'db.php';

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->email) || !isset($data->password) || !isset($data->full_name)) {
    echo json_encode([
        "status" => "error",
        "message" => "Thiếu thông tin đăng ký"
    ]);
    exit();
}

$email = trim($data->email);
$password = $data->password;
$full_name = trim($data->full_name);
$role_id = isset($data->role_id) ? (int)$data->role_id : 1;
$departments_id = isset($data->departments_id) ? (int)$data->departments_id : 1;

if ($email === '' || $password === '' || $full_name === '') {
    echo json_encode([
        "status" => "error",
        "message" => "Email, mật khẩu và họ tên là bắt buộc"
    ]);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "status" => "error",
        "message" => "Email không hợp lệ"
    ]);
    exit();
}

if (strlen($password) < 6) {
    echo json_encode([
        "status" => "error",
        "message" => "Mật khẩu phải có ít nhất 6 ký tự"
    ]);
    exit();
}

try {
    $checkStmt = $conn->prepare("SELECT id FROM users WHERE email = :email LIMIT 1");
    $checkStmt->bindParam(':email', $email);
    $checkStmt->execute();

    if ($checkStmt->rowCount() > 0) {
        echo json_encode([
            "status" => "error",
            "message" => "Email đã tồn tại"
        ]);
        exit();
    }

    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    $insertStmt = $conn->prepare("INSERT INTO users (email, password, full_name, role_id, departments_id) VALUES (:email, :password, :full_name, :role_id, :departments_id)");
    $insertStmt->bindParam(':email', $email);
    $insertStmt->bindParam(':password', $hashedPassword);
    $insertStmt->bindParam(':full_name', $full_name);
    $insertStmt->bindParam(':role_id', $role_id, PDO::PARAM_INT);
    $insertStmt->bindParam(':departments_id', $departments_id, PDO::PARAM_INT);
    $insertStmt->execute();

    echo json_encode([
        "status" => "success",
        "message" => "Đăng ký thành công"
    ]);
} catch (PDOException $e) {
    echo json_encode([
        "status" => "error",
        "message" => "Lỗi hệ thống: " . $e->getMessage()
    ]);
}
?>