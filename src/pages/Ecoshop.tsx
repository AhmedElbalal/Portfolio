// src/pages/Ecoshop.tsx
import React from 'react';

const Ecoshop = () => {
  return (
    <div className="min-h-screen bg-teslaBlack text-teslaWhite p-4">
      <div className="prose prose-invert max-w-none">
        <h1>Tesla Ecoshop</h1>
        <p>Welcome to the Tesla Ecoshop where you can find sustainable products and accessories.</p>
        <ul>
          <li>Model 3 Accessories</li>
          <li>Charging Equipment</li>
          <li>Apparel</li>
          <li>Lifestyle Products</li>
        </ul>
      </div>
    </div>
  );
};

export default Ecoshop;