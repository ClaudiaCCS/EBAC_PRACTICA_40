
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { addToCart } from '../../redux/slices/cartSlice';

const Card = styled.article`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.soft};
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
`;

const ImageContainer = styled.div`
  height: 240px;
  padding: 15px;
  background: #FAF4F5;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;

  ${Card}:hover & {
    transform: scale(1.05);
  }
`;

const ProductInfo = styled.div`
  padding: 20px;
`;

const Category = styled.span`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 600;
`;

const ProductName = styled.h3`
  font-family: ${({ theme }) => theme.fonts.secondary};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 19px;
  margin: 10px 0;
  min-height: 46px;
`;

const Description = styled.p`
  color: #82777B;
  font-size: 13px;
  line-height: 1.6;
  min-height: 42px;
`;

const Price = styled.p`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 22px;
  font-weight: 700;
  margin: 18px 0;
`;

const AddButton = styled.button`
  width: 100%;
  padding: 13px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(
    110deg,
    #B97875,
    #D99AAF,
    #B97875
  );
  color: white;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: 0.3s;

  &:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-2px);
  }

  &:disabled {
    background: #cccccc;
    cursor: not-allowed;
  }
`;

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <Card>
      <ImageContainer>
        <ProductImage
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
      </ImageContainer>

      <ProductInfo>
        <Category>{product.category}</Category>

        <ProductName>{product.name}</ProductName>

        <Description>
          {product.description}
        </Description>

        <Price>
          {product.price.toLocaleString('es-MX', {
            style: 'currency',
            currency: 'MXN',
          })}
        </Price>

        <AddButton
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
        >
          {product.stock > 0
            ? 'Agregar al carrito'
            : 'Producto agotado'}
        </AddButton>
      </ProductInfo>
    </Card>
  );
}

export default ProductCard;
