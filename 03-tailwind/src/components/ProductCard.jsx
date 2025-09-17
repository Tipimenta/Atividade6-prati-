import React from 'react';
import Button from './Button';

function ProductCard({ product }) {
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.price);

  const tagClasses = {
    'Novo': 'bg-tag-new',
    'Promo': 'bg-tag-promo',
  };

  return (
    <article className="bg-surface border border-border rounded shadow-sm flex flex-col overflow-hidden transition-all duration-DEFAULT hover:-translate-y-1.5 hover:shadow-lg dark:bg-surface dark:border-border">
      <div className="aspect-square w-full bg-background relative dark:bg-background">
        {product.tag && (
          <div className={`absolute top-3 left-3 px-2 py-1 text-xs font-semibold rounded text-tag-text ${tagClasses[product.tag]}`}>
            {product.tag}
          </div>
        )}
        <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="font-semibold text-text-primary h-[2.8em] line-clamp-2 mb-2 dark:text-text-primary">
          {product.title}
        </h2>

    
        <div className="text-rating text-sm mb-3">
          {'★'.repeat(Math.round(product.rating))}
          <span className="text-text-secondary dark:text-text-secondary">
            {'☆'.repeat(5 - Math.round(product.rating))} ({product.rating})
          </span>
        </div>

  
        <p className="text-2xl font-bold text-azul-teste mb-4">{formattedPrice}</p>

        <Button variant="outline" className="mt-auto w-full">
          Adicionar
        </Button>
      </div>
    </article>
  );
}

export default ProductCard;