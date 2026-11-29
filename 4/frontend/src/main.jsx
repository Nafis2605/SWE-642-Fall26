/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Starting point of the React app. It loads the styles and draws the App component into the
 * root div of index.html.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';
import App from './App.jsx';

// createRoot hooks React up to the <div id="root"> in index.html.
// StrictMode only runs extra checks while developing, it does nothing in the real build.
// BrowserRouter lets every component inside App use links and routes.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
