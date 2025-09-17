import styled, { css } from 'styled-components';
import Button from './Button';

const CardWrapper = styled.article`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: 
    transform ${({ theme }) => theme.transitionDuration} ease-in-out, 
    box-shadow ${({ theme }) => theme.transitionDuration} ease-in-out;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const ImageContainer = styled.div`
  aspect-ratio: 1 / 1;
  background-color: ${({ theme }) => theme.colors.background};
  position: relative;
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Tag = styled.div`
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.tagText};
  border-radius: ${({ theme }) => theme.radius};

  /* Estilos dinâmicos baseados na prop 'type' */
  ${({ type, theme }) => type === 'Novo' && css`
    background-color: ${theme.colors.tagNew};
  `}
  
  ${({ type, theme }) => type === 'Promo' && css`
    background-color: ${theme.colors.tagPromo};
  `}
`;

const CardBody = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex-grow: 1; /* Faz o corpo ocupar o espaço restante */
`;

const Title = styled.h2`
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
  height: 2.8em; /* 2 * line-height */
  margin: 0 0 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Rating = styled.div`
  color: ${({ theme }) => theme.colors.rating};
  margin-bottom: 12px;
  font-size: 0.9rem;
  
  span {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-left: 4px;
  }
`;

const Price = styled.p`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.textPrimary};
  margin: 0 0 16px;
`;

function ProductCard({ product }) {
    const formattedPrice = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(product.price);

    return (
        <CardWrapper aria-labelledby={`product-title-${product.id}`}>
            <ImageContainer>
                {product.tag && (
                    <Tag type={product.tag}>
                        {product.tag}
                    </Tag>
                )}
                <CardImage src={product.imageUrl} alt={product.title} loading="lazy" />
            </ImageContainer>

            <CardBody>
                <Title id={`product-title-${product.id}`}>
                    {product.title}
                </Title>

                <Rating>
                    {'★'.repeat(Math.round(product.rating))}
                    {'☆'.repeat(5 - Math.round(product.rating))}
                    <span>({product.rating})</span>
                </Rating>

                <Price>{formattedPrice}</Price>

                <Button
                    variant="outline"
                    style={{ marginTop: 'auto', width: '100%' }}
                >
                    Adicionar
                </Button>
            </CardBody>
        </CardWrapper>
    );
}

export default ProductCard;