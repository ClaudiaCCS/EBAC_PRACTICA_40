
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../redux/slices/usersSlice';

import {
  RegisterContainer,
  RegisterCard,
  RegisterTitle,
  RegisterSubtitle,
  RegisterForm,
  FormGroup,
  FormLabel,
  FormInput,
  RegisterButton,
  LoginLink,
  Message,
} from './Register.styles';

function Register() {
  const dispatch = useDispatch();
  const registeredUsers = useSelector(
    (state) => state.users.registeredUsers
  );

  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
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

    const emailExists = registeredUsers.some(
      (user) => user.email.toLowerCase() === formData.email.trim().toLowerCase()
    );

    if (emailExists) {
      setMessage('Este correo electrónico ya está registrado.');
      return;
    }

    if (formData.password.length < 8) {
      setMessage('La contraseña debe tener al menos 8 caracteres.');
      return;
    }

    dispatch(
      registerUser({
        ...formData,
        email: formData.email.trim().toLowerCase(),
      })
    );

    setMessage('¡Tu cuenta ha sido creada correctamente!');

    setFormData({
      name: '',
      lastName: '',
      email: '',
      password: '',
    });
  };

  return (
    <RegisterContainer>
      <RegisterCard>
        <RegisterTitle>Crear una cuenta</RegisterTitle>

        <RegisterSubtitle>
          Únete a GlossWeb y descubre tu belleza.
        </RegisterSubtitle>

        <RegisterForm onSubmit={handleSubmit}>
          <FormGroup>
            <FormLabel htmlFor="name">Nombre</FormLabel>
            <FormInput
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Tu nombre"
              required
            />
          </FormGroup>

          <FormGroup>
            <FormLabel htmlFor="lastName">Apellido</FormLabel>
            <FormInput
              id="lastName"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Tu apellido"
              required
            />
          </FormGroup>

          <FormGroup>
            <FormLabel htmlFor="email">Correo electrónico</FormLabel>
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
            <FormLabel htmlFor="password">Contraseña</FormLabel>
            <FormInput
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Mínimo 8 caracteres"
              minLength={8}
              required
            />
          </FormGroup>

          <RegisterButton type="submit">
            CREAR CUENTA
          </RegisterButton>
        </RegisterForm>

        {message && <Message>{message}</Message>}

        <LoginLink>
          ¿Ya tienes una cuenta? <a href="/login">Inicia sesión</a>
        </LoginLink>
      </RegisterCard>
    </RegisterContainer>
  );
}

export default Register;
