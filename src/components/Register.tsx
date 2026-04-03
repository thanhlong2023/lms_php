import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

type RegisterResponse = {
    status: 'success' | 'error';
    message: string;
};

function Register() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsSubmitting(true);

        try {
            const response = await fetch('http://localhost/lms_db/register.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password,
                    full_name: fullName,
                    role_id: 1,
                    departments_id: 1
                })
            });

            const result: RegisterResponse = await response.json();

            if (result.status === 'success') {
                setSuccess(result.message || 'Đăng ký thành công');
                setTimeout(() => {
                    navigate('/login');
                }, 1000);
            } else {
                setError(result.message || 'Đăng ký thất bại');
            }
        } catch {
            setError('Không kết nối được server đăng ký');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ padding: '50px' }}>
            <h2>Đăng ký tài khoản LMS</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {success && <p style={{ color: 'green' }}>{success}</p>}

            <form onSubmit={handleRegister}>
                <div>
                    <label>Họ tên:</label><br />
                    <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                </div>

                <div style={{ marginTop: '10px' }}>
                    <label>Email:</label><br />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div style={{ marginTop: '10px' }}>
                    <label>Mật khẩu (tối thiểu 6 ký tự):</label><br />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={6}
                        required
                    />
                </div>

                <button type="submit" style={{ marginTop: '15px' }} disabled={isSubmitting}>
                    {isSubmitting ? 'Đang đăng ký...' : 'Đăng ký'}
                </button>
            </form>

            <p style={{ marginTop: '12px' }}>
                Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
            </p>
        </div>
    );
}

export default Register;