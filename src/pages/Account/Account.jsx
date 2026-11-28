
import { useSelector } from 'react-redux';

import {
  AccountContainer,
  AccountCard,
  AccountTitle,
  AccountSubtitle,
  UserInfo,
  InfoGroup,
  InfoLabel,
  InfoValue,
} from './Account.styles';

function Account() {
  const currentUser = useSelector(
    (state) => state.users.currentUser
  );

  if (!currentUser) {
    return null;
  }

  return (
    <AccountContainer>
      <AccountCard>
        <AccountTitle>Mi cuenta</AccountTitle>

        <AccountSubtitle>
          ¡Bienvenida a GlossWeb, {currentUser.name}!
        </AccountSubtitle>

        <UserInfo>
          <InfoGroup>
            <InfoLabel>Nombre</InfoLabel>
            <InfoValue>{currentUser.name}</InfoValue>
          </InfoGroup>

          <InfoGroup>
            <InfoLabel>Apellido</InfoLabel>
            <InfoValue>{currentUser.lastName}</InfoValue>
          </InfoGroup>

          <InfoGroup>
            <InfoLabel>Correo electrónico</InfoLabel>
            <InfoValue>{currentUser.email}</InfoValue>
          </InfoGroup>
        </UserInfo>
      </AccountCard>
    </AccountContainer>
  );
}

export default Account;
