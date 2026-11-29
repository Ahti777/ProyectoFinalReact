import { Boton, ListaUsuarios, useCargarJSON } from "componentes";

// Componente principal muy sencillo
// Muestra un título, un botón y la lista de usuarios
function Usuarios() {
  const {usuarios, cargar} = useCargarJSON();
  // Render del componente
  return (
    <main>

      <h1>Listado de usuarios</h1>

      {/* Botón para cargar la información desde la API */}
        <Boton onClick={cargar} />
        <ListaUsuarios usuarios={usuarios} />
      {/* Lista con los usuarios que has recibido */}
      
    </main>
  );
}

export default Usuarios;
