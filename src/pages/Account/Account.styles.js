
import styled from 'styled-components';

export const AccountContainer = styled.main`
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

export const AccountCard = styled.section`
  width: 100%;
  max-width: 550px;
  padding: 45px;
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  box-shadow: ${({ theme }) => theme.shadows.medium};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 30px 22px;
  }
`;

export const AccountTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-size: 2.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  margin-bottom: 12px;
`;

export const AccountSubtitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin-bottom: 35px;
`;

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const InfoGroup = styled.div`
  padding: 16px 18px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
`;

export const InfoLabel = styled.p`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.78rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: 7px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const InfoValue = styled.p`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.text};
  overflow-wrap: anywhere;
`;
