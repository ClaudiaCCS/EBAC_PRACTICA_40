
import styled from 'styled-components';

export const CheckoutContainer = styled.main`
  min-height: 80vh;
  padding: 55px 5%;
  background: ${({ theme }) => theme.colors.backgroundPink};
`;

export const CheckoutTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.secondary};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 40px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

export const CheckoutContent = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 30px;
  max-width: 1250px;
  margin: 0 auto;
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

export const CheckoutFormCard = styled.section`
  padding: 35px;
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.shadows.soft};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 25px 18px;
  }
`;

export const OrderCard = styled.aside`
  padding: 30px;
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.shadows.soft};

  @media (min-width: 901px) {
    position: sticky;
    top: 130px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 25px 18px;
  }
`;

export const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-size: 1.6rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 25px;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

export const FormLabel = styled.label`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.82rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const FormInput = styled.input`
  width: 100%;
  min-width: 0;
  padding: 13px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 9px;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.88rem;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(217, 154, 175, 0.18);
  }
`;

export const FullWidth = styled.div`
  grid-column: 1 / -1;
`;

export const OrderItem = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const OrderImage = styled.img`
  width: 75px;
  height: 75px;
  object-fit: contain;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.backgroundPink};
`;

export const OrderDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  strong {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-family: ${({ theme }) => theme.fonts.primary};
    font-size: 0.85rem;
  }

  span {
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.primary};
    font-size: 0.8rem;
  }
`;

export const Price = styled.span`
  font-weight: 700;
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 15px;
  margin-top: 20px;
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const ShippingMessage = styled.p`
  margin-top: 18px;
  padding: 13px;
  border-radius: 9px;
  background: ${({ theme }) => theme.colors.backgroundPink};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.8rem;
  font-weight: 600;
  text-align: center;
  line-height: 1.5;
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 15px;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 1.1rem;

  strong {
    font-size: 1.3rem;
  }
`;

export const CheckoutButton = styled.button`
  width: 100%;
  padding: 15px;
  margin-top: 30px;
  border: none;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.white};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.textSecondary};
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
  }
  &:disabled {
    background: #d8c1c4;
    color: #ffffff;
    opacity: 0.55;
    cursor: not-allowed;
    box-shadow: none;
  }

  &:not(:disabled) {
    cursor: pointer;
    opacity: 1;
  }
`;



export const PaymentOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 25px;
`;

export const PaymentOption = styled.label`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.background};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.backgroundPink};
  }

  input {
    accent-color: ${({ theme }) => theme.colors.secondary};
    width: 18px;
    height: 18px;
  }

  span {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-family: ${({ theme }) => theme.fonts.primary};
    font-weight: 600;
    font-size: 0.9rem;
  }
`;

export const PaymentButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: 30px;

  & > * {
    flex: 1;
    height: 95px;
    min-height: 95px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    align-self: center;
    margin: 0;
  }

    @media (max-width: 500px) {
    flex-direction: column;
    align-items: stretch;

    & > * {
        width: 100%;
        flex: none;
        height: 75px;
        min-height: 75px;
        box-sizing: border-box;
    }
    }
`;

export const BackButton = styled.button`
  flex: 1;
  padding: 15px;
  border: 1px solid ${({ theme }) => theme.colors.secondary};
  border-radius: 10px;
  background: transparent;
  color: ${({ theme }) => theme.colors.secondary};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.backgroundPink};
  }
`;


export const ConfirmationHeader = styled.div`
  text-align: center;
  margin-bottom: 35px;
`;

export const SuccessIcon = styled.div`
  width: 85px;
  height: 85px;
  margin: 0 auto 20px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.backgroundPink};
  border: 2px solid ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.8rem;
`;

export const ConfirmationMessage = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 1rem;
  line-height: 1.6;
  text-align: center;
`;

export const ConfirmationSection = styled.div`
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 15px;
  padding: 25px;
  margin-bottom: 20px;
`;

export const ConfirmationInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const InfoRow = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin: 0;
  color: ${({ theme }) => theme.colors.text};

  strong {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

export const PaymentBadge = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 12px 18px;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.backgroundPink};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
`;


