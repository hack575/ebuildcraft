import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import Lenis from "lenis";

const lenis = new Lenis({
  duration: 1.1,
  smoothWheel: true,
  lerp: 0.08,
});

window.lenis = lenis;

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});