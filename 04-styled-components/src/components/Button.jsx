
import styled, { css } from 'styled-components';

const getVariantStyles = ({ theme, variant }) => {
  switch (variant) {
    case 'outline':
      return css`
        background-color: transparent;
        color: ${theme.colors.primary};
        border-color: ${theme.colors.primary};
        &:hover:not(:disabled) {
          background-color: ${theme.colors.primary};
          color: ${theme.colors.primaryText};
        }
      `;
    case 'ghost':
      return css`
        background-color: transparent;
        color: ${theme.colors.primary};
        border-color: transparent;
        &:hover:not(:disabled) {
          background-color: ${theme.colors.background};
        }
      `;
    case 'solid':
    default:
      return css`
        background-color: ${theme.colors.primary};
        color: ${theme.colors.primaryText};
        border-color: ${theme.colors.primary};
        &:hover:not(:disabled) {
          background-color: ${theme.colors.primaryHover};
          border-color: ${theme.colors.primaryHover};
        }
      `;
  }
};

export const Button = styled.button`
  display: inline-block;
  padding: 10px 20px;
  border-radius: ${({ theme }) => theme.radius};
  border: 2px solid transparent;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  text-align: center;
  transition: all 150ms ease-out;

  &:hover {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  /* Aplica os estilos da variante com base na prop */
  ${(props) => getVariantStyles(props)}
`;

export default Button;