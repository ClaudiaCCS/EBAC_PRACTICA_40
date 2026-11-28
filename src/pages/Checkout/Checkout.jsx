
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../../redux/slices/cartSlice';

import {
  CheckoutContainer,
  CheckoutTitle,
  CheckoutContent,
  CheckoutFormCard,
  OrderCard,
  SectionTitle,
  FormGrid,
  FormGroup,
  FormLabel,
  FormInput,
  FullWidth,
  OrderItem,
  OrderImage,
  OrderDetails,
  Price,
  SummaryRow,
  TotalRow,
  ShippingMessage,
  CheckoutButton,
  PaymentOptions,
  PaymentOption,
  PaymentButtons,
  BackButton,
  ConfirmationHeader,
  SuccessIcon,
  ConfirmationMessage,
  ConfirmationSection,
  ConfirmationInfo,
  InfoRow,
  PaymentBadge,
} from './Checkout.styles';

function Checkout() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentUser = useSelector(
    (state) => state.users.currentUser
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingCost = subtotal >= 2000 ? 0 : 200;
  const total = subtotal + shippingCost;

  const [checkoutStep, setCheckoutStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    lastName: currentUser?.lastName || '',
    phone: '',
    street: '',
    exteriorNumber: '',
    interiorNumber: '',
    neighborhood: '',
    municipality: '',
    state: '',
    postalCode: '',
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handlePaymentChange = (event) => {
    setPaymentMethod(event.target.value);
  };

  const handleFinishPurchase = () => {
    dispatch(clearCart());
    navigate('/');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setCheckoutStep(2);
  };

  if (cartItems.length === 0) {
    return (
      <CheckoutContainer>
        <CheckoutTitle>Finalizar compra</CheckoutTitle>
        <p>Tu carrito está vacío.</p>
      </CheckoutContainer>
    );
  }

  return (
    <CheckoutContainer>
      <CheckoutTitle>Finalizar compra</CheckoutTitle>

      <CheckoutContent>
        <CheckoutFormCard>
          {checkoutStep === 1 ? (
            <>
          <SectionTitle>Dirección de envío</SectionTitle>

          <form onSubmit={handleSubmit}>
            <FormGrid>
              <FormGroup>
                <FormLabel htmlFor="name">Nombre</FormLabel>
                <FormInput
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="lastName">Apellido</FormLabel>
                <FormInput
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="phone">Teléfono</FormLabel>
                <FormInput
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="postalCode">
                  Código postal
                </FormLabel>
                <FormInput
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  maxLength={5}
                  required
                />
              </FormGroup>

              <FullWidth>
                <FormGroup>
                  <FormLabel htmlFor="street">Calle</FormLabel>
                  <FormInput
                    id="street"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    required
                  />
                </FormGroup>
              </FullWidth>

              <FormGroup>
                <FormLabel htmlFor="exteriorNumber">
                  Número exterior
                </FormLabel>
                <FormInput
                  id="exteriorNumber"
                  name="exteriorNumber"
                  value={formData.exteriorNumber}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="interiorNumber">
                  Número interior (opcional)
                </FormLabel>
                <FormInput
                  id="interiorNumber"
                  name="interiorNumber"
                  value={formData.interiorNumber}
                  onChange={handleChange}
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="neighborhood">
                  Colonia
                </FormLabel>
                <FormInput
                  id="neighborhood"
                  name="neighborhood"
                  value={formData.neighborhood}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="municipality">
                  Municipio
                </FormLabel>
                <FormInput
                  id="municipality"
                  name="municipality"
                  value={formData.municipality}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel htmlFor="state">Estado</FormLabel>
                <FormInput
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </FormGroup>
            </FormGrid>

            <CheckoutButton type="submit">
              CONTINUAR AL PAGO
            </CheckoutButton>
          </form>
            </>
            ) : checkoutStep === 2 ? (
            <>
                <SectionTitle>Método de pago</SectionTitle>

                <PaymentOptions>
                <PaymentOption>
                    <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={handlePaymentChange}
                    />
                    <span>Tarjeta de crédito o débito</span>
                </PaymentOption>

                <PaymentOption>
                    <input
                    type="radio"
                    name="paymentMethod"
                    value="transfer"
                    checked={paymentMethod === 'transfer'}
                    onChange={handlePaymentChange}
                    />
                    <span>Transferencia bancaria</span>
                </PaymentOption>

                <PaymentOption>
                    <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={handlePaymentChange}
                    />
                    <span>Pago contra entrega</span>
                </PaymentOption>
                </PaymentOptions>

                <PaymentButtons>
                <BackButton
                    type="button"
                    onClick={() => setCheckoutStep(1)}
                >
                    REGRESAR
                </BackButton>

                <CheckoutButton
                    type="button"
                    disabled={!paymentMethod}
                    onClick={() => setCheckoutStep(3)}
                >
                    CONTINUAR
                </CheckoutButton>
                </PaymentButtons>
            </>
            ) : (
                            <>
                <ConfirmationHeader>
                    <SuccessIcon>✓</SuccessIcon>

                    <SectionTitle>¡Compra confirmada!</SectionTitle>

                    <ConfirmationMessage>
                    Gracias por tu compra. Tu pedido ha sido registrado
                    correctamente. ¡Esperamos que disfrutes tus productos!
                    </ConfirmationMessage>
                </ConfirmationHeader>

                <ConfirmationSection>
                    <SectionTitle>Datos de envío</SectionTitle>

                    <ConfirmationInfo>
                    <InfoRow>
                        <strong>Nombre:</strong>
                        {formData.name} {formData.lastName}
                    </InfoRow>

                    <InfoRow>
                        <strong>Teléfono:</strong>
                        {formData.phone}
                    </InfoRow>

                    <InfoRow>
                        <strong>Dirección:</strong>
                        {formData.street} #{formData.exteriorNumber}
                    </InfoRow>

                    {formData.interiorNumber && (
                        <InfoRow>
                        <strong>Número interior:</strong>
                        {formData.interiorNumber}
                        </InfoRow>
                    )}

                    <InfoRow>
                        <strong>Colonia:</strong>
                        {formData.neighborhood}
                    </InfoRow>

                    <InfoRow>
                        <strong>Municipio:</strong>
                        {formData.municipality}
                    </InfoRow>

                    <InfoRow>
                        <strong>Estado:</strong>
                        {formData.state}
                    </InfoRow>

                    <InfoRow>
                        <strong>Código postal:</strong>
                        {formData.postalCode}
                    </InfoRow>
                    </ConfirmationInfo>

                    <CheckoutButton
                        type="button"
                        onClick={handleFinishPurchase}
                        >
                        CONTINUAR COMPRANDO
                    </CheckoutButton>
                </ConfirmationSection>

                <ConfirmationSection>
                    <SectionTitle>Método de pago</SectionTitle>

                    <PaymentBadge>
                    {paymentMethod === 'card'
                        ? 'Tarjeta de crédito o débito'
                        : paymentMethod === 'transfer'
                        ? 'Transferencia bancaria'
                        : 'Pago contra entrega'}
                    </PaymentBadge>
                </ConfirmationSection>
                </>
            )}
        </CheckoutFormCard>

        <OrderCard>
          <SectionTitle>Resumen de compra</SectionTitle>

          {cartItems.map((item) => (
            <OrderItem key={item.id}>
              <OrderImage
                src={item.image}
                alt={item.name}
              />

              <OrderDetails>
                <strong>{item.name}</strong>
                <span>Cantidad: {item.quantity}</span>
                <Price>
                  {(item.price * item.quantity).toLocaleString(
                    'es-MX',
                    { style: 'currency', currency: 'MXN' }
                  )}
                </Price>
              </OrderDetails>
            </OrderItem>
          ))}

          <SummaryRow>
            <span>Subtotal</span>
            <span>
              {subtotal.toLocaleString('es-MX', {
                style: 'currency',
                currency: 'MXN',
              })}
            </span>
          </SummaryRow>

          <SummaryRow>
            <span>Envío</span>
            <span>
              {shippingCost === 0
                ? 'Gratis'
                : shippingCost.toLocaleString('es-MX', {
                    style: 'currency',
                    currency: 'MXN',
                  })}
            </span>
          </SummaryRow>

          <ShippingMessage>
            {shippingCost === 0
              ? '¡Felicidades! Tu envío es gratis.'
              : `¡Agrega ${(2000 - subtotal).toLocaleString(
                  'es-MX',
                  { style: 'currency', currency: 'MXN' }
                )} más y obtén envío gratis!`}
          </ShippingMessage>

          <TotalRow>
            <span>Total</span>
            <strong>
              {total.toLocaleString('es-MX', {
                style: 'currency',
                currency: 'MXN',
              })}
            </strong>
          </TotalRow>
        </OrderCard>
      </CheckoutContent>
    </CheckoutContainer>
  );
}

export default Checkout;
