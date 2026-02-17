// Ejercicio 2: Función calcular edad
export const calcularEdad = (anioNacimiento, anioActual) => {
  return anioActual - anioNacimiento;
};

// Ejercicio 3: Función que devuelve JSX
export const mensajeEstado = (activo) => {
  if (activo) {
    return <span style={{ color: 'green' }}>Activo</span>;
  } else {
    return <span style={{ color: 'red' }}>Inactivo</span>;
  }
};

// Ejercicio 10: Función para validar si puede ver detalle
export const puedeVerDetalle = (usuario) => {
  return usuario.activo && usuario.edad >= 18;
};