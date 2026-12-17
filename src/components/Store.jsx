

import { Container, Row } from "react-bootstrap";

import Product from "./Product";
import Cart from "./Cart";

const productsArr = [
  {
    title: "Colors",
    price: 100,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%201.png",
  },
  {
    title: "Black and white Colors",
    price: 50,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%202.png",
  },
  {
    title: "Yellow and Black Colors",
    price: 70,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%203.png",
  },
  {
    title: "Blue Color",
    price: 100,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%204.png",
  },
];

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
              <Product key={product.title} product={product} />
            ))}
          </Row>
        </>
      )}
    </Container>
  );
}

export default Store;