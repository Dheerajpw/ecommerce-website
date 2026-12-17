
import { useEffect, useState } from "react";
import {
  Container,
  Card,
  Row,
  Col,
  Spinner,
  Alert,
} from "react-bootstrap";

function Films() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadFilms = async () => {
      try {
        const response = await fetch(
          "https://swapi.info/api/films",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch films");
        }

        const data = await response.json();

        setFilms(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadFilms();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" />
        <p className="mt-2">Loading films...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="text-center mb-5">
        STAR WARS FILMS
      </h2>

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
                  <strong>Release Date:</strong> {film.release_date}
                </p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Films;
