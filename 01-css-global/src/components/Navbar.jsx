import React from 'react';

function Navbar({ currentTheme, onToggleTheme }) {
    return (
        <header className="navbar">
            <div className="navbar__logo">
                NossaLoja
            </div>
            <div className="navbar__actions">
                <button
                    className="theme-toggle"
                    onClick={onToggleTheme}
                    aria-label={`Mudar para tema ${currentTheme === 'light' ? 'escuro' : 'claro'}`}
                >
                    {currentTheme === 'light' ? '🌙' : '☀️'}
                </button>
                <div className="cart-badge" aria-label="Carrinho de compras com 3 itens">
                    🛒
                    <span className="cart-badge__count" aria-hidden="true">3</span>
                </div>
            </div>
        </header>
    );
}

export default Navbar;