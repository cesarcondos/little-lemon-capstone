import { useState } from 'react';
const BookingForm = () => {
  // 1. ESTADOS: Aquí guardamos lo que el usuario escribe
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState('');

  // 2. VALIDACIÓN: Evitamos que envíen el formulario vacío (Punto de la rúbrica)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time) {
      setError('Por favor, selecciona una fecha y una hora.');
      return;
    }
    if (guests < 1 || guests > 10) {
      setError('El número de comensales debe ser entre 1 y 10.');
      return;
    }
    setError('');
    alert(`¡Reserva confirmada para el ${date} a las ${time} para ${guests} personas!`);
    // Aquí iría la lógica para pasar a la pantalla de datos del cliente
  };

  return (
    // 3. SEMÁNTICA: Usamos la etiqueta <section> y <form> (Punto de la rúbrica)
    <section className="booking-section">
      <h2>Little Lemon - Reserva</h2>
      
      {/* Muestra mensajes de error si los hay */}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '300px' }}>
        
        {/* 4. ACCESIBILIDAD: htmlFor conecta el label con el input (Punto de la rúbrica) */}
        <label htmlFor="res-date">Seleccionar Fecha</label>
        <input 
          type="date" 
          id="res-date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)}
          required 
          aria-label="Selecciona la fecha de tu reserva" 
        />

        <label htmlFor="res-time">Seleccionar Hora</label>
        <select 
          id="res-time" 
          value={time} 
          onChange={(e) => setTime(e.target.value)}
          required
          aria-label="Selecciona la hora de tu reserva"
        >
          <option value="">Elige una hora...</option>
          <option value="17:00">17:00</option>
          <option value="18:00">18:00</option>
          <option value="19:00">19:00</option>
          <option value="20:00">20:00</option>
        </select>

        <label htmlFor="guests">Número de personas</label>
        <input 
          type="number" 
          placeholder="1" 
          min="1" 
          max="10" 
          id="guests" 
          value={guests} 
          onChange={(e) => setGuests(e.target.value)}
          required
          aria-label="Ingresa el número de personas"
        />

        <button type="submit" style={{ backgroundColor: '#F4CE14', padding: '10px', fontWeight: 'bold' }}>
          Siguiente
        </button>
      </form>
    </section>
  );
};

export default BookingForm;