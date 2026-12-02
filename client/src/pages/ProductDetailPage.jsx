import { useEffect, useState } from 'react';
import { Alert, Button, Col, Container, Row, Spinner } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { handleProductImageError } from '../utils/productImage';

const currency = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0
});

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    axiosClient.get(`/products/${id}`)
      .then(({ data }) => {
        if (active) setProduct(data.product);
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
  }, [id]);

  if (loading) {
    return <Container className="py-5 text-center"><Spinner animation="border" role="status" /></Container>;
  }
  if (error) {
    return <Container className="py-5"><Alert variant="danger">{error}</Alert><Button as={Link} to="/" variant="outline-primary">Quay lại</Button></Container>;
  }
  if (!product) return null;

  return (
    <Container className="py-5 product-detail-page">
      <Button as={Link} to="/" variant="link" className="back-link mb-4">← Quay lại danh sách</Button>
      <Row className="g-4 g-lg-5 align-items-center">
        <Col lg={6}>
          <div className="detail-image-frame">
            <img src={product.imageUrl} alt={product.name} className="img-fluid w-100" onError={handleProductImageError} />
          </div>
        </Col>
        <Col lg={6}>
          <div className="detail-copy">
            <span className="category-label">{product.category}</span>
            <h1 className="detail-title">{product.name}</h1>
            <p className="detail-price">{currency.format(product.price)}</p>
            <div className="stock-status"><span /> Còn {product.stock} sản phẩm</div>
            <div className="detail-divider" />
            <h2 className="h5 fw-bold">Mô tả sản phẩm</h2>
            <p className="detail-description">{product.description}</p>
            <div className="detail-service-note">
              <span aria-hidden="true">✓</span> Sản phẩm chính hãng, hỗ trợ đổi trả dễ dàng
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
