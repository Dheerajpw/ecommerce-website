
import { useEffect, useRef, useState } from "react";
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
  const [isRetrying, setIsRetrying] = useState(false);
  const [error, setError] = useState("");

  const retryTimeoutRef = useRef(null);
  const abortControllerRef = useRef(null);
  const retryCancelledRef = useRef(false);

  const fetchFilms = async () => {
    setIsLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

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
      setError("");
      setIsRetrying(false);
      retryCancelledRef.current = true;
    } catch (error) {
      // Do not retry if the user cancelled the request.
      if (
        retryCancelledRef.current ||
        error.name === "AbortError"
      ) {
        return;
      }

      setError("Something went wrong....Retrying");
      setIsRetrying(true);

      // Try again after 5 seconds.
      retryTimeoutRef.current = setTimeout(() => {
        if (!retryCancelledRef.current) {
          fetchFilms();
        }
      }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const startFetching = () => {
    retryCancelledRef.current = false;
    setError("");
    setIsRetrying(false);
    fetchFilms();
  };

  const cancelRetry = () => {
    retryCancelledRef.current = true;

    clearTimeout(retryTimeoutRef.current);

    abortControllerRef.current?.abort();

    setIsRetrying(false);
    setIsLoading(false);
    setError("Retrying cancelled.");
  };

  // Clear the timer and cancel the request if the component unmounts.
  useEffect(() => {
    return () => {
      retryCancelledRef.current = true;
      clearTimeout(retryTimeoutRef.current);
      abortControllerRef.current?.abort();
    };
  }, []);

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">
        STAR WARS FILMS
      </h2>

      <div className="text-center mb-4">
        {!isRetrying && (
          <Button
            variant="primary"
            onClick={startFetching}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Fetch Films"}
          </Button>
        )}

        {isRetrying && (
          <Button
            variant="danger"
            onClick={cancelRetry}
          >
            Cancel Retry
          </Button>
        )}
      </div>

      {isLoading && (
        <div className="text-center my-4">
          <Spinner animation="border" />
          <p className="mt-2">Fetching films...</p>
        </div>
      )}

      {error && (
        <Alert variant={isRetrying ? "warning" : "danger"}>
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
