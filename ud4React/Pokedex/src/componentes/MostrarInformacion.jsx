function MostrarInformacion( peticion){



    return(
    <>
    
        <div>
            <h3>Nombre de usuario {peticion.peticion.nombre}</h3>
            <p>{peticion.peticion.descripcion}</p>
        </div>
        
       
    
    
    </>
)
}


export default MostrarInformacion;