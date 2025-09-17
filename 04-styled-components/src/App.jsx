// src/App.jsx
import { useState, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme } from './theme';
import { GlobalStyles } from './GlobalStyles';
import { products } from './data';

import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import SkeletonCard from './components/SkeletonCard';
import styled from 'styled-components';

const MainContainer = styled.main`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 16px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  padding-top: 24px;
  padding-bottom: 24px;
`;

const ProductGrid = styled.div`
  display: grid;
  gap: 24px;
  padding-bottom: 32px;
  grid-template-columns: 1fr;
  
  @media (min-width: 481px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 769px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (min-width: 1025px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const currentTheme = theme === 'light' ? lightTheme : darkTheme;

  return (
    <ThemeProvider theme={currentTheme}>
      <GlobalStyles />
      <Navbar currentTheme={theme} onToggleTheme={toggleTheme} />
      <MainContainer>
        <Title>Nossos Produtos</Title>
        <ProductGrid>
          {loading
            ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            : products.map((product) => <ProductCard key={product.id} product={product} />)}
        </ProductGrid>
      </MainContainer>
    </ThemeProvider>
  );
}

export default App;