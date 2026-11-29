import { useState } from 'react';

//COMPONENTE QUE CARGA EL JSON DE USUARIOS DESDE LA API EN NODE.JS
//ESTO SE REALIZA MEDIANTE UN HOOK PERSONALIZADO QUE DEVUELVE EL ESTADO DE LOS USUARIOS Y UNA FUNCION PARA CARGARLOS
function useCargarJSON() {
    // Petición GET a la API en Node.js
    // Se utiliza useState para almacenar los usuarios en el estado del componente y es de tipo array, ya que se espera recibir un array de objetos JSON
    const [usuarios, setUsuarios] = useState([]);
    
    function cargar() {
      fetch('http://localhost:3000/api/usuarios')
        .then(response => response.json())
        .then(data => setUsuarios(data))
    }
    //es de tipo lista, para que sea más fácil de iterar y mostrar en el componente ListaUsuarios.jsx
    return {usuarios, cargar};

    
}

export default useCargarJSON;