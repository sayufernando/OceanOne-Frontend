import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { App } from './App';
import Packages from './pages/Packages';
import About from './pages/About';
export function AppRouter() {
  return <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>;
}