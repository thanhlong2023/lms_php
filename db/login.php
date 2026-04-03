<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type"); // Đã sửa dấu = thành -
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

require 'db.php';

// Bỏ chữ 'true' để dữ liệu giải mã ra là dạng Object
$data = json_decode(file_get_contents("php://input"));

if (isset($data->email) && isset($data->password)) {
    $email = $data->email;
    $password = $data->password;

    $stmt = $conn->prepare("SELECT u.id, u.email, u.password, u.full_name, r.name as role_name 
    FROM users u
    JOIN roles r ON u.role_id = r.id
    WHERE u.email = :email
    ");
    $stmt->bindParam(':email', $email);
    $stmt->execute();

    if($stmt->rowCount() > 0){
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if(password_verify($password, $user['password'])){
            echo json_encode([
                "status" => "success",
                "message" => "Đăng nhập thành công",
                "data" => [
                    "id" => $user['id'],
                    "email" => $user['email'],
                    "full_name" => $user['full_name'],
                    "role" => $user['role_name']
                ]
            ]);
        } else {
            echo json_encode([
                "status" => "error",
                "message" => "Mật khẩu không đúng"
            ]);
        }
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "Không tìm thấy người dùng"
        ]);
    }
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Thiếu email hoặc mật khẩu"
    ]);
}
?>