import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PokemonCards from './PokemonCards';
import UsuariosTabla from './UsuariosTabla';

function App() {
return ( <BrowserRouter>


  {/* menú de navegación */}
  <nav className="navbar navbar-dark bg-dark p-3">
    <Link className="btn btn-primary me-2" to="/">Pokémon</Link>
    <Link className="btn btn-success" to="/usuarios">Usuarios</Link>
  </nav>

  <div className="container mt-4">
    <Routes>
      {/* ruta de cards */}
      <Route path="/" element={<PokemonCards />} />

      {/* ruta de tabla */}
      <Route path="/usuarios" element={<UsuariosTabla />} />
    </Routes>
  </div>

</BrowserRouter>

);
}

export default App;
