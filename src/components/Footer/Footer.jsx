
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: #713F4C;
  color: #FDFBF9;
  padding: 55px 6% 20px;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
  gap: 40px;
  max-width: 1300px;
  margin: auto;
  padding-bottom: 40px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const BrandSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;


const Logo = styled.img`
  width: 300px;
  max-width: 100%;
  height: 110px;
  object-fit: contain;
  object-position: left center;
  mix-blend-mode: screen;

  @media (max-width: 550px) {
    width: 250px;
    height: 90px;
  }
`;


const Description = styled.p`
  font-size: 14px;
  line-height: 1.8;
  color: #F3DDE3;
  max-width: 300px;
`;

const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const FooterTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.secondary};
  color: #F2C2C8;
  font-size: 21px;
  margin-bottom: 8px;
`;

const FooterLink = styled(Link)`
  color: #FDFBF9;
  font-size: 14px;
  transition: color 0.3s;

  &:hover {
    color: #F2C2C8;
  }
`;

const FooterText = styled.p`
  color: #F3DDE3;
  font-size: 14px;
  line-height: 1.8;
`;

const Divider = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 20px;
  text-align: center;
`;

const Copyright = styled.p`
  color: #F3DDE3;
  font-size: 13px;
  line-height: 1.8;
`;

function Footer() {
  return (
    <FooterContainer>
      <FooterContent>

        <BrandSection>
          <Link to="/">
            <Logo
              src="/images/logo_footer.png"
              alt="GlossWeb"
            />
          </Link>

          <Description>
            En GlossWeb creemos que cada persona tiene
            una belleza única. Descubre nuestra selección
            de maquillaje, cuidado y accesorios para
            expresar tu propio estilo.
          </Description>
        </BrandSection>

        <FooterColumn>
          <FooterTitle>Explora</FooterTitle>

          <FooterLink to="/">Inicio</FooterLink>
          <FooterLink to="/nosotros">Nosotros</FooterLink>
          <FooterLink to="/contacto">Contacto</FooterLink>
          <FooterLink to="/cart">Mi carrito</FooterLink>
        </FooterColumn>

        <FooterColumn>
          <FooterTitle>Categorías</FooterTitle>

          <FooterLink to="/#productos">
            Bases de maquillaje
          </FooterLink>

          <FooterLink to="/#productos">
            Labiales
          </FooterLink>

          <FooterLink to="/#productos">
            Sombras
          </FooterLink>

          <FooterLink to="/#productos">
            Pestañas y rímel
          </FooterLink>
        </FooterColumn>

        <FooterColumn>
          <FooterTitle>Tu experiencia GlossWeb</FooterTitle>

          <FooterText>
            Encuentra tus productos favoritos y disfruta
            de una experiencia de compra pensada para ti.
          </FooterText>

          <FooterText>
            Belleza que inspira.
          </FooterText>
        </FooterColumn>

      </FooterContent>

      <Divider>
        <Copyright>
          © {new Date().getFullYear()} GlossWeb.
          Todos los derechos reservados.
        </Copyright>
      </Divider>
    </FooterContainer>
  );
}

export default Footer;
