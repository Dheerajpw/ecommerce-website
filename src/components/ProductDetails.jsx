
import { useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import productsArr from "../data/products";

function ProductDetails() {
  const { productId } = useParams();
  const history = useHistory();

  const product = productsArr.find(
    (item) => item.id === productId
  );

  const [selectedImage, setSelectedImage] = useState(
    product?.imageUrl || ""
  );

  const [isZoomed, setIsZoomed] = useState(false);

  if (!product) {
    return (
      <Container className="py-5 text-center">
        <h2>Product Not Found</h2>
        <Button onClick={() => history.push("/store")}>
          Back to Store
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Button
        variant="secondary"
        className="mb-4"
        onClick={() => history.push("/store")}
      >
        Back to Store
      </Button>

      <Row>
        <Col md={6}>
          <Card className="p-3 shadow-sm">
            <div
              className="text-center overflow-hidden"
              onClick={() => setIsZoomed((prev) => !prev)}
              style={{ cursor: "zoom-in" }}
            >
              <img
                src={selectedImage}
                alt={product.title}
                style={{
                  width: "100%",
                  maxHeight: "400px",
                  objectFit: "contain",
                  transform: isZoomed ? "scale(1.8)" : "scale(1)",
                  transition: "transform 0.3s ease",
                }}
              />
            </div>

            <p className="text-center text-muted mt-2">
              Click image to zoom in/out
            </p>

            <div className="d-flex gap-2 justify-content-center flex-wrap">
              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  onClick={() => {
                    setSelectedImage(image);
                    setIsZoomed(false);
                  }}
                  style={{
                    width: "75px",
                    height: "75px",
                    objectFit: "contain",
                    border: selectedImage === image
                      ? "2px solid blue"
                      : "1px solid #ccc",
                    padding: "5px",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </Card>
        </Col>

        <Col md={6}>
          <h2>{product.title}</h2>
          <h4 className="text-success mb-3">
            ₹{product.price}
          </h4>

          <Button
            variant="primary"
            onClick={() => history.push("/store")}
          >
            Back to Products
          </Button>

          <hr />

          <h3>Customer Reviews</h3>

          {product.reviews.map((review) => (
            <Card key={review.id} className="mb-3 p-3">
              <h5>{review.name}</h5>
              <p className="text-warning mb-1">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </p>
              <p className="mb-0">{review.comment}</p>
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
  );
}

export default ProductDetails;
