import React from 'react';

function ProductoCard({ producto }) {
  return (
    <div 
      style={{ 
        border: '1px solid #c02f2f', 
        padding: '15px', 
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}
    >
      <h3>{producto.nombre}</h3>
      <p style={{ fontSize: '20px', color: '#2196F3', fontWeight: 'bold' }}>
        ${producto.precio}
      </p>
      <p style={{ 
        color: producto.stock > 0 ? 'green' : 'red',
        fontWeight: 'bold'
      }}>
        {producto.stock > 0 ? 'Disponible' : 'Agotado'}
      </p>
    </div>
  );
}

export default ProductoCard;