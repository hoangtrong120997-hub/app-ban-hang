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
        <div className="min-vh-100 bg-light">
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
          <footer className="border-top py-4 mt-5 bg-white">
            <Container className="text-center text-muted small">© {new Date().getFullYear()} Demo Giới Thiệu</Container>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
