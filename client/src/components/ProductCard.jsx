import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const currency = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0
});

export default function ProductCard({ product }) {
  return (
    <Card className="h-100 border-0 shadow-sm">
      <Card.Img
        variant="top"
        src={product.imageUrl}
        alt={product.name}
        style={{ height: '220px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <div className="text-muted small mb-2">{product.category}</div>
        <Card.Title className="h5">{product.name}</Card.Title>
        <Card.Text className="fw-semibold text-primary mb-3">{currency.format(product.price)}</Card.Text>
        <Button as={Link} to={`/products/${product._id}`} variant="outline-primary" className="mt-auto">
          Xem chi tiết
        </Button>
      </Card.Body>
    </Card>
  );
}
