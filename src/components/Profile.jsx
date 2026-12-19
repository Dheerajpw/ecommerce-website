
import { Container, Card } from "react-bootstrap";

function Profile() {
  return (
    <Container className="mt-5">
      <Card className="p-4 shadow">
        <h2>My Profile</h2>
        <hr />
        <h5>Welcome!</h5>
        <p>You are successfully logged in.</p>
      </Card>
    </Container>
  );
}

export default Profile;
