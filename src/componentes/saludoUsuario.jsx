import React from 'react';

function SaludoUsuario({ mensaje, nombre }) {
  return <p>{mensaje}, {nombre}</p>;
}

export default SaludoUsuario;