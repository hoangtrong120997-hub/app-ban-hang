import { useState } from 'react';
import { Alert, Button, Card, Container, Form } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user = await login(form);
      navigate(location.state?.from?.pathname || (user.role === 'admin' ? '/manage' : '/'), { replace: true });
    } catch (loginError) {
      setError(loginError.response?.data?.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Container className="py-5 auth-page" style={{ maxWidth: '520px' }}>
      <Card className="app-auth-card">
        <Card.Body className="p-4 p-md-5">
          <div className="auth-mark" aria-hidden="true">D</div>
          <span className="section-eyebrow">CHÀO MỪNG TRỞ LẠI</span>
          <h1 className="h3 fw-bold mb-2">Đăng nhập</h1>
          <p className="text-muted mb-4">Đăng nhập để tiếp tục khám phá những sản phẩm yêu thích.</p>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Mật khẩu</Form.Label>
              <Form.Control
                type="password"
                autoComplete="current-password"
                minLength={6}
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                required
              />
            </Form.Group>
            <Button type="submit" className="w-100" disabled={submitting}>
              {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </Button>
          </Form>
          <p className="text-center text-muted mt-4 mb-0">
            Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}
