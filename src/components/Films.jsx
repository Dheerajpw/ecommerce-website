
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
  Form,
} from "react-bootstrap";

import { databaseURL } from "../firebase";

// Memoized Movie Card
const FilmCard = memo(function FilmCard({
  film,
  onDelete,
  isDeleting,
}) {
  return (
    <Col md={6} lg={4} className="mb-4">
      <Card className="h-100 shadow-sm">
        <Card.Body>
          <Card.Title>{film.title}</Card.Title>

          <p>
            <strong>Opening Text:</strong>
          </p>

          <p>{film.openingText}</p>

          <p>
            <strong>Release Date:</strong>{" "}
            {film.releaseDate}
          </p>

          <Button
            variant="danger"
            onClick={() => onDelete(film.id)}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete Movie"}
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
});

function Films() {
  const [films, setFilms] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");

  // Form state
  const [newMovie, setNewMovie] = useState({
    title: "",
    openingText: "",
    releaseDate: "",
  });

  // Refs
  const timeoutRef = useRef(null);
  const controllerRef = useRef(null);
  const cancelledRef = useRef(false);
  const fetchFilmsRef = useRef(null);

  // Firebase movies URL
  const moviesURL = `${databaseURL}/movies`;

  // Handle form inputs
  const handleInputChange = useCallback((event) => {
    const { name, value } = event.target;

    setNewMovie((prevMovie) => ({
      ...prevMovie,
      [name]: value,
    }));
  }, []);

  // Add movie to Firebase using POST
  const handleAddMovie = useCallback(async (event) => {
    event.preventDefault();

    const NewMovieObj = {
      title: newMovie.title,
      openingText: newMovie.openingText,
      releaseDate: newMovie.releaseDate,
    };

    setIsSaving(true);
    setError("");

    try {
      const response = await fetch(
        `${moviesURL}.json`,
        {
          method: "POST",
          body: JSON.stringify(NewMovieObj),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add movie");
      }

      const data = await response.json();

      // Add saved movie to UI with Firebase ID
      setFilms((prevFilms) => [
        ...prevFilms,
        {
          ...NewMovieObj,
          id: data.name,
        },
      ]);

      setNewMovie({
        title: "",
        openingText: "",
        releaseDate: "",
      });

      console.log("Movie saved successfully:", {
        ...NewMovieObj,
        id: data.name,
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSaving(false);
    }
  }, [newMovie, moviesURL]);

  // Fetch movies from Firebase using GET
  const fetchFilms = useCallback(async () => {
    if (cancelledRef.current) return;

    setIsLoading(true);

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const response = await fetch(
        `${moviesURL}.json`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();

      if (cancelledRef.current) return;

      const loadedMovies = data
        ? Object.entries(data).map(([id, movie]) => ({
            ...movie,
            id,
          }))
        : [];

      setFilms(loadedMovies);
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
        fetchFilmsRef.current?.();
      }, 5000);
    } finally {
      if (!cancelledRef.current) {
        setIsLoading(false);
      }
    }
  }, [moviesURL]);

  // Fetch movies automatically on page load
  useEffect(() => {
    fetchFilmsRef.current = fetchFilms;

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

  // Delete movie from Firebase using DELETE
  const handleDeleteMovie = useCallback(async (id) => {
    setDeletingId(id);
    setError("");

    try {
      const response = await fetch(
        `${moviesURL}/${encodeURIComponent(id)}.json`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete movie");
      }

      // Update UI after successful deletion
      setFilms((prevFilms) =>
        prevFilms.filter((film) => film.id !== id)
      );

      console.log("Movie deleted successfully:", id);
    } catch (error) {
      setError(error.message);
    } finally {
      setDeletingId(null);
    }
  }, [moviesURL]);

  // Cancel retry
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

  // Manual fetch button
  const handleFetchClick = useCallback(() => {
    cancelledRef.current = false;
    setError("");
    setIsRetrying(false);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    fetchFilms();
  }, [fetchFilms]);

  // Memoize movie cards
  const movieCards = useMemo(() => {
    return films.map((film) => (
      <FilmCard
        key={film.id}
        film={film}
        onDelete={handleDeleteMovie}
        isDeleting={deletingId === film.id}
      />
    ));
  }, [films, handleDeleteMovie, deletingId]);

  return (
    <Container className="py-5">

      <h2 className="text-center mb-4">
        STAR WARS FILMS
      </h2>

      {/* Add Movie Form */}
      <Card className="p-4 mb-3 shadow-sm">
        <Form onSubmit={handleAddMovie}>

          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>

            <Form.Control
              type="text"
              name="title"
              value={newMovie.title}
              onChange={handleInputChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Opening Text</Form.Label>

            <Form.Control
              as="textarea"
              rows={4}
              name="openingText"
              value={newMovie.openingText}
              onChange={handleInputChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Release Date</Form.Label>

            <Form.Control
              type="date"
              name="releaseDate"
              value={newMovie.releaseDate}
              onChange={handleInputChange}
              required
            />
          </Form.Group>

          <div className="text-center">
            <Button
              type="submit"
              disabled={isSaving}
              style={{
                backgroundColor: "#24004d",
                border: "none",
                borderRadius: "25px",
                padding: "8px 25px",
              }}
            >
              {isSaving ? "Adding Movie..." : "Add Movie"}
            </Button>
          </div>

        </Form>
      </Card>

      {/* Fetch Movies Button */}
      <Card className="p-4 mb-4 shadow-sm">
        <div className="text-center">
          <Button
            onClick={handleFetchClick}
            disabled={isLoading}
            style={{
              backgroundColor: "#24004d",
              border: "none",
              borderRadius: "25px",
              padding: "8px 25px",
            }}
          >
            Fetch Movies
          </Button>
        </div>
      </Card>

      {/* Loading */}
      {isLoading && (
        <div className="text-center my-4">
          <Spinner animation="border" />
          <p className="mt-2">Fetching movies...</p>
        </div>
      )}

      {/* Error and Retry */}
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

      {/* Movies List */}
      {!isLoading && films.length > 0 && (
        <Row>
          {movieCards}
        </Row>
      )}

      {!isLoading && films.length === 0 && !error && (
        <p className="text-center">
          No movies found. Add a new movie!
        </p>
      )}

    </Container>
  );
}

export default Films;
