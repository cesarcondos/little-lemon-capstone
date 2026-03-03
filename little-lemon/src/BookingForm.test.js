import { render, screen } from '@testing-library/react';
import BookingForm from './BookingForm';

test('Renderiza el título del formulario', () => {
  render(<BookingForm />);
  const headingElement = screen.getByText("Little Lemon - Reserva");
  expect(headingElement).toBeInTheDocument();
});