import React, { useState } from 'react';
import BuscadorPeliculas from './BuscadorPeliculas';
import TodoList from './TodoList';

// Componente principal que alterna entre el buscador de películas y la lista de tareas
function App() {
  // Estado para controlar qué componente mostrar
  const [mostrarTodo, setMostrarTodo] = useState(false);

  return (
    // Contenedor relativo que sirve de base para el botón posicionado
    <div style={{ position: 'relative', minHeight: '100vh', padding: '20px', fontFamily: 'sans-serif' }}>
      
      {/* Botón flotante en la parte superior derecha */}
      <button
        onClick={() => setMostrarTodo(!mostrarTodo)}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          padding: '10px 16px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: 'bold',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          zIndex: 10 // Asegura que quede por encima de otros elementos
        }}
        // mostrar todo ? es para mostrar el texto del botón dependiendo del estado actual
      >
        {mostrarTodo ? ' Ver Películas' : 'Ver la Lista de Tareas'}
      </button>

      {/* Contenido principal que cambia según el estado */}
      <main style={{ marginTop: '40px' }}>
        {mostrarTodo ? <TodoList /> : <BuscadorPeliculas />}
      </main>
    </div>
  );
}

export default App;
