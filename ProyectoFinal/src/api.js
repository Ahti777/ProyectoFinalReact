// Importas el módulo 'http' usando sintaxis ES Modules
import http from 'http';

// Defines un pequeño array con usuarios de ejemplo
const usuarios = [
  {
    id: 1,
    nombre: 'Ana',
    apellidos: 'Picazo Seral',
    "urlImagen":"https://randomuser.me/api/portraits/women/1.jpg",
    correo: 'ana@gmail.com',
    fechaNacimiento: '1990-01-04'
  },
  {
    id: 2,
    nombre: 'Adrian',
    apellidos: 'Celestrin',
    "urlImagen":"https://randomuser.me/api/portraits/men/2.jpg",
    correo: 'adrianCe@gmail.com',
    fechaNacimiento: '2002-10-19'
  },
  {
    id: 3,
    nombre: 'Marcos',
    apellidos: 'Villagómez Escaño',
    "urlImagen":"https://randomuser.me/api/portraits/men/3.jpg",
    correo: 'marcos@gmail.com',
    fechaNacimiento: '2002-06-21'
  },
  {
    id: 4,
    nombre: 'Laura',
    apellidos: 'Royo Latorre',
    "urlImagen":"https://randomuser.me/api/portraits/women/4.jpg",
    correo: 'laura@gmail.com',
    fechaNacimiento: '1997-07-09'
  },
  {
    id: 5,
    nombre: 'Hector',
    apellidos: 'Reyes Medina',
    "urlImagen":"https://randomuser.me/api/portraits/men/5.jpg", 
    correo: 'hector@gmail.com',
    fechaNacimiento: '2004-08-21'
  },
  {
    id: 6,
    nombre: 'Adrian',
    apellidos: 'Pueyo Bernardini',
    "urlImagen":"https://randomuser.me/api/portraits/men/6.jpg",
    correo: 'adrianP@gmail.com',
    fechaNacimiento: '1999-11-10'
  },
  {
    id: 7,
    nombre: 'Adrian',
    apellidos: 'Rodríguez Machado',
    "urlImagen":"https://randomuser.me/api/portraits/men/7.jpg",
    correo: 'adrianR@gmail.com',
    fechaNacimiento: '2003-12-09'
  },
  {
    id: 8,
    nombre: 'Manuel',
    apellidos: 'Loren Ferrer',
    "urlImagen":"https://randomuser.me/api/portraits/men/8.jpg",
    correo: 'manuel@gmail.com',
    fechaNacimiento: '2006-10-17'
  },
  {
    id: 9,
    nombre: 'Daniel',
    apellidos: 'Sanchez Bartolome',
    "urlImagen":"https://randomuser.me/api/portraits/men/9.jpg",
    correo: 'daniel@gmail.com',
    fechaNacimiento: '1993-04-30'
  },
  {
    id: 10,
    nombre: 'Artem',
    apellidos: 'Zimin Ltvak',
    "urlImagen":"https://randomuser.me/api/portraits/men/10.jpg",
    correo: 'artem@gmail.com',
    fechaNacimiento: '2007-10-27'
  }
];

// Crea el servidor HTTP con soporte básico para CORS
const server = http.createServer((req, res) => {
  // Permite las peticiones desde el frontend en el puerto 5173
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

// Maneja las peticiones OPTIONS para CORS  
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

// Maneja las peticiones GET a la ruta /api/usuarios y devuelve el array de usuarios en formato JSON
  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404);
    res.end('No encontrado');
  }
});
/*
Para ejecutar este servidor, asegúrate de tener Node.js instalado y luego ejecuta el siguiente comando en la terminal:
node src/api.js
*/
// El servidor escucha en el puerto 3000
server.listen(3000, () => {
  console.log('Servidor API muy sencillo en http://localhost:3000');
});