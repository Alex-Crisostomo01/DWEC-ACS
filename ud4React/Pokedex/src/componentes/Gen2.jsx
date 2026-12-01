import { useState } from "react";
import "./estilos/pokedex.css"
import { useEffect } from "react";



function Gen2(){
      const [pokemons , setPokemons] = useState([])
    
    const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // useEffect no puede ser async, así que creamos una función dentro
    const cargarPokemons = async () => {
      // 1. Lista de los 151 (solo nombre y url)
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100&offset=151");
      const data = await res.json();

      // 2. Pedimos el detalle de cada uno, todos a la vez
      const detalles = await Promise.all(
        data.results.map((p) => fetch(p.url).then((r) => r.json()))
      );

      // 3. Nos quedamos solo con lo que vamos a usar
      const limpios = detalles.map((p) => ({
        id: p.id,
        nombre: p.name,
        imagen: p.sprites.front_default,
        tipos: p.types.map((t) => t.type.name),
      }));

      setPokemons(limpios);
      setCargando(false);
    };

    cargarPokemons();
  }, []);

  if (cargando) return <p>Cargando Pokédex...</p>;

 return (
  <ul className="pokedex">
    {pokemons.map((p) => (
      <li key={p.id} className="carta">
        <span className="numero">#{p.id}</span>
        <img src={p.imagen} alt={p.nombre}></img>
        <h3>{p.nombre}</h3>
        <div>
          {p.tipos.map((t) => (
            <span key={t} className={"tipo " + t}>{t}</span>
          ))}
        </div>
      </li>
    ))}
  </ul>
);
}


export default Gen2;