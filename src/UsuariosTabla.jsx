import React, { useEffect, useState } from 'react';

function UsuariosTabla() {

  // estado donde guardamos los usuarios
  const [usuarios, setUsuarios] = useState([]);

  // consumo de API
  useEffect(() => {

    fetch('https://dummyjson.com/users?limit=10')
      .then(res => res.json())
      .then(data => {
        // guardamos SOLO el array de usuarios
        setUsuarios(data.users);
      })
      .catch(error => console.log(error));

  }, []);

  return (
    <div>

      <h2 className="text-center mb-4">Usuarios</h2>

      <table className="table table-striped table-hover shadow">
        
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Email</th>
            <th>Ciudad</th>
            <th>Acción</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((user) => (
            <tr key={user.id}>

              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td>{user.email}</td>
              <td>{user.address.city}</td>

              {/* botón de reacción */}
              <td>
                <button 
                  className="btn btn-info"
                  onClick={() => alert(`Seleccionaste a ${user.firstName}`)}
                >
                  Ver
                </button>
              </td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default UsuariosTabla;