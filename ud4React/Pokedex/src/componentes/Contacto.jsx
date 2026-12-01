import { useEffect } from "react";
import { useState } from "react";
import ServicioPeticiones from "../servicios/ServicioPeticiones";

function Contacto(){

    const [peticiones , setPeticiones] = useState([])

    useEffect(()=>{
        ServicioPeticiones.getAll()
        .then((response)=>{
            setPeticiones(response.data)
        })
        .catch((error)=>{
            console.error(error)
    })
}, []);

console.log(peticiones)



    return(
    <>
    
    </>
)
}
export default Contacto;