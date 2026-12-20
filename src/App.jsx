
import { useState, lazy, Suspense } from "react";
import {
  useHistory,
  useLocation,
  Switch,
  Route,
  Redirect,
} from "react-router-dom";

import Header from "./components/Header";

const Home = lazy(() => import("./components/Home"));
const Store = lazy(() => import("./components/Store"));
const About = lazy(() => import("./components/About"));
const Films = lazy(() => import("./components/Films"));
const Contact = lazy(() => import("./components/Contact"));
const ProductDetails = lazy(() => import("./components/ProductDetails"));
const Signup = lazy(() => import("./components/Signup"));
const Login = lazy(() => import("./components/Login"));
const Profile = lazy(() => import("./components/Profile"));

import { useAuth } from "./context/useAuth";

import "./App.css";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { isLoggedIn } = useAuth();

  const history = useHistory();
  const location = useLocation();

  const handleCartClick = () => {
    if (location.pathname !== "/store") {
      history.push("/store");
      setIsCartOpen(true);
    } else {
      setIsCartOpen((prevState) => !prevState);
    }
  };

  const handleStoreClick = () => {
    setIsCartOpen(false);
  };

  return (
    <>
      <Header
        onCartClick={handleCartClick}
        onStoreClick={handleStoreClick}
        isCartOpen={isCartOpen}
      />

      <Suspense fallback={<h2 className="text-center mt-5">Loading...</h2>}>
        <Switch>
          <Route exact path="/" component={Home} />

          <Route path="/store">
            {isLoggedIn ? (
              <Store isCartOpen={isCartOpen} />
            ) : (
              <Redirect to="/login" />
            )}
          </Route>

          <Route path="/about.html" component={About} />

          <Route path="/films" component={Films} />

          <Route path="/contactus" component={Contact} />

          <Route
            exact
            path="/products/:productId"
            component={ProductDetails}
          />

          <Route exact path="/signup" component={Signup} />

          <Route exact path="/login" component={Login} />

          <Route exact path="/profile">
            {isLoggedIn ? <Profile /> : <Redirect to="/login" />}
          </Route>

          <Redirect to="/" />
        </Switch>
      </Suspense>
    </>
  );
}

export default App;
