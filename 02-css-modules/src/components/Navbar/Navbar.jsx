import styles from './Navbar.module.css';

function Navbar({ currentTheme, onToggleTheme }) {
  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>
        NossaLoja
      </div>
      <div className={styles.actions}>
        <button 
          className={styles.themeToggle} 
          onClick={onToggleTheme}
          aria-label={`Mudar para tema ${currentTheme === 'light' ? 'escuro' : 'claro'}`}
        >
          {currentTheme === 'light' ? '🌙' : '☀️'}
        </button>
        <div className={styles.cartBadge} aria-label="Carrinho de compras com 3 itens">
          🛒
          <span className={styles.count} aria-hidden="true">3</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;