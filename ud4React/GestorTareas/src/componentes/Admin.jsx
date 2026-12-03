import TareaCrear from "./crud-tarea/TareaCrear";
import TareaBorrar from "./crud-tarea/TareaBorrar.js";
function Admin({tareas , setTareas}){
  
  

  
  
  
  
  
  
    return (
    <>      
      <ul className="aficiones-list">
  {tareas.length > 0 ? (
    tareas.map((tarea) => (
      <li key={tarea.id} className="aficion-item">
        <div>
          <strong>{tarea.texto}</strong>: {tarea.descripcion}
        </div>
        <div>
          <button >Consulta</button>
          <button onClick={()=> TareaBorrar(tarea,tareas, setTareas)}>Borrar</button>
          <button >Editar</button>
        </div>
      </li>
    ))
  ) : (
    <p>No se encontraron aficiones.</p>
  )}
</ul>
<TareaCrear tareas={tareas} setTareas={setTareas}/>
</>
)
}
export default Admin;