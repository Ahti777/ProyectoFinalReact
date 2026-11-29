# PROYECTO 1.ª EVALUACIÓN INTERFACES

![AppDesplegada](./ProyectoFinal/src/assets/AppDesplegada.png)

![AppSinDesplegar](./ProyectoFinal/src/assets/AppSinDesplegar.png)

## Maquetación en Figma

Maquetación a través de Figma:

<https://www.figma.com/design/vJmYq13KJnMXv2alHiqgJk/PoryectoReact?m=auto&t=dli1sN2zCXeBKqwX-1>

### App en Figma Sin Desplegar

![appFigmaSinDesplegar](./ProyectoFinal/src/assets/appFigmaSinDesplegar.png)

### App en Figma Desplegada

![appFigmaDesplegada](./ProyectoFinal/src/assets/appFigmaDesplegada.png)

## SECCIÓN 1: ¿Cómo arrancar el proyecto?

1. Tener descargadas las carpetas de `componentes` y `ProyectoFinal`. Una son los componentes empaquetados; la otra es la app.

2. Para descargar los paquetes necesarios de `node_modules` tienes que poner el siguiente comando desde la carpeta de ProyectoFinal:

   ```bash
   npm install
   ```

3. Una vez descargado el proyecto o cambiado el paquete, abrir una nueva terminal y escribir el siguiente comando:

   ```bash
   node ./src/api.js
   ```

   Esto iniciará el servidor en el puerto **3000**, y ahí es donde se alojará la información.

4. Para iniciar el servidor en el puerto **5173** de Vite (desde otra nueva terminal en la ruta del proyecto), tienes que escribir el siguiente comando:

   ```bash
   npm run dev
   ```

5. Para visualizar el contenido de la app hay que entrar en el servidor que se ha creado. En el navegador tienes que escribir lo siguiente:

   ```
   http://localhost:5173
   ```

## SECCIÓN 2: Componentes

> Todo aquello que sea JS tiene que ir entre llaves `{}` dentro del JSX. Fuera del `return`, el JavaScript se escribe normal, sin llaves.

1. **Boton**: este recibe por prop (parámetro) la acción a realizar, que es una función (`cargar`). Además, recibe un prop (`texto`) con valor por defecto (`"Mostrar usuarios"`), que en este caso es fijo.

2. **ListaUsuarios**: le paso por prop (parámetro) un vector que tiene por defecto un vector vacío, en este caso de usuarios. Esto se hace para evitar que alguien utilice el componente sin prop y así evitar el error. Después, `.map` se encarga de pasar cada elemento de la lista a un `<li>`, donde el `id` se usa como `key`, que es una "etiqueta para que React distinga cada `<li>`", y que contiene una imagen, nombre, apellido y fecha de nacimiento.

3. **Hook personalizado**: creo un hook personalizado que contiene un vector de `usuarios`, que comienza vacío. Mientras que la otra parte (`setUsuarios`) es la que permite cambiar su estado y que se represente por pantalla.

   Creo una función que sobrescribe los usuarios con los datos del JSON, y después devuelvo los usuarios y la función de cargar los usuarios. Por tanto, al instanciar el componente, puedo cargar directamente los datos desde él, sin necesidad de cambiarlos a través de `setUsuarios`.

## SECCIÓN 3: El paquete

1. Creo una carpeta aparte del proyecto y muevo o creo en ella todos los componentes.

2. Creo un archivo `index.js` desde el cual se exportarán todos los componentes. Es el paso intermedio entre el proyecto y los componentes.

3. Creo el `package.json`, que es el que dicta cómo se llama el paquete, qué versión tiene y cuál es su archivo de entrada. Las partes más importantes del archivo son:

   - `"name"`: nombre del paquete.
   - `"version"`: es la versión del paquete.
   - `"description"`: descripción del paquete.
   - `"main"`: de dónde va a obtener los componentes.
   - `"peerDependencies"`: exige que, para poder emplear el paquete, se tenga React `^19.0.0`. Si el propio paquete tuviese su propio React, colisionarían el del proyecto y el del paquete. Así el paquete se asegura de poder ser funcional en esas versiones y no permite su uso en otras.

     ```json
     "peerDependencies": {
       "react": "^19.0.0"
     }
     ```

   - `"type": "module"`: porque de base se establece como `"commonjs"`, pero este es para la forma antigua de exportar. Actualmente, con ES Modules, se emplean los `import` y `export`, que pertenecen a `"module"`.

4. Para empaquetar se tiene que entrar desde la terminal al directorio de la carpeta de los componentes y ejecutar el siguiente comando:

   ```bash
   npm pack
   ```

5. Para instalarlo se necesita entrar en la carpeta del proyecto a través de la terminal y ejecutar el siguiente comando:

   ```bash
   npm install ../componentes/componentes-1.0.1.tgz
   ```

   El primero (`../componentes/`) es la carpeta donde se sitúa, y el segundo (`componentes-1.0.1.tgz`), el archivo empaquetado.

6. Para importarlo se hace a través del nombre del paquete, `componentes`, porque las exportaciones de los componentes se centralizan en el `index` y el paquete las exporta en base a este.

#### EXTRA

En caso de querer actualizar el paquete porque has realizado cambios, en mi caso el `"alt="`. Solo deberías cambiarle la versión a `package.json` y volver a empaquetarlo con `npm pack`. Despues para intalar el paquete utilizas le mismo comando de antes: 
```bash
   npm install ../componentes/componentes-1.0.1.tgz
 ```
Pero cambiando la ruta al nuevo paquete creado. Para aplicar los comabios realizados en el paquete tienes que cerrar y volver a abrir el servidor de Vite.

Si aun reiniciando Vite se ve lo antiguo, hay que usar npm run dev -- --force, y por qué: Vite guarda las dependencias preparadas en node_modules/.vite.
## SECCIÓN 4: USABILIDAD
alertas 12 → 0 y puntuación AIM 9,8 → 10.

Primero:

Cambie la lengua: esto permite que los lectores de texto lean un contenido u otro dependiendo de la lengua. Y tembién saber en que lengua está el contenido.

`lang="en" → "es"`

Modifiqué los contrastes de los botónes para que se adaptaran a  4,5:1.

![WAVE_SinDesplegar](./ProyectoFinal/src/assets/WAVE_SinDesplegar.png)

![WAVE_Desplegado](./ProyectoFinal/src/assets/WAVE_Desplegado.png)

Después:
Para arreglar estos avisos he cambiado el título a una etiqueta `<h1>`, el `<div>` de Usuarios lo he cambiado a `<main>` porque así le indico al lector dónde empieza el contenido de forma clara. Y, por último, se genera un texto alternativo para cada imagen dependiendo del nombre del usuario que posee la foto.

![SinAvisosWave](./ProyectoFinal/src/assets/SinAvisosWave.png)
![SinAvisosDesplegadaWave](./ProyectoFinal/src/assets/SinAvisosDesplegadaWave.png)

## SECCIÓN 5: PREGUNTAS
### ¿Qué criterio de usabilidad o accesibilidad has aplicado en tu prototipo y por qué elegiste esos controles y colores?

He cumplido con las pautas WCAG de la WAI, dividido en 4 principios (POUR), y las heurísticas de Nielsen.

#### Accesibilidad (WCAG - POUR):

- Perceptible: 

   1. Cada foto posee un texto alternativo con el nombre de el nombre de la persona. Permitiendo la lectura a personas invidentes.

   2. El botón tiene un contraste de al menos 4,5:1

- Operable:
   
   1. El botón se puede usar con el teclado

   2. Tiene un contorno visible, que ayuda a gente con discapacidad motora.

   3. En móvil el botón ocupa todo el ancho

- Comprensible:

   1. El idioma está bien marcado para que los lectores de pantalla tengan un correcto funcionamiento.

   2. El texto del botón es claro.

- Robusto:

   1. Utilizo correctamente las etiquetas para que funcionenen bien los lectores de pantalla.

#### Usabilidad (heurística de Nielsen y pautas de diseño):

- 8 Diseño estético y minimalísta: no hay elementos innecesarios en la app, permitiendo centrar el foco de atecnión.

- 4 Consistencia: Todos los usuarios se muestran con el mismo formato.

- Feedback visual: la app tiene una respuesta visual a cada acción que realice.

- Diseño responsivo: se adapta a la pantalla.

- Fuente: facilmente legible.

### ¿Qué ocurre en tu código desde que pulsas el botón hasta que aparece la lista de usuarios?

1. Hook personalizado: al instanciar el componente Usuarios, se crea el hook personalizado, que contiene un vector de usuarios que comienza vacío. Por eso, al principio, no aparece ningún usuario por pantalla.

2. Boton: al Boton le paso por prop (parámetro) la acción a realizar, que es la función cargar. Cuando pulso el botón, se ejecuta esa función.

3. Hook personalizado (carga de datos): la función cargar hace la petición a la API (http://localhost:3000/api/usuarios), que es el servidor que inicio con node ./src/api.js. El servidor devuelve los usuarios en JSON, y la función sobrescribe los usuarios con los datos del JSON a través de setUsuarios, que es la parte que permite cambiar su estado y que se represente por pantalla.

4. ListaUsuarios: como el estado ha cambiado, el vector de usuarios ya no está vacío y se lo paso por prop (parámetro) a ListaUsuarios. Después, .map se encarga de pasar cada elemento de la lista a un < li >, donde el id se usa como key, que es una "etiqueta para que React distinga cada < li >", y que contiene una imagen, nombre, apellido y fecha de nacimiento.