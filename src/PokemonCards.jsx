import React, { useEffect, useState } from 'react';

function PokemonCards() {

  // estado donde guardamos los pokemones con más info
  const [pokemones, setPokemones] = useState([]);

  // estado para input nuevo pokemon
  const [nuevoPokemon, setNuevoPokemon] = useState('');

  // lista de pokemones que queremos mostrar inicialmente
  const nombres = [
    "pikachu",
    "charizard",
    "mewtwo",
    "eevee",
    "snorlax",
    "gengar",
    "lucario",
    "greninja"
  ];

  // useEffect para consumir la API al cargar el componente
  useEffect(() => {

    // usamos Promise.all para hacer varias peticiones al mismo tiempo
    Promise.all(
      nombres.map(nombre =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
          .then(res => res.json())
      )
    )
    .then(data => {
      // guardamos todos los pokemones en el estado
      setPokemones(data);
    });

  }, []);

  // función para agregar pokemon DESDE LA API
  const agregarPokemon = () => {

    fetch(`https://pokeapi.co/api/v2/pokemon/${nuevoPokemon.toLowerCase()}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('No existe ese pokemon');
        }
        return res.json();
      })
      .then(data => {

        // agregamos el pokemon al arreglo existente
        setPokemones([...pokemones, data]);

        // limpiamos el input
        setNuevoPokemon('');
      })
      .catch(() => {
        alert('Pokemon no encontrado');
      });
  };

  return (
    <div>

      <h2 className="text-center mb-4">Pokemones</h2>

      {/* FORMULARIO PARA AGREGAR POKEMON */}
      <div className="mb-4 text-center">

        <select
            className="form-select w-50 mx-auto mb-3 shadow-sm"
            value={nuevoPokemon}
            onChange={(e) => setNuevoPokemon(e.target.value)}
        >

            <option value="">Selecciona un Pokémon</option>
            <option value="pikachu">Pikachu</option>
            <option value="charizard">Charizard</option>
            <option value="mewtwo">Mewtwo</option>
            <option value="eevee">Eevee</option>
            <option value="snorlax">Snorlax</option>
            <option value="gengar">Gengar</option>
            <option value="lucario">Lucario</option>
            <option value="greninja">Greninja</option>
            <option value="dragonite">Dragonite</option>
            <option value="garchomp">Garchomp</option>

        </select>

        <button 
          className="btn btn-primary px-4"
          onClick={agregarPokemon}
        >
          Agregar Pokemon
        </button>

      </div>

      <div className="row g-4">
        {pokemones.map((pokemon) => (
          <div className="col-md-3 mb-4" key={pokemon.id}>

            <div className="card text-center shadow-lg border-0 h-100">

              {/* imagen */}
              <img 
                src={pokemon.sprites.front_default}
                className="card-img-top p-3"
                style={{ height: '120px', objectFit: 'contain' }}
              />

              <div className="card-body">

                {/* nombre */}
                <h5 className="text-capitalize fw-bold">{pokemon.name}</h5>

                <p className="mb-1"><strong>ID:</strong> {pokemon.id}</p>
                <p className="mb-1"><strong>Altura:</strong> {pokemon.height}</p>
                <p className="mb-1"><strong>Peso:</strong> {pokemon.weight}</p>

                <p className="mb-1">
                  <strong>Tipo:</strong> 
                  <span className="badge bg-success ms-2">
                    {pokemon.types[0].type.name}
                  </span>
                </p>

                <p className="mb-2">
                  <strong>Exp:</strong> {pokemon.base_experience}
                </p>

                <button 
                  className="btn btn-warning w-100"
                  onClick={() => alert(`Te gusta ${pokemon.name}`)}
                >
                  Me gusta 
                </button>

              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default PokemonCards;