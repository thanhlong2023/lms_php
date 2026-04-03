import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

type UserData = {
    id: number;
    email: string;
    full_name: string;
    role: 'Employee' | 'Trainer' | 'Manager';
};
function Dashboard() {
    const navigate = useNavigate();
    const [userData, setUserData] = useState<UserData | null>(null);

    useEffect(() => {
        // Kiểm tra xem đã đăng nhập chưa
        const user = localStorage.getItem('user');
        if (!user) {
            navigate('/login'); // Chưa đăng nhập thì đá về login
        } else {
            setUserData(JSON.parse(user));
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!userData) return <p>Loading...</p>;

    return (
        <div style={{ padding: '50px' }}>
            <h2>Xin chào, {userData.full_name}</h2>
            <p>Vai trò của bạn là: <strong>{userData.role}</strong></p>
            <button onClick={handleLogout}>Đăng xuất</button>
            <hr />

            {/* PHÂN QUYỀN GIAO DIỆN Ở ĐÂY */}
            
            {userData.role === 'Employee' && (
                <div>
                    <h3>Menu Dành Cho Nhân Viên</h3>
                    <ul>
                        <li>Tham gia khóa học</li>
                        <li>Kiểm tra tiến độ</li>
                        <li>Cập nhật chứng chỉ</li>
                    </ul>
                </div>
            )}

            {userData.role === 'Trainer' && (
                <div>
                    <h3>Menu Dành Cho Trainer</h3>
                    <ul>
                        <li>Soạn thảo chương trình</li>
                        <li>Upload tài liệu</li>
                        <li>Live Stream / Meeting</li>
                    </ul>
                </div>
            )}

            {userData.role === 'Manager' && (
                <div>
                    <h3>Menu Dành Cho Quản Trị</h3>
                    <ul>
                        <li>Xem báo cáo phòng ban</li>
                        <li>Thống kê tiến độ nhân viên</li>
                    </ul>
                </div>
            )}
        </div>
    );
}

export default Dashboard;