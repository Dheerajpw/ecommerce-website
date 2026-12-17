
import { useState } from "react";
import { Container, Row } from "react-bootstrap";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Product from "./components/Product";
import Cart from "./components/Cart";
import About from "./components/About";

import "./App.css";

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

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleCartClick = () => {
    setIsCartOpen((prevState) => !prevState);
  };

  return (
    <>
      <Header
        onCartClick={handleCartClick}
        isCartOpen={isCartOpen}
      />

      <Routes>
        <Route
          path="/"
          element={
            isCartOpen ? (
              <Cart />
            ) : (
              <Container className="py-5">
                <h2 className="text-center mb-5">
                  MUSIC COLLECTION
                </h2>

                <Row>
                  {productsArr.map((product) => (
                    <Product
                      key={product.title}
                      product={product}
                    />
                  ))}
                </Row>
              </Container>
            )
          }
        />

        <Route path="/about.html" element={<About />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
