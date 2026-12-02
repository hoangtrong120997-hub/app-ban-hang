import { Button, Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const initial = user?.name?.trim().charAt(0).toUpperCase() || 'U';

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <Navbar bg="white" expand="lg" sticky="top" className="app-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-lockup">
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 8.5h14l-1 12H6l-1-12Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
          <span className="brand-wordmark">Demo Giới Thiệu</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navigation" />
        <Navbar.Collapse id="main-navigation">
          <Nav className="app-nav me-auto">
            <Nav.Link as={NavLink} to="/">Trang chủ</Nav.Link>
            {user?.role === 'admin' && <Nav.Link as={NavLink} to="/manage">Quản lý sản phẩm</Nav.Link>}
          </Nav>
          <Nav className="account-nav align-items-lg-center gap-2">
            {user ? (
              <>
                <Navbar.Text className="account-identity">
                  <span className="account-avatar" aria-hidden="true">{initial}</span>
                  <span>Xin chào, <strong>{user.name}</strong></span>
                </Navbar.Text>
                <Button variant="outline-secondary" size="sm" className="logout-button" onClick={handleLogout}>Đăng xuất</Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">Đăng nhập</Nav.Link>
                <Button as={Link} to="/register" variant="primary" size="sm" className="button-gradient">Đăng ký</Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
