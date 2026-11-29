//COMPONENTE QUE CUANDO SE PULSE EL BOTON, MUESTRA LOS USUARIOS
function Boton ({onClick, texto = 'Mostrar usuarios'}) {
    return (
        <button onClick={onClick}>
            {texto}
        </button>
    )
}   

export default Boton