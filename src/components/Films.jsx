
import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Container,
  Card,
  Row,
  Col,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";

// Memoized individual movie card
const FilmCard = memo(function FilmCard({ film }) {
  return (
    <Col md={6} lg={4} className="mb-4">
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
  );
});

function Films() {
  const [films, setFilms] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [error, setError] = useState("");

  const timeoutRef = useRef(null);
  const controllerRef = useRef(null);
  const cancelledRef = useRef(false);
  const fetchFilmsRef = useRef(null);

  // Fetch movies from API
  const fetchFilms = useCallback(async () => {
    if (cancelledRef.current) return;

    setIsLoading(true);

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const response = await fetch(
        "https://swapi.info/api/films",
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch films");
      }

      const data = await response.json();

      if (cancelledRef.current) return;

      setFilms(data);
      setError("");
      setIsRetrying(false);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    } catch (error) {
      if (error.name === "AbortError") return;
      if (cancelledRef.current) return;

      setError("Something went wrong....Retrying");
      setIsRetrying(true);

      timeoutRef.current = setTimeout(() => {
      fetchFilmsRef.current();
      }, 5000);
    } finally {
      if (!cancelledRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  // Automatically fetch movies when page loads
  useEffect(() => {
  const timer = setTimeout(() => {
    cancelledRef.current = false;
    fetchFilms();
  }, 0);

  return () => {
    clearTimeout(timer);

    cancelledRef.current = true;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (controllerRef.current) {
      controllerRef.current.abort();
    }
  };
}, [fetchFilms]);

  // Cancel automatic retry
  const cancelRetry = useCallback(() => {
    cancelledRef.current = true;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    setIsRetrying(false);
    setIsLoading(false);
    setError("Retrying cancelled.");
  }, []);

  // Memoize movie cards
  const movieCards = useMemo(() => {
    return films.map((film) => (
      <FilmCard key={film.episode_id} film={film} />
    ));
  }, [films]);

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">
        STAR WARS FILMS
      </h2>

      {isLoading && (
        <div className="text-center my-4">
          <Spinner animation="border" />
          <p className="mt-2">Fetching films...</p>
        </div>
      )}

      {error && (
        <Alert variant={isRetrying ? "warning" : "secondary"}>
          {error}

          {isRetrying && (
            <div className="mt-2">
              <p>Trying again in 5 seconds...</p>

              <Button
                variant="danger"
                onClick={cancelRetry}
              >
                Cancel Retry
              </Button>
            </div>
          )}
        </Alert>
      )}

      {!isLoading && films.length > 0 && (
        <Row>
          {movieCards}
        </Row>
      )}
    </Container>
  );
}

export default Films;
