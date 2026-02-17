import React from 'react';
import SaludoUsuario from './componentes/saludoUsuario';
import Perfil from './componentes/perfil';
import TarjetaUsuario from './componentes/TarjetaUsuario';
import ProductoCard from './componentes/ProductoCard';
import Notificaciones from './componentes/Notificaciones';
import { 
  NOMBRE, 
  CIUDAD, 
  ANIO_ACTUAL, 
  productos, 
  AUTENTICACION, 
  notificaciones, 
  usuarios 
} from './data/Datosejemplo';
import { calcularEdad, mensajeEstado, puedeVerDetalle } from './utils/Funciones';

function TallerReact() {
  const mostrarNotificaciones = true;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Taller React JS - Variables, Funciones y Props</h1>

      {/* Ejercicio 1 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>1. Variables y Template String</h2>
        <p style={{ fontSize: '18px' }}>
          Hola, soy {NOMBRE} de {CIUDAD} y estamos en {ANIO_ACTUAL}.
        </p>
      </section>

      {/* Ejercicio 2 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>2. Función Calcular Edad</h2>
        <p>Año de nacimiento 1990: {calcularEdad(1990, ANIO_ACTUAL)} años</p>
        <p>Año de nacimiento 2000: {calcularEdad(2000, ANIO_ACTUAL)} años</p>
        <p>Año de nacimiento 2010: {calcularEdad(2010, ANIO_ACTUAL)} años</p>
      </section>

      {/* Ejercicio 3 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>3. Función que Retorna JSX</h2>
        <p>Estado del usuario: {mensajeEstado(true)}</p>
        <p>Estado del servicio: {mensajeEstado(false)}</p>
      </section>

      {/* Ejercicio 4 y 5 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>4 y 5. Lista de Productos con Stock</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
          {productos.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
      </section>

      {/* Ejercicio 6 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>6. Componente Hijo SaludoUsuario</h2>
        <SaludoUsuario mensaje="Buenos días" nombre="Ana" />
        <SaludoUsuario mensaje="Bienvenido" nombre="Luis" />
        <SaludoUsuario mensaje="Hola" nombre="Sofía" />
      </section>

      {/* Ejercicio 7 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>7. Componente Perfil con Destructuración</h2>
        <Perfil nombre="Carlos Mendoza" edad={28} ciudad="Bogotá" />
        <Perfil nombre="Diana Torres" edad={32} ciudad="" />
        <Perfil nombre="Roberto Silva" edad={45} />
      </section>

      {/* Ejercicio 8 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>8. Sistema de Autenticación</h2>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#6f2424', 
          borderRadius: '8px',
          fontSize: '18px',
          fontWeight: 'bold'
        }}>
          {!AUTENTICACION.logueado 
            ? 'Inicie sesión' 
            : AUTENTICACION.rol === 'admin' 
              ? 'Panel Admin' 
              : 'Panel Usuario'
          }
        </div>
      </section>

      {/* Ejercicio 9 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>9. Sistema de Notificaciones</h2>
        <Notificaciones 
          notificaciones={notificaciones} 
          mostrar={mostrarNotificaciones} 
        />
      </section>

      {/* Ejercicio 10 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>10. Tarjetas de Usuario con Validación</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
          {usuarios.map((usuario) => (
            <div key={usuario.id}>
              <TarjetaUsuario 
                id={usuario.id}
                nombre={usuario.nombre}
                edad={usuario.edad}
                activo={usuario.activo}
              />
              {puedeVerDetalle(usuario) && (
                <button style={{
                  width: '100%',
                  padding: '10px',
                  backgroundColor: '#4CAF50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginTop: '10px'
                }}>
                  Ver detalle
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TallerReact;