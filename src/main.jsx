import React from 'react';
import { createRoot } from 'react-dom/client';
import { ShopProvider } from './context/ShopContext';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ShopProvider><App /></ShopProvider>
  </React.StrictMode>
);
