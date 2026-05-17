import React, { useState } from 'react';

function BuscadorPeliculas() {
  // 1. Array de objetos (Nombres de imagen entre comillas)
  const peliculasIniciales = [
    { nombre: "Batman", nombreDeLaImagenSubida: "batman.jpg" },
    { nombre: "Superman", nombreDeLaImagenSubida: "Superman.jpg" },
    { nombre: "Spider-Man", nombreDeLaImagenSubida: "spiderman.jpg" },
    { nombre: "Ironman", nombreDeLaImagenSubida: "ironman.jpg" },
    { nombre: "Hulk", nombreDeLaImagenSubida: "hulk.jpg" },
    { nombre: "Mujer Maravilla", nombreDeLaImagenSubida: "mujer maravilla.jpg" },
    { nombre: "Super Girl", nombreDeLaImagenSubida: "supergirl.jpg" },
    { nombre: "Elektra", nombreDeLaImagenSubida: "elektra.jpg" },
  ];

   const [busqueda, setBusqueda] = useState('');

  // 2. Ajustamos el filtro para acceder a la propiedad .nombre del objeto
  const peliculasFiltradas = peliculasIniciales.filter((pelicula) =>
    pelicula.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Buscador de Películas</h2>
      
      <input
        type="text"
        placeholder="Buscar película..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{ padding: '8px', width: '250px', marginBottom: '15px' }}
      />

      {/* 3. Renderizado de objetos con su imagen */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {peliculasFiltradas.length > 0 ? (
          peliculasFiltradas.map((pelicula, index) => (
            <div key={index} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
              {/* Ruta dinámica apuntando a la carpeta de tus imágenes */}
              <img 
                src={`/imagenes/${pelicula.nombreDeLaImagenSubida}`} 
                alt={pelicula.nombre} 
                style={{ width: '120px', height: '180px', objectFit: 'cover', borderRadius: '4px' }}
              />
              <p style={{ fontWeight: 'bold', marginTop: '10px' }}>{pelicula.nombre}</p>
            </div>
          ))
        ) : (
          <p>No se encontraron películas.</p>
        )}
      </div>
    </div>
  );
}

export default BuscadorPeliculas;