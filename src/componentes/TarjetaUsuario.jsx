import React from 'react';

function TarjetaUsuario({ id, nombre, edad, activo }) {
  return (
    <div style={{ 
      border: '2px solid #333', 
      padding: '15px', 
      margin: '10px',
      borderRadius: '8px',
      backgroundColor: activo ? '#26512a' : '#971f31'
    }}>
      <h4>{nombre || 'Sin nombre'}</h4>
      <p>Edad: {edad}</p>
      <p>Estado: {activo ? 'Activo' : 'Inactivo'}</p>
    </div>
  );
}

export default TarjetaUsuario;