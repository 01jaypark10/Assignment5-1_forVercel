import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App, { setRoot, loadInitialData } from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

setRoot(root);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

loadInitialData();
