import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Services = lazy(() => import('./pages/Services'));
const Careers = lazy(() => import('./pages/Careers'));

function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-white">
      <div className="w-8 h-8 rounded-full border-3 border-blue-200 border-t-[#1D4ED8] animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Dedicated Standalone Pages */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Navigate to="/#contact" replace />} />
          <Route path="careers" element={<Careers />} />

          {/* Home Section Anchors Redirection */}
          <Route path="facility" element={<Navigate to="/#facility" replace />} />
          <Route path="clients" element={<Navigate to="/#clients" replace />} />

          {/* Catch-all redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
