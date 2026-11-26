import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/colors.css'; // all colors live in this file
import './styles/style.css';
import './styles/3d-motion.css';
import './styles/auth-cats.css';
import './styles/glass.css';
import { applyGender } from './gender.js';
import App from './App.jsx';

applyGender();

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
