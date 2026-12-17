
import { Container } from "react-bootstrap";

function About() {
  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">About Us</h1>

      <div className="d-flex flex-column flex-md-row align-items-center gap-4">
        <img
          src="https://prasadyash2411.github.io/ecom-website/img/Album%201.png"
          alt="Music collection"
          className="about-image"
        />

        <div>
          <h3>Our Story</h3>
          <p>
            Welcome to our E-Commerce Store. We are passionate about
            music and providing quality products to our customers.
            Our goal is to make shopping simple, enjoyable and
            accessible to everyone.
          </p>
          <p>
            Explore our collection and discover products that
            match your interests. Thank you for being a part of
            our journey!
          </p>
        </div>
      </div>
    </Container>
  );
}

export default About;
