
import styled from 'styled-components';

export const RegisterContainer = styled.main`
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px 20px;
  background: ${({ theme }) => theme.colors.backgroundPink};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 35px 15px;
  }
`;

export const RegisterCard = styled.section`
  width: 100%;
  max-width: 480px;
  padding: 45px 40px;
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  box-shadow: ${({ theme }) => theme.shadows.medium};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 30px 22px;
  }
`;

export const RegisterTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-size: 2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  margin-bottom: 12px;
`;

export const RegisterSubtitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  line-height: 1.6;
  margin-bottom: 30px;
`;

export const RegisterForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FormLabel = styled.label`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.85rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const FormInput = styled.input`
  width: 100%;
  padding: 13px 15px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.9rem;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(217, 154, 175, 0.18);
  }

  &::placeholder {
    color: #a79aa0;
  }
`;

export const RegisterButton = styled.button`
  width: 100%;
  padding: 15px;
  margin-top: 10px;
  border: none;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.white};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  transition: background 0.3s ease, transform 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.textSecondary};
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
  }
`;

export const LoginLink = styled.p`
  margin-top: 25px;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.text};

  a {
    color: ${({ theme }) => theme.colors.secondary};
    font-weight: 700;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

export const Message = styled.p`
  margin-top: 20px;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.85rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.5;
`;
