
import { Card, Button, Col } from "react-bootstrap";
import { useCart } from "../context/CartContext";

function Product({ product }) {
  const { addToCart } = useCart();

  return (
    <Col md={6} lg={3} className="mb-4">
      <Card className="h-100 shadow-sm">
        <Card.Img
          variant="top"
          src={product.imageUrl}
          alt={product.title}
          className="product-image"
        />

        <Card.Body className="d-flex flex-column">
          <Card.Title>{product.title}</Card.Title>

          <div className="mt-auto d-flex justify-content-between align-items-center">
            <span className="fw-bold">
              ₹{product.price}
            </span>

            <Button
              variant="primary"
              onClick={() => addToCart(product)}
            >
              ADD TO CART
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Product;
