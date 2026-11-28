
import { useSelector, useDispatch } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

import { logoutUser } from '../../redux/slices/usersSlice';

const HeaderContainer = styled.header`
  background: ${({ theme }) => theme.colors.white};
  padding: 12px 3%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  box-shadow: ${({ theme }) => theme.shadows.soft};
  position: sticky;
  top: 0;
  z-index: 100;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
  }
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  min-width: 0;
`;

const Logo = styled.img`
  width: 310px;
  max-width: 100%;
  height: 90px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 260px;
    height: 75px;
  }
`;

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 35px;

  @media (max-width: 900px) {
    gap: 20px;
  }

  @media (max-width: 600px) {
    width: 100%;
    flex-wrap: wrap;
    gap: 20px;
  }
`;

const NavItem = styled(NavLink)`
  color: ${({ theme }) => theme.colors.text};
  font-size: 15px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: color 0.3s;

  &.active,
  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

const CartLink = styled(Link)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const CartImage = styled.img`
  width: 75px;
  height: 75px;
  object-fit: contain;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.08);
  }

  @media (max-width: 600px) {
    width: 65px;
    height: 65px;
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: 0;
  right: 0;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
`;

const UserActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
`;

const WelcomeMessage = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 13px;
  font-weight: 600;
`;

const AuthLink = styled(Link)`
  color: ${({ theme }) => theme.colors.secondary};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.textSecondary};
    text-decoration: underline;
  }
`;

const LogoutButton = styled.button`
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.secondary};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.textSecondary};
    text-decoration: underline;
  }
`;

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const currentUser = useSelector((state) => state.users.currentUser);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/');
  };

  return (
    <HeaderContainer>
      <CartLink to="/cart" aria-label="Ir al carrito">
        <CartImage src="/images/carrito.png" alt="" />
        {totalItems > 0 && (
          <CartBadge>{totalItems}</CartBadge>
        )}
      </CartLink>

      <Brand to="/">
        <Logo src="/images/logo.png" alt="GlossWeb" />
      </Brand>

      <Navigation>
        <NavItem to="/" end>Inicio</NavItem>
        <NavItem to="/nosotros">Nosotros</NavItem>
        <NavItem to="/contacto">Contacto</NavItem>

        <UserActions>
          {currentUser ? (
  <>
              <WelcomeMessage>
                ¡Hola, {currentUser.name}!
              </WelcomeMessage>

              <AuthLink to="/account">
                MI CUENTA
              </AuthLink>

              <LogoutButton
                type="button"
                onClick={handleLogout}
              >
                CERRAR SESIÓN
              </LogoutButton>
            </>
          ) : (
            <>
              <AuthLink to="/login">
                INICIAR SESIÓN
              </AuthLink>

              <AuthLink to="/register">
                CREAR CUENTA
              </AuthLink>
            </>
          )}
        </UserActions>
      </Navigation>
    </HeaderContainer>
  );
}

export default Header;

