import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import Menu from "./componentes/Menu"
import Gen1 from "./componentes/Gen1"
import Gen2 from "./componentes/Gen2"
import Gen3 from "./componentes/Gen3"
import Inicio from "./componentes/Inicio"
import Contacto from "./componentes/Contacto"

function App() {
 

  return (
      <>
     
      <BrowserRouter>
      <Menu/>
        <Routes>

            <Route path="/" element={<Inicio/> }/>
            <Route path="/gen1" element={<Gen1/>}/>
            <Route path="/gen2" element={<Gen2/>}/>
            <Route path="/gen3" element={<Gen3/>}/>
            <Route path="/contacto" element={<Contacto/>}/>

        </Routes>
      
      
      </BrowserRouter>
  </>
  )
}

export default App
