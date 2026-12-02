import { useEffect, useState } from 'react';
import { Alert, Button, Col, Container, Row, Spinner } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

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
    <Container className="py-5">
      <Button as={Link} to="/" variant="outline-secondary" className="mb-4">← Quay lại danh sách</Button>
      <Row className="g-5 align-items-start">
        <Col lg={6}>
          <img src={product.imageUrl} alt={product.name} className="img-fluid rounded shadow-sm w-100" />
        </Col>
        <Col lg={6}>
          <span className="badge text-bg-light mb-3">{product.category}</span>
          <h1 className="fw-bold">{product.name}</h1>
          <p className="fs-3 text-primary fw-semibold">{currency.format(product.price)}</p>
          <p className="text-muted">Tồn kho: {product.stock}</p>
          <hr />
          <h2 className="h5">Mô tả sản phẩm</h2>
          <p className="lh-lg">{product.description}</p>
        </Col>
      </Row>
    </Container>
  );
}
