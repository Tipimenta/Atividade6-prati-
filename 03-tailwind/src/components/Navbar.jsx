
function Navbar({ currentTheme, onToggleTheme }) {
  return (
    <header className="fixed top-0 left-0 w-full h-[70px] flex items-center justify-between px-6 bg-surface border-b border-border shadow-md z-50 transition-colors duration-DEFAULT">
      <div className="text-xl font-bold">NossaLoja</div>
      <div className="flex items-center gap-6">
        <button
          onClick={onToggleTheme}
          className="text-2xl w-10 h-10 rounded-full flex items-center justify-center hover:bg-background"
          aria-label={`Mudar para tema ${currentTheme === 'light' ? 'escuro' : 'claro'}`}
        >
          {currentTheme === 'light' ? '🌙' : '☀️'}
        </button>
        <div className="relative text-3xl" aria-label="Carrinho com 3 itens">
          <span>🛒</span>
          <span className="absolute -top-1 -right-2 w-5 h-5 flex items-center justify-center rounded-full bg-tag-promo text-tag-text text-xs font-bold">
            3
          </span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;