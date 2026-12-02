import { useEffect, useState } from 'react';
import { Alert, Button, Form, Modal } from 'react-bootstrap';

const emptyForm = {
  name: '',
  price: '',
  category: '',
  imageUrl: '',
  description: '',
  stock: 0
};

export default function ProductFormModal({ show, product, onHide, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(product ? {
      name: product.name,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      description: product.description,
      stock: product.stock ?? 0
    } : emptyForm);
    setError('');
  }, [product, show]);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSave({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });
    } catch (saveError) {
      setError(saveError.response?.data?.message || 'Không thể lưu sản phẩm. Vui lòng thử lại.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal show={show} onHide={onHide} centered className="product-form-modal">
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{product ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form.Group className="mb-3">
            <Form.Label>Tên sản phẩm</Form.Label>
            <Form.Control name="name" value={form.name} onChange={updateField} required maxLength={120} />
          </Form.Group>
          <div className="row">
            <Form.Group className="col-md-6 mb-3">
              <Form.Label>Giá (VND)</Form.Label>
              <Form.Control name="price" type="number" min="0" step="1" value={form.price} onChange={updateField} required />
            </Form.Group>
            <Form.Group className="col-md-6 mb-3">
              <Form.Label>Tồn kho</Form.Label>
              <Form.Control name="stock" type="number" min="0" step="1" value={form.stock} onChange={updateField} />
            </Form.Group>
          </div>
          <Form.Group className="mb-3">
            <Form.Label>Danh mục</Form.Label>
            <Form.Control name="category" value={form.category} onChange={updateField} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>URL hình ảnh</Form.Label>
            <Form.Control name="imageUrl" type="url" value={form.imageUrl} onChange={updateField} required />
          </Form.Group>
          <Form.Group>
            <Form.Label>Mô tả</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={form.description}
              onChange={updateField}
              required
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={saving}>Hủy</Button>
          <Button type="submit" disabled={saving}>{saving ? 'Đang lưu...' : 'Lưu sản phẩm'}</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
