
import { useState } from "react";
import {
  Container,
  Card,
  Row,
  Col,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";

function Films() {
  const [films, setFilms] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchFilms = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://swapi.info/api/films"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch films");
      }

      const data = await response.json();

      setFilms(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">
        STAR WARS FILMS
      </h2>

      <div className="text-center mb-4">
        <Button
          variant="primary"
          onClick={fetchFilms}
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Fetch Films"}
        </Button>
      </div>

      {isLoading && (
        <div className="text-center my-4">
          <Spinner animation="border" />
          <p className="mt-2">Fetching films...</p>
        </div>
      )}

      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}

      {!isLoading && films.length > 0 && (
        <Row>
          {films.map((film) => (
            <Col
              md={6}
              lg={4}
              className="mb-4"
              key={film.episode_id}
            >
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>{film.title}</Card.Title>

                  <p>
                    <strong>Episode:</strong> {film.episode_id}
                  </p>

                  <p>
                    <strong>Director:</strong> {film.director}
                  </p>

                  <p>
                    <strong>Producer:</strong> {film.producer}
                  </p>

                  <p>
                    <strong>Release Date:</strong>{" "}
                    {film.release_date}
                  </p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Films;
