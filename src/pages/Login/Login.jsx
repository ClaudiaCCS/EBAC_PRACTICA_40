
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { loginUser } from '../../redux/slices/usersSlice';

import {
  LoginContainer,
  LoginCard,
  LoginTitle,
  LoginSubtitle,
  LoginForm,
  FormGroup,
  FormLabel,
  FormInput,
  LoginButton,
  RegisterLink,
  Message,
} from './Login.styles';

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const registeredUsers = useSelector(
    (state) => state.users.registeredUsers
  );

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const user = registeredUsers.find(
      (registeredUser) =>
        registeredUser.email.toLowerCase() ===
          formData.email.trim().toLowerCase() &&
        registeredUser.password === formData.password
    );

    if (!user) {
      setMessage('Correo electrónico o contraseña incorrectos.');
      return;
    }

    const userSession = {
      name: user.name,
      lastName: user.lastName,
      email: user.email,
    };

    dispatch(loginUser(userSession));

    setMessage(`¡Bienvenida, ${user.name}!`);

    setFormData({
      email: '',
      password: '',
    });

    navigate('/');
  };

  return (
    <LoginContainer>
      <LoginCard>
        <LoginTitle>Bienvenida de nuevo</LoginTitle>

        <LoginSubtitle>
          Inicia sesión y disfruta de GlossWeb.
        </LoginSubtitle>

        <LoginForm onSubmit={handleSubmit}>
          <FormGroup>
            <FormLabel htmlFor="email">
              Correo electrónico
            </FormLabel>

            <FormInput
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              required
            />
          </FormGroup>

          <FormGroup>
            <FormLabel htmlFor="password">
              Contraseña
            </FormLabel>

            <FormInput
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Tu contraseña"
              required
            />
          </FormGroup>

          <LoginButton type="submit">
            INICIAR SESIÓN
          </LoginButton>
        </LoginForm>

        {message && <Message>{message}</Message>}

        <RegisterLink>
          ¿Aún no tienes una cuenta?{' '}
          <a href="/register">Regístrate</a>
        </RegisterLink>
      </LoginCard>
    </LoginContainer>
  );
}

export default Login;
