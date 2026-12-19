
import { useState } from "react";
import {
  useHistory,
  useLocation,
  Switch,
  Route,
  Redirect,
} from "react-router-dom";

import Header from "./components/Header";
import Home from "./components/Home";
import Store from "./components/Store";
import About from "./components/About";
import Films from "./components/Films";
import Contact from "./components/Contact";
import ProductDetails from "./components/ProductDetails";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Profile from "./components/Profile";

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
    </>
  );
}

export default App;
