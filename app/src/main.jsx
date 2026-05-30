import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./app/App";
import "./index.css";
import ThemeProvider from "./context/ThemeContext";
import SavedCoursesProvider from "./context/SavedCoursesContext";

import { Toaster } from "sonner";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <SavedCoursesProvider>
          <Toaster richColors position="top-right" />
          <App />
        </SavedCoursesProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
