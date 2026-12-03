const TareaBorrar = (tarea , tareas , setTareas) =>{
    if(confirm("quieres borrar la tarea")){
        const nuevaTareas = tareas.filter((a) => a.id !== tarea.id);
        setTareas(nuevaTareas) 
    }
}
export default TareaBorrar;