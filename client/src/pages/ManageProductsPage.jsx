import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Container, Spinner, Table } from 'react-bootstrap';
import axiosClient from '../api/axiosClient';
import ProductFormModal from '../components/ProductFormModal';
import { useAuth } from '../context/AuthContext';
import { handleProductImageError } from '../utils/productImage';

const currency = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0
});

export default function ManageProductsPage() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await axiosClient.get('/products');
      setProducts(data.products);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Không thể tải danh sách sản phẩm.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  function openCreateModal() {
    setSelectedProduct(null);
    setModalOpen(true);
  }

  function openEditModal(product) {
    setSelectedProduct(product);
    setModalOpen(true);
  }

  async function saveProduct(productData) {
    if (selectedProduct) {
      await axiosClient.put(`/products/${selectedProduct._id}`, productData);
      setNotice('Đã cập nhật sản phẩm.');
    } else {
      await axiosClient.post('/products', productData);
      setNotice('Đã thêm sản phẩm.');
    }
    setModalOpen(false);
    await loadProducts();
  }

  async function deleteProduct(product) {
    if (!window.confirm(`Bạn có chắc muốn xóa "${product.name}" không?`)) return;
    setNotice('');
    setError('');
    try {
      await axiosClient.delete(`/products/${product._id}`);
      setNotice('Đã xóa sản phẩm.');
      await loadProducts();
    } catch (deleteError) {
      setError(deleteError.response?.data?.message || 'Không thể xóa sản phẩm.');
    }
  }

  return (
    <Container className="py-5 manage-page">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 manage-heading">
        <div>
          <span className="section-eyebrow">KHU VỰC QUẢN TRỊ</span>
          <h1 className="h2 fw-bold mb-1">Quản lý sản phẩm</h1>
          <p className="text-muted mb-0">Thêm, cập nhật hoặc xóa sản phẩm trong danh mục.</p>
        </div>
        {user?.role === 'admin' && (
          <Button onClick={openCreateModal} className="button-gradient">
            <svg className="button-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Thêm sản phẩm
          </Button>
        )}
      </div>
      {notice && <Alert variant="success" dismissible onClose={() => setNotice('')}>{notice}</Alert>}
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {loading ? (
        <div className="py-5 text-center"><Spinner animation="border" role="status" /><span className="visually-hidden">Đang tải...</span></div>
      ) : (
        <div className="products-table-wrap">
          <Table responsive hover className="products-table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="ps-4">Sản phẩm</th>
                <th>Danh mục</th>
                <th>Giá bán</th>
                <th>Tồn kho</th>
                {user?.role === 'admin' && <th className="text-end pe-4">Thao tác</th>}
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <div className="d-flex align-items-center gap-3 product-table-identity">
                      <img src={product.imageUrl} alt="" onError={handleProductImageError} />
                      <span className="fw-semibold">{product.name}</span>
                    </div>
                  </td>
                  <td><span className="table-category">{product.category}</span></td>
                  <td className="table-price">{currency.format(product.price)}</td>
                  <td><span className="stock-pill">{product.stock}</span></td>
                  {user?.role === 'admin' && (
                    <td className="text-end text-nowrap pe-4">
                      <Button variant="light" size="sm" className="table-action edit-action me-2" aria-label={`Sửa ${product.name}`} onClick={() => openEditModal(product)}>
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="m14 5 5 5M4 20l4.3-.9L19 8.4 15.6 5 4.9 15.7 4 20Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                        </svg>
                        Sửa
                      </Button>
                      <Button variant="light" size="sm" className="table-action delete-action" aria-label={`Xóa ${product.name}`} onClick={() => deleteProduct(product)}>
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M5 7h14M10 11v6M14 11v6M6.5 7l.8 13h9.4l.8-13M9 7V4h6v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Xóa
                      </Button>
                    </td>
                  )}
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={user?.role === 'admin' ? 5 : 4} className="text-center text-muted py-5">Chưa có sản phẩm nào.</td></tr>
              )}
            </tbody>
          </Table>
        </div>
      )}
      <ProductFormModal
        show={modalOpen}
        product={selectedProduct}
        onHide={() => setModalOpen(false)}
        onSave={saveProduct}
      />
    </Container>
  );
}
