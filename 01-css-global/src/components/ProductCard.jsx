import React from 'react';
import Button from './Button';

function ProductCard({ product }) {
    const formattedPrice = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(product.price);

    const getTagClassName = (tag) => {
        if (tag === 'Novo') return 'card__tag--new';
        if (tag === 'Promo') return 'card__tag--promo';
        return '';
    };

    return (
        <article className="card" aria-labelledby={`product-title-${product.id}`}>
            <div className="card__image-container">
                {product.tag && (
                    <div className={`card__tag ${getTagClassName(product.tag)}`}>
                        {product.tag}
                    </div>
                )}
                <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="card__image"
                    loading="lazy"
                    width="400"
                    height="400"
                />
            </div>
            <div className="card__body">
                <h2 id={`product-title-${product.id}`} className="card__title">
                    {product.title}
                </h2>
                <div className="card__rating">
                    {'★'.repeat(Math.round(product.rating))}
                    {'☆'.repeat(5 - Math.round(product.rating))}
                    <span>({product.rating})</span>
                </div>
                <p className="card__price">{formattedPrice}</p>
                <Button variant="outline" className="card__button">
                    Adicionar
                </Button>
            </div>
        </article>
    );
}

export default ProductCard;