
import { useState } from "react";
import { Container, Row } from "react-bootstrap";

import Header from "./components/Header";
import Product from "./components/Product";
import Cart from "./components/Cart";

import "./App.css";

// Products for Store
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

// Hardcoded Cart Products
const initialCartElements = [
  {
    title: "Colors",
    price: 100,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%201.png",
    quantity: 2,
  },
  {
    title: "Black and white Colors",
    price: 50,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%202.png",
    quantity: 3,
  },
  {
    title: "Yellow and Black Colors",
    price: 70,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%203.png",
    quantity: 1,
  },
];

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [cartItems, setCartItems] = useState(initialCartElements);

  // Open and close cart
  const handleCartClick = () => {
    setIsCartOpen((prevState) => !prevState);
  };

  // Remove product from cart
  const handleRemove = (index) => {
    setCartItems((prevItems) =>
      prevItems.filter((item, i) => i !== index)
    );
  };

  return (
    <>
      <Header
        onCartClick={handleCartClick}
        isCartOpen={isCartOpen}
      />

      {isCartOpen ? (
        <Cart
          cartItems={cartItems}
          onRemove={handleRemove}
        />
      ) : (
        <Container className="py-5">
          <h2 className="text-center mb-5">
            MUSIC COLLECTION
          </h2>

          <Row>
            {productsArr.map((product, index) => (
              <Product
                key={index}
                product={product}
              />
            ))}
          </Row>
        </Container>
      )}
    </>
  );
}

export default App;