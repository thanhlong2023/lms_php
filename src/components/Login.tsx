import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost/lms_db/login.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (result.status === 'success') {
                localStorage.setItem('user', JSON.stringify(result.data));
                navigate('/dashboard');
            } else {
                setError(result.message || 'Đăng nhập thất bại');
            }
        } catch {
            setError('Không kết nối được server đăng nhập');
        }
    }
    return (
        <div style={{ padding: '50px' }}>
            <h2>Đăng nhập Hệ thống LMS</h2>
            {error && <p style={{color: 'red'}}>{error}</p>}
            
            <form onSubmit={handleLogin}>
                <div>
                    <label>Email:</label><br/>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div style={{ marginTop: '10px' }}>
                    <label>Mật khẩu:</label><br/>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button type="submit" style={{ marginTop: '15px' }}>Đăng nhập</button>
            </form>

            <p style={{ marginTop: '12px' }}>
                Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
            </p>
        </div>
    )
}

export default Login