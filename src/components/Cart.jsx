
import { useEffect } from "react";
import { Container, Row, Col, Button, Image } from "react-bootstrap";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart, fetchCart } = useCart();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  return (
    <Container className="py-5">
      <h2 className="text-center mb-5">YOUR CART</h2>

      <Row className="fw-bold border-bottom pb-3 mb-3">
        <Col xs={5}>ITEM</Col>
        <Col xs={3}>PRICE</Col>
        <Col xs={2}>QUANTITY</Col>
        <Col xs={2}>REMOVE</Col>
      </Row>

      {cartItems.length === 0 ? (
        <h5 className="text-center my-5">
          Your cart is empty!
        </h5>
      ) : (
        cartItems.map((item) => (
          <Row
            key={item.title}
            className="align-items-center border-bottom py-3"
          >
            <Col xs={5} className="d-flex align-items-center gap-2">
              <Image
                src={item.imageUrl}
                alt={item.title}
                width={65}
                height={65}
                className="cart-image"
              />

              <span className="fw-semibold">
                {item.title}
              </span>
            </Col>

            <Col xs={3}>
              ₹{item.price}
            </Col>

            <Col xs={2}>
              {item.quantity}
            </Col>

            <Col xs={2}>
              <Button
                variant="danger"
                size="sm"
                onClick={() => removeFromCart(item.title)}
              >
                Remove
              </Button>
            </Col>
          </Row>
        ))
      )}
    </Container>
  );
}

export default Cart;
