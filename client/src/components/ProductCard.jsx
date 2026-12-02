import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { handleProductImageError } from '../utils/productImage';

const currency = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0
});

export default function ProductCard({ product }) {
  return (
    <Card className="product-card h-100">
      <div className="product-image-frame">
        <Card.Img
          variant="top"
          src={product.imageUrl}
          alt={product.name}
          onError={handleProductImageError}
        />
        <span className="category-badge">{product.category}</span>
      </div>
      <Card.Body className="d-flex flex-column p-4">
        <Card.Title className="product-title">{product.name}</Card.Title>
        <Card.Text className="product-price">{currency.format(product.price)}</Card.Text>
        <Button as={Link} to={`/products/${product._id}`} variant="primary" className="mt-auto button-gradient">
          Xem chi tiết
        </Button>
      </Card.Body>
    </Card>
  );
}
