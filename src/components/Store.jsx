
import { Container, Row } from "react-bootstrap";
import Product from "./Product";
import Cart from "./Cart";
import productsArr from "../data/products";

function Store({ isCartOpen }) {
  return (
    <Container className="py-5">
      {isCartOpen ? (
        <Cart />
      ) : (
        <>
          <h2 className="text-center mb-5">MUSIC COLLECTION</h2>

          <Row>
            {productsArr.map((product) => (
              <Product key={product.id} product={product} />
            ))}
          </Row>
        </>
      )}
    </Container>
  );
}

export default Store;
