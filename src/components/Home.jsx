
import { Container, Button } from "react-bootstrap";

const tours = [
  { date: "JUL 16", city: "DETROIT, MI", venue: "DTE ENERGY MUSIC THEATRE" },
  { date: "JUL 19", city: "TORONTO, ON", venue: "BUDWEISER STAGE" },
  { date: "JUL 22", city: "BRISTOW, VA", venue: "JIGGY LUBE LIVE" },
  { date: "JUL 29", city: "PHOENIX, AZ", venue: "AK-CHIN PAVILION" },
  { date: "AUG 2", city: "LAS VEGAS, NV", venue: "T-MOBILE ARENA" },
  { date: "AUG 7", city: "CONCORD, CA", venue: "CONCORD PAVILION" },
];

function Home() {
  return (
    <>
      <section className="home-hero">
        <h1>THE GENERICS</h1>

        <Button variant="outline-info" size="lg">
          Get our Latest Album
        </Button>

        <div className="play-button-wrapper">
          <Button variant="outline-info" className="play-button">
            ►
          </Button>
        </div>
      </section>

      <Container className="tours-section py-5">
        <h2 className="text-center mb-4">TOURS</h2>

        {tours.map((tour) => (
          <div className="tour-row" key={tour.date}>
            <span className="tour-date">{tour.date}</span>
            <span className="tour-city">{tour.city}</span>
            <span className="tour-venue">{tour.venue}</span>

            <Button variant="info" className="ticket-button">
              BUY TICKETS
            </Button>
          </div>
        ))}
      </Container>
    </>
  );
}

export default Home;