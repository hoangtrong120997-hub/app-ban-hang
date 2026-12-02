import { useEffect, useState } from 'react';
import { Alert, Button, Col, Container, Form, Row, Spinner } from 'react-bootstrap';
import axiosClient from '../api/axiosClient';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axiosClient.get('/products')
      .then(({ data }) => {
        setCategories([...new Set(data.products.map((product) => product.category))].sort());
      })
      .catch(() => setError('Không thể tải danh mục sản phẩm.'))
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    axiosClient.get('/products', { params: { search, category } })
      .then(({ data }) => {
        if (active) setProducts(data.products);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || 'Không thể tải sản phẩm.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search, category]);

  function handleSearch(event) {
    event.preventDefault();
    setSearch(searchText.trim());
  }

  return (
    <Container className="py-5">
      <div className="mb-4">
        <p className="text-primary fw-semibold mb-2">KHÁM PHÁ BỘ SƯU TẬP</p>
        <h1 className="display-6 fw-bold">Sản phẩm dành cho bạn</h1>
        <p className="text-muted">Tìm những món đồ hữu ích cho công việc và cuộc sống mỗi ngày.</p>
      </div>
      <Form onSubmit={handleSearch} className="mb-4">
        <Row className="g-2">
          <Col md={7}>
            <Form.Control
              aria-label="Tìm sản phẩm"
              placeholder="Tìm theo tên sản phẩm..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </Col>
          <Col md={3}>
            <Form.Select
              aria-label="Lọc danh mục"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">Tất cả danh mục</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </Form.Select>
          </Col>
          <Col md={2}>
            <Button type="submit" className="w-100">Tìm kiếm</Button>
          </Col>
        </Row>
      </Form>
      {error && <Alert variant="danger">{error}</Alert>}
      {loading ? (
        <div className="py-5 text-center"><Spinner animation="border" role="status" /><span className="visually-hidden">Đang tải...</span></div>
      ) : products.length ? (
        <Row xs={1} sm={2} lg={3} className="g-4">
          {products.map((product) => (
            <Col key={product._id}><ProductCard product={product} /></Col>
          ))}
        </Row>
      ) : (
        <Alert variant="light" className="border">Không tìm thấy sản phẩm phù hợp.</Alert>
      )}
    </Container>
  );
}
