import { Button, Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <Navbar bg="white" expand="lg" className="border-bottom shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-primary">Demo Giới Thiệu</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navigation" />
        <Navbar.Collapse id="main-navigation">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/">Trang chủ</Nav.Link>
            {user?.role === 'admin' && <Nav.Link as={NavLink} to="/manage">Quản lý sản phẩm</Nav.Link>}
          </Nav>
          <Nav className="align-items-lg-center gap-2">
            {user ? (
              <>
                <Navbar.Text className="me-lg-2">Xin chào, {user.name}</Navbar.Text>
                <Button variant="outline-secondary" size="sm" onClick={handleLogout}>Đăng xuất</Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">Đăng nhập</Nav.Link>
                <Button as={Link} to="/register" variant="primary" size="sm">Đăng ký</Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
