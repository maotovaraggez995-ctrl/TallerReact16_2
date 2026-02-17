import React from 'react';

function Notificaciones({ notificaciones, mostrar }) {
  if (!mostrar) return null;
  
  return notificaciones.length > 0 ? (
    <ul style={{ backgroundColor: '#6f5f2a', padding: '20px', borderRadius: '8px' }}>
      {notificaciones.map((notif, index) => (
        <li key={index} style={{ marginBottom: '10px' }}>
          {notif}
        </li>
      ))}
    </ul>
  ) : (
    <p style={{ color: '#999' }}>No hay notificaciones</p>
  );
}

export default Notificaciones;