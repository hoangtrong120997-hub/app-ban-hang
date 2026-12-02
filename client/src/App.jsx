import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import AppNavbar from './components/AppNavbar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ManageProductsPage from './pages/ManageProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import RegisterPage from './pages/RegisterPage';

function NotFoundPage() {
  return (
    <Container className="py-5 text-center">
      <h1 className="display-6">Không tìm thấy trang</h1>
      <p className="text-muted">Địa chỉ bạn truy cập không tồn tại.</p>
    </Container>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell min-vh-100">
          <AppNavbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route
                path="/manage"
                element={<ProtectedRoute adminOnly><ManageProductsPage /></ProtectedRoute>}
              />
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <footer className="app-footer">
            <Container className="footer-content">
              <div className="footer-brand">
                <span className="footer-brand-icon" aria-hidden="true">D</span>
                <div>
                  <strong>Demo Giới Thiệu</strong>
                  <p>Khám phá những sản phẩm hữu ích, phù hợp với phong cách sống của bạn.</p>
                </div>
              </div>
              <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Demo Giới Thiệu</span>
                <span>Chất lượng bạn có thể tin tưởng</span>
              </div>
            </Container>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
