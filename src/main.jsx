import { restorePagesRoute } from "./utils/pagesRouting";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext";
import "./styles/bootstrap.min.css";
import "./styles/bootstrap.bundle.min.js";
import "./styles/custom.css";
import "./styles/features.css";
import "./index.css";
import App from "./App";
restorePagesRoute();
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ShopProvider>
        <App />
      </ShopProvider>
    </BrowserRouter>
  </StrictMode>,
);
