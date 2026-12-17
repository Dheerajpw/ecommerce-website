
import { useState } from "react";
import {
  useNavigate,
  useLocation,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Films from "./components/Films";

import Header from "./components/Header";
import Home from "./components/Home";
import Store from "./components/Store";
import About from "./components/About";

import "./App.css";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleCartClick = () => {
    if (location.pathname !== "/store") {
      navigate("/store");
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

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/store"
          element={<Store isCartOpen={isCartOpen} />}
        />

        <Route path="/about.html" element={<About />} />
        <Route path="/films" element={<Films />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
