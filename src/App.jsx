import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "./Home";
import Privacy from "./pages/Privacy";
import CaseStudy from "./pages/CaseStudy";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/case/:slug" element={<CaseStudy />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;