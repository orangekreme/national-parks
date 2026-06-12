import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/index.css';
import HomePage from './pages/HomePage';
import TrackerPage from './pages/TrackerPage';
import VictoriaPage from './pages/VictoriaPage';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tracker" element={<TrackerPage />} />
        <Route path="/victoria" element={<VictoriaPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
