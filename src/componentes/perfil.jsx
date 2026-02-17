import React from 'react';

function Perfil({ nombre, edad, ciudad }) {
  return (
    <div style={{ border: '1px solid #ecafaf', padding: '10px', margin: '10px' }}>
      <h3>{nombre}</h3>
      <p>Edad: {edad}</p>
      <p>Ciudad: {ciudad || 'Ciudad no registrada'}</p>
    </div>
  );
}

export default Perfil;