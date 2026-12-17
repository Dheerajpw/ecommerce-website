
import { Container, Row } from "react-bootstrap";
import Header from "./components/Header";
import Product from "./components/Product";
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
  return (
    <>
      <Header />

      <Container className="py-5">
        <h2 className="text-center mb-5">MUSIC COLLECTION</h2>

        <Row>
          {productsArr.map((product, index) => (
            <Product key={index} product={product} />
          ))}
        </Row>
      </Container>
    </>
  );
}

export default App;
