
import { useState } from "react";
import {
  Container,
  Card,
  Form,
  Button,
  Alert,
} from "react-bootstrap";

function Contact() {
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch(
        "https://ecommerce-website-5a1d5-default-rtdb.firebaseio.com/contacts.json",
        {
          method: "POST",
          body: JSON.stringify(userDetails),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit contact details");
      }

      setMessage("Your details have been submitted successfully!");

      setUserDetails({
        name: "",
        email: "",
        phone: "",
      });
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container className="py-5">
      <Card className="mx-auto p-4 shadow-sm" style={{ maxWidth: "600px" }}>
        <h2 className="text-center mb-4">Contact Us</h2>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={userDetails.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email ID</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={userDetails.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phone Number</Form.Label>
            <Form.Control
              type="tel"
              name="phone"
              value={userDetails.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
            />
          </Form.Group>

          <div className="text-center">
            <Button
              type="submit"
              disabled={isSubmitting}
              style={{
                backgroundColor: "#24004d",
                border: "none",
                borderRadius: "25px",
                padding: "8px 25px",
              }}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </Form>

        {message && (
          <Alert variant={message.includes("successfully") ? "success" : "danger"} className="mt-3">
            {message}
          </Alert>
        )}
      </Card>
    </Container>
  );
}

export default Contact;
