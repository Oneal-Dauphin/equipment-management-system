import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // This imports your new App component
import './index.css'; // This should now only have the Tailwind directives

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);