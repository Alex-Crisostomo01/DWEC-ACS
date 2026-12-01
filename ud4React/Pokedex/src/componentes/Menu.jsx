import {Link} from "react-router-dom"
import "./estilos/menu.css"
function Menu (){


    return (
        <nav>
      <ul className="menu">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/gen1">1ª Generacion</Link></li>
        <li><Link to="/gen2">2ª Generacion</Link></li>
        <li><Link to="/gen3">3ª Generacon</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
        
      </ul>
    </nav>
        
    )
}
export default Menu;