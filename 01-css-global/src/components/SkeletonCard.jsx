import React from 'react';

function SkeletonCard() {
    return (
        <div className="skeleton-card" aria-label="Carregando produto...">
            <div className="skeleton skeleton-card__image"></div>
            <div className="skeleton-card__body">
                <div className="skeleton skeleton-card__line"></div>
                <div className="skeleton skeleton-card__line skeleton-card__line--md"></div>
                <div className="skeleton skeleton-card__line skeleton-card__line--sm" style={{ marginTop: '16px' }}></div>
                <div className="skeleton skeleton-card__button"></div>
            </div>
        </div>
    );
}

export default SkeletonCard;