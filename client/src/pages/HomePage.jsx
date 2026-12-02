import { useEffect, useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, InputGroup, Row, Spinner } from 'react-bootstrap';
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
      <section className="hero-banner mb-5">
        <div className="hero-content">
          <span className="hero-eyebrow">KHÁM PHÁ BỘ SƯU TẬP</span>
          <h1>Sản phẩm dành cho bạn</h1>
          <p>Tìm những món đồ hữu ích cho công việc và cuộc sống mỗi ngày.</p>
          <div className="hero-benefits">
            <span><i aria-hidden="true">✓</i> Giao hàng toàn quốc</span>
            <span><i aria-hidden="true">✓</i> Bảo hành chính hãng</span>
            <span><i aria-hidden="true">✓</i> Hỗ trợ 24/7</span>
          </div>
        </div>
        <div className="hero-decoration" aria-hidden="true">
          <span className="hero-orbit hero-orbit-one" />
          <span className="hero-orbit hero-orbit-two" />
          <img
            className="hero-shipper"
            src="/shipper.png"
            alt=""
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
        </div>
      </section>
      <Card className="search-panel mb-5">
        <Card.Body className="p-3 p-md-4">
          <Form onSubmit={handleSearch}>
            <Row className="g-3 align-items-center">
              <Col md={7}>
                <InputGroup className="search-input-group">
                  <InputGroup.Text>
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                      <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </InputGroup.Text>
                  <Form.Control
                    aria-label="Tìm sản phẩm"
                    placeholder="Tìm theo tên sản phẩm..."
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                  />
                </InputGroup>
              </Col>
              <Col md={3}>
                <Form.Select
                  aria-label="Lọc danh mục"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="filter-select"
                >
                  <option value="">Tất cả danh mục</option>
                  {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                </Form.Select>
              </Col>
              <Col md={2}>
                <Button type="submit" className="w-100 button-gradient">Tìm kiếm</Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>
      <div className="section-heading mb-4">
        <div>
          <span className="section-eyebrow">TUYỂN CHỌN DÀNH CHO BẠN</span>
          <h2 className="h3 fw-bold mb-1">Sản phẩm nổi bật</h2>
        </div>
        {!loading && <span className="product-count">{products.length} sản phẩm</span>}
      </div>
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
