import React, { useState, useEffect } from 'react';

// funcion para administrar tareas con localStorage para persistencia de datos
function AdministrarTareas() {
    // 1. Inicializamos el estado leyendo desde localStorage. 
    // Si no hay tareas guardadas, empieza con un array vacío [].
    // array en const por que no vamos a reasignar el array, solo a modificar su contenido con setTareas
    const [tareas, setTareas] = useState(() => {
        const tareasGuardadas = localStorage.getItem('mis_tareas');
        return tareasGuardadas ? JSON.parse(tareasGuardadas) : [];
    });
    
    //nueva tarea que se va a agregar al array de tareas
    const [nuevaTarea, setNuevaTarea] = useState('');

    //el useEffect se ejecuta atomaticamente cada vez que el array "tareas" cambia.
    // Convierte el array a texto (JSON) y lo guarda en el disco del navegador.
    useEffect(() => {
        localStorage.setItem('mis_tareas', JSON.stringify(tareas));
    }, [tareas]);
    
    //el arroufunction para agregar una nueva tarea al array de tareas, solo si el campo no está vacío
    const agregarTarea = () => {
        if (nuevaTarea.trim() !== '') {
            setTareas([
                ...tareas, 
                { texto: nuevaTarea, completada: false }
            ]);
            setNuevaTarea('');
        }
    };
    //arroufunction para eliminar una tarea del array de tareas, recibe el index de la tarea a eliminar
    const eliminarTarea = (index) => {
        const nuevasTareas = tareas.filter((_, i) => i !== index);
        setTareas(nuevasTareas);
    };

        //arroufunction para alternar el estado de la tarea, recibe el index y modifica de completada a no completada
    const alternarEstadoTarea = (indexAModificar) => {
        const tareasActualizadas = tareas.map((tarea, index) => {
            if (index === indexAModificar) {
                return {
                    //...tarea es para mantener el texto de la tarea sin modificar, 
                    // y solo cambiar el estado de completada a su valor opuesto
                    ...tarea,
                    completada: !tarea.completada
                };
            }
            return tarea;
        });

        //actualiza el estado de tareas con el nuevo array modificado
        setTareas(tareasActualizadas);
    };
    
    //retorna el renderizado de la lista de tareas, 
    // con un formulario para agregar nuevas tareas y botones para eliminar o marcar como completada cada tarea
    return (
        // Contenedor principal con estilos básicos
        <div style={{ padding: '20px', fontFamily: 'sans-serif', minHeight: '100vh' }}>
            <h2 style={{ textAlign: 'center', color: '#0ef021', marginBottom: '25px' }}>Lista de Tareas</h2>
            <div style={{ display: 'flex', gap: '10px', maxWidth: '500px', margin: '0 auto 30px auto' }}>
                <input
                    type="text"
                    value={nuevaTarea}
                    //onChange para actualizar el estado de nuevaTarea...
                    // cada vez que el usuario escribe en el campo de texto
                    onChange={(e) => setNuevaTarea(e.target.value)}
                    placeholder="Ingrese una nueva tarea"
                    style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #ccc', 
                        fontSize: '15px' }}
                />
                <button onClick={agregarTarea} style={{ padding: '12px 20px', backgroundColor: '#007bff', 
                    color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Agregar Una Tarea
                </button>
            </div>
            
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '20px',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                
                {tareas.map((tarea, index) => (
                    <div key={index} style={{
                        backgroundColor: tarea.completada ? '#e2f0d9' : '#fff',
                        border: tarea.completada ? '1px solid #a9d08e' : '1px solid #e0e0e0',
                        borderRadius: '10px',
                        padding: '16px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        minHeight: '160px',
                        transition: 'background-color 0.3s ease'
                    }}>
                        <p style={{ 
                            margin: '0 0 15px 0', 
                            fontWeight: '500', 
                            color: '#495057', 
                            wordBreak: 'break-word',
                            textDecoration: tarea.completada ? 'line-through' : 'none'
                        }}>
                            {tarea.texto}
                        </p>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <button 
                                onClick={() => alternarEstadoTarea(index)}
                                style={{
                                    width: '100%',
                                    padding: '8px',
                                    backgroundColor: tarea.completada ? '#28a745' : '#ffc107',
                                    color: tarea.completada ? '#fff' : '#000',
                                    border: 'none',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    fontSize: '13px',
                                    fontWeight: '600',
                                    transition: 'background-color 0.3s ease'
                                }}
                            >
                                {tarea.completada ? '✓ Realizado' : '✕ No realizado'}
                            </button>
                            
                            <button onClick={() => eliminarTarea(index)} style={{
                                width: '100%',
                                padding: '8px',
                                backgroundColor: '#dc3545',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '13px',
                                fontWeight: '600'
                            }}>
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            {tareas.length === 0 && (
                <p style={{ textAlign: 'center', color: '#6c757d', marginTop: '20px' }}>No hay tareas pendientes.</p>
            )}
        </div>
    );
}

export default AdministrarTareas;
