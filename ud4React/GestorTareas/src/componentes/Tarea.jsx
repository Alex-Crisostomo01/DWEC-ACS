import { useParams } from "react-router-dom";

function Tarea({tareas}){

    const { id } = useParams();
    
     const tarea = tareas.find((t) => String(t.id) === id)

    return(
        <>
        {
            
                    <div>
                       <h3>Tarea a realizar</h3>
                        <p>{tarea.texto}</p>
                        <h3>Esta completada</h3>
                        <p>{tarea.completada ? "Sí" : "No"}</p>
                    </div>
                }
        
        
        
        
        </>




    )

   


}
export default Tarea;