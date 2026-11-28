
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../../redux/slices/cartSlice';

const CartContainer = styled.main`
  padding: 40px 5%;
  min-height: 100vh;
  background: #fff9fc;
`;

const Title = styled.h1`
  color: #091e3f;
  text-align: center;
  margin-bottom: 30px;
`;

const CartList = styled.section`
  max-width: 900px;
  margin: auto;
`;

const CartItem = styled.article`
  display: flex;
  align-items: center;
  gap: 20px;
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 15px;
  box-shadow: 0 3px 12px rgba(0,0,0,0.06);

  @media (max-width: 600px) {
    flex-wrap: wrap;
  }
`;

const ProductImage = styled.img`
  width: 100px;
  height: 100px;
  object-fit: contain;
`;

const ProductInfo = styled.div`
  flex: 1;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
`;

const Button = styled.button`
  border: none;
  border-radius: 6px;
  padding: 8px 12px;
  cursor: pointer;
  background: #f2d5e1;
  color: #091e3f;
  font-weight: bold;

  &:hover {
    background: #d98ba9;
    color: white;
  }
`;

const RemoveButton = styled(Button)`
  background: #f8e5ec;
  color: #b34c70;
`;

const Total = styled.div`
  text-align: right;
  font-size: 24px;
  font-weight: bold;
  color: #c4779a;
  margin-top: 30px;
`;


const CheckoutButton = styled(Link)`
  display: block;
  width: fit-content;
  margin: 25px 0 0 auto;
  padding: 14px 28px;
  border-radius: 10px;
  background: #B97875;
  color: white;
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
  letter-spacing: 1px;
  transition: all 0.3s ease;

  &:hover {
    background: #713F4C;
    transform: translateY(-2px);
  }

  @media (max-width: 600px) {
    width: 100%;
    text-align: center;
  }
`;


const EmptyMessage = styled.p`
  text-align: center;
  color: #777;
  padding: 50px 0;
`;

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <CartContainer>
      <Title>Mi carrito de compras</Title>

      <CartList>
        {cartItems.length === 0 ? (
          <EmptyMessage>
            Tu carrito está vacío.
            ¡Descubre nuestros productos!
          </EmptyMessage>
        ) : (
          <>
            {cartItems.map((item) => (
              <CartItem key={item.id}>
                <ProductImage
                  src={item.image}
                  alt={item.name}
                />

                <ProductInfo>
                  <h3>{item.name}</h3>

                  <p>
                    {item.price.toLocaleString('es-MX', {
                      style: 'currency',
                      currency: 'MXN',
                    })}
                  </p>

                  <QuantityControls>
                    <Button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.id))
                      }
                    >
                      -
                    </Button>

                    <span>{item.quantity}</span>

                    <Button
                      onClick={() =>
                        dispatch(increaseQuantity(item.id))
                      }
                      disabled={item.quantity >= item.stock}
                    >
                      +
                    </Button>
                  </QuantityControls>
                </ProductInfo>

                <RemoveButton
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                >
                  Eliminar
                </RemoveButton>
              </CartItem>
            ))}

            <Total>
              Total: {total.toLocaleString('es-MX', {
                style: 'currency',
                currency: 'MXN',
              })}
            </Total>
            <CheckoutButton to="/checkout">
              FINALIZAR COMPRA
            </CheckoutButton>
          </>
        )}
      </CartList>
    </CartContainer>
  );
}

export default Cart;
