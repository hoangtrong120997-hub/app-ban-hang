import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Container, Spinner, Table } from 'react-bootstrap';
import axiosClient from '../api/axiosClient';
import ProductFormModal from '../components/ProductFormModal';
import { useAuth } from '../context/AuthContext';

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
    <Container className="py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1">Quản lý sản phẩm</h1>
          <p className="text-muted mb-0">Thêm, cập nhật hoặc xóa sản phẩm trong danh mục.</p>
        </div>
        {user?.role === 'admin' && <Button onClick={openCreateModal}>+ Thêm sản phẩm</Button>}
      </div>
      {notice && <Alert variant="success" dismissible onClose={() => setNotice('')}>{notice}</Alert>}
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
      {loading ? (
        <div className="py-5 text-center"><Spinner animation="border" role="status" /><span className="visually-hidden">Đang tải...</span></div>
      ) : (
        <div className="bg-white rounded shadow-sm">
          <Table responsive hover className="align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Sản phẩm</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th>Tồn kho</th>
                {user?.role === 'admin' && <th className="text-end">Thao tác</th>}
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img src={product.imageUrl} alt="" width="56" height="48" className="rounded" style={{ objectFit: 'cover' }} />
                      <span className="fw-semibold">{product.name}</span>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td>{currency.format(product.price)}</td>
                  <td>{product.stock}</td>
                  {user?.role === 'admin' && (
                    <td className="text-end text-nowrap">
                      <Button variant="outline-primary" size="sm" className="me-2" onClick={() => openEditModal(product)}>Sửa</Button>
                      <Button variant="outline-danger" size="sm" onClick={() => deleteProduct(product)}>Xóa</Button>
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
