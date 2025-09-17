import { useState, useEffect } from 'react';
import { products } from './data';

import Navbar from './components/Navbar/Navbar';
import ProductCard from './components/ProductCard/ProductCard';
import SkeletonCard from './components/SkeletonCard/SkeletonCard';

import styles from './App.module.css';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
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
      <main className={styles.container}>
        <h1 className={styles.title}>Nossos Produtos</h1>
        <div className={styles.productGrid}>
          {loading
            ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            : products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </main>
    </>
  );
}

export default App;