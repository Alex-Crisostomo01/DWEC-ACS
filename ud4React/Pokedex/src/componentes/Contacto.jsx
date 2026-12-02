import { useEffect } from "react";
import { useState } from "react";
import ServicioPeticiones from "../servicios/ServicioPeticiones";
import "./estilos/peticiones.css"
import MostrarInformacion from "./MostrarInformacion";

function Contacto(){

    const [peticiones , setPeticiones] = useState([])
    const [peticionSeleccionada , setPeticionSeleccionada] = useState(null)

    useEffect(()=>{
        ServicioPeticiones.getAll()
        .then((response)=>{
            setPeticiones(response.data)
        })
        .catch((error)=>{
            console.error(error)
    })
}, []);

const mostrarInformacion= (peticion)=>{
    setPeticionSeleccionada(peticion)
    console.log(peticion)
}




return (
    <>
    <div className="form">

    </div>


    <div className="contacto">

        <ul>
            {
                peticiones.map((peticion) =>(
                    <li key={peticion.id}>
                        <strong>{peticion.nombre}</strong>
                        <button onClick={()=> mostrarInformacion(peticion)}>CONSULTAR</button>
                    </li>
                ))
            }
        </ul>
    </div>
    
    <MostrarInformacion peticion={peticionSeleccionada} />
    
  </>
);
}
export default Contacto;