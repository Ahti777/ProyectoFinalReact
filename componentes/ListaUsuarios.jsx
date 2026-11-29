//COMPONENTE QUE MUESTRA LA LISTA DE USUARIOS
function ListaUsuarios({usuarios = []}) {
    return (
        <ul>
        {usuarios.map(u => (
          <li key={u.id}>
            <img src={u.urlImagen} alt={`Foto de ${u.nombre}`} width="50" />
            {u.nombre} {u.apellidos} - {u.correo} - {u.fechaNacimiento}
          </li>
        ))}
      </ul>
    )
}

export default ListaUsuarios