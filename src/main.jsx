/**
 * Application Entry Point
 * 
 * PROBLEM IT SOLVES: Initializes React app, Redux store, and renders root component.
 * This is where everything starts.
 * 
 * HOW IT WORKS:
 * - Creates Redux store
 * - Wraps app with Redux Provider
 * - Renders App component to DOM
 * 
 * REAL-WORLD: main.jsx is the entry because:
 * - React 18+ pattern
 * - Global providers (Redux, Router) go here
 * - Error boundaries can wrap here
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);








