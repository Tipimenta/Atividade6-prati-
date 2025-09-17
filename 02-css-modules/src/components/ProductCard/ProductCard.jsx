import React from 'react';
import Button from '../Button/Button';
import styles from './ProductCard.module.css';

function ProductCard({ product }) {
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price);

  const tagClasses = {
    'Novo': styles.tagNew,
    'Promo': styles.tagPromo,
  };

  return (
    <article className={styles.card} aria-labelledby={`product-title-${product.id}`}>
      <div className={styles.imageContainer}>
        {product.tag && (
          <div className={`${styles.tag} ${tagClasses[product.tag] || ''}`}>
            {product.tag}
          </div>
        )}
        <img
          src={product.imageUrl}
          alt={product.title}
          className={styles.image}
          loading="lazy"
          width="400"
          height="400"
        />
      </div>
      <div className={styles.body}>
        <h2 id={`product-title-${product.id}`} className={styles.title}>
          {product.title}
        </h2>
        <div className={styles.rating}>
          {'★'.repeat(Math.round(product.rating))}
          {'☆'.repeat(5 - Math.round(product.rating))}
          <span>({product.rating})</span>
        </div>
        <p className={styles.price}>{formattedPrice}</p>
        <Button variant="outline" className={styles.cardButton}>
          Adicionar
        </Button>
      </div>
    </article>
  );
}

export default ProductCard;