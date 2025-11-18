import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import context from './utils/context.jsx';

createRoot(document.getElementById('root')).render(
 <context>
   <BrowserRouter>
    <App />
  </BrowserRouter>
</context>
);
