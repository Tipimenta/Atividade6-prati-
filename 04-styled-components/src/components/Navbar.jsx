import styled from 'styled-components';

const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background-color: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.md};
  z-index: 1000;
  transition: 
    background-color ${({ theme }) => theme.transitionDuration}, 
    border-color ${({ theme }) => theme.transitionDuration};
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
`;

const ActionsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

const ThemeToggle = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 150ms ease-out;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background};
  }
`;

const CartBadge = styled.div`
  position: relative;
  font-size: 1.75rem;
`;

const CartCount = styled.span`
  position: absolute;
  top: -4px;
  right: -8px;
  background-color: ${({ theme }) => theme.colors.tagPromo};
  color: ${({ theme }) => theme.colors.tagText};
  font-size: 0.75rem;
  font-weight: bold;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// --- Componente React ---

function Navbar({ currentTheme, onToggleTheme }) {
    return (
        <Header>
            <Logo>NossaLoja</Logo>
            <ActionsContainer>
                <ThemeToggle
                    onClick={onToggleTheme}
                    aria-label={`Mudar para tema ${currentTheme === 'light' ? 'escuro' : 'claro'}`}
                >
                    {currentTheme === 'light' ? '🌙' : '☀️'}
                </ThemeToggle>
                <CartBadge aria-label="Carrinho de compras com 3 itens">
                    🛒
                    <CartCount aria-hidden="true">3</CartCount>
                </CartBadge>
            </ActionsContainer>
        </Header>
    );
}

export default Navbar;