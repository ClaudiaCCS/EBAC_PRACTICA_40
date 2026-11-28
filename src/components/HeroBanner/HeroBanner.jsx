
import styled from 'styled-components';

const HeroContainer = styled.section`
  min-height: 540px;
  width: 100%;
  background-image:
    linear-gradient(
      rgba(255, 239, 243, 0.12),
      rgba(255, 239, 243, 0.12)
    ),
    url('/images/hero.png');

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 50px 20px;

  @media (max-width: 768px) {
    min-height: 430px;
    background-position: center;
    padding: 35px 18px;
  }

  @media (max-width: 480px) {
    min-height: 380px;
  }
`;

const HeroContent = styled.div`
  max-width: 700px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`;

const Eyebrow = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 17px;
  font-weight: 500;
  letter-spacing: 3px;
  text-transform: uppercase;

  @media (max-width: 480px) {
    font-size: 12px;
    letter-spacing: 2px;
  }
`;

const DecorativeLine = styled.div`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 30px;

  &::before {
    content: '──── ♡ ────';
  }
`;

const HeroTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.secondary};
  color: #572F36;
  font-size: clamp(34px, 5vw, 54px);
  font-weight: 600;

  span {
    color: #B97875;
  }
`;

const HeroDescription = styled.p`
  color: #573E42;
  font-size: 18px;
  line-height: 1.7;

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const HeroButton = styled.a`
  display: inline-block;
  margin-top: 20px;
  padding: 17px 42px;
  border-radius: 10px;

  background: linear-gradient(
    110deg,
    #B97875,
    #F2C2C8,
    #B97875
  );

  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 1px;
  box-shadow: 0 6px 18px rgba(113, 63, 76, 0.25);

  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 24px rgba(113, 63, 76, 0.3);
  }

  @media (max-width: 480px) {
    padding: 14px 28px;
    font-size: 13px;
  }
`;

function HeroBanner() {
  return (
    <HeroContainer>
      <HeroContent>
        <Eyebrow>
          Descubre tu mejor versión
        </Eyebrow>

        <DecorativeLine />

        <HeroTitle>
          Belleza que <span>inspira</span>
        </HeroTitle>

        <HeroDescription>
          Maquillaje, cuidado y accesorios
          seleccionados para ti.
        </HeroDescription>

        <HeroButton href="#productos">
          COMPRAR AHORA
        </HeroButton>
      </HeroContent>
    </HeroContainer>
  );
}

export default HeroBanner;
