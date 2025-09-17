import React, { useState, useEffect } from 'react';
import { products } from './data';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import SkeletonCard from './components/SkeletonCard';

import './index.css';

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <Navbar currentTheme={theme} onToggleTheme={toggleTheme} />
      <main className="container">
        <h1>Nossos Produtos</h1>
        <div className="product-grid">
          {loading
            ?
            Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            :
            products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </main>
    </>
  );
}

export default App;