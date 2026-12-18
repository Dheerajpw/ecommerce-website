
import { Card, Button, Col } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { useHistory } from "react-router-dom";

function Product({ product }) {
  const { addToCart } = useCart();
  const history = useHistory();

  const handleViewDetails = () => {
    history.push(`/products/${product.id}`);
  };

  return (
    <Col md={6} lg={3} className="mb-4">
      <Card className="h-100 shadow-sm">
        <Card.Img
          variant="top"
          src={product.imageUrl}
          alt={product.title}
          className="product-image"
          onClick={handleViewDetails}
          style={{ cursor: "pointer" }}
        />

        <Card.Body className="d-flex flex-column">
          <Card.Title>{product.title}</Card.Title>

          <div className="mt-auto">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="fw-bold">₹{product.price}</span>

              <Button
                variant="primary"
                onClick={() => addToCart(product)}
              >
                ADD TO CART
              </Button>
            </div>

            <Button
              variant="outline-dark"
              className="w-100"
              onClick={handleViewDetails}
            >
              VIEW DETAILS
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Product;
