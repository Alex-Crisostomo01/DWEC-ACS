import React, { useState } from 'react';




function TareaCrear({tareas, setTareas }) {
  // Almacenar los errores del formulario
  const [errores, setErrores] = useState({});
  
  // Almacenar los valores del formulario
  const [form, setForm] = useState({
    texto: '',
    completada: '',
    id: -1
  });

  //////////////////////////////////////
  // Función para gestionar los cambios en los campos del formulario
  //////////////////////////////////////
  const gestionarCambio = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  //////////////////////////////////////
  // Función de validación
  //////////////////////////////////////
  const validar = () => {
    const nuevosErrores = {};
    if(!form.texto.trim()){
      nuevosErrores.texto = "El texto es obligatorio"
    }

    if(form.texto.length < 5){
      nuevosErrores.texto = "El texto tiene que tener +5 caracteres"
    }
    // Aqui ira mi validacion

    setErrores(nuevosErrores);

    // Retorna true si no hay errores, de lo contrario retorna false
    return Object.keys(nuevosErrores).length === 0;
  };

  // Función para manejar el envío del formulario
  const enviarFormulario = (e) => {
    e.preventDefault();

    // Validar antes de enviar
    if (validar()) {
       alert("Has enviado el formulario")
      const nuevaTarea = {
        texto : form.texto , 
        completada : false , 
        id :  form.id
      }

      setTareas([...tareas , nuevaTarea])

 

    }else {
       alert("Existen errores")
    }
   
   
  };

  return (
    <form onSubmit={enviarFormulario}>
      {/* Campo de texto para nombre */}
      <label htmlFor="texto">Nombre de la Afición a Añadir</label>
      <input
        id="texto"
        type="text"
        name="texto"
        value={form.nombre}
        onChange={gestionarCambio}
        placeholder="Escribe el nombre de la tarea"
      />
      {errores.texto && <p className="error">{errores.texto}</p>}

     <label htmlFor="id">Nombre del id</label>
      <input
        id="id"
        type="number"
        name="id"
        value={form.id}
        onChange={gestionarCambio}
        placeholder="Escribe el nombre de la tarea"
      />
      {errores.texto && <p className="error">{errores.texto}</p>}
      {/* Botón de envío */}
      <button type="submit">Enviar</button>
    </form>
  );
}

export default TareaCrear;
