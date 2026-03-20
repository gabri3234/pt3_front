## Cómo arrancar el programa

Para ejecutar este proyecto en tu entorno local, sigue estos pasos:

1.  **Instalar dependencias:**
    Asegúrate de estar en la carpeta raíz del proyecto y ejecuta:
    ```bash
    npm install
    ```

2.  **Iniciar el servidor de desarrollo:**
    Una vez instaladas las dependencias, lanza la aplicación con:
    ```bash
    npm run dev
    ```

3.  **Abrir en el navegador:**
    Visita [http://localhost:3000](http://localhost:3000) para ver la aplicación funcionando.

Para cumplir con el enunciado manteniendo un código limpio y profesional, hemos aplicado las siguientes soluciones:

* **Separación de Responsabilidades:** Hemos organizado el código en carpetas claras:
    * `src/components`: Componentes visuales como la `Galeria`, `SearchBar` y `ProductCard`.
    * `src/lib/api`: Lógica de conexión con **Axios** para consumir la API de `dummyjson.com`.
    * `src/types`: Definición de interfaces de TypeScript para asegurar que los datos del producto sean consistentes.
* **Gestión del Estado de la Galería:** En el componente `galeria.tsx`, utilizamos el hook `useState` para controlar el índice de la imagen actual. Los botones de navegación se deshabilitan mediante lógica booleana (`disabled={currentIndex === 0}`) cuando se alcanzan los extremos del array de imágenes.
* **State Lifting en el Buscador:** La página principal (`page.tsx`) gestiona el término de búsqueda. Este estado se pasa al componente `SearchBar` mediante una función setter por props, permitiendo que el filtrado de la lista de productos sea reactivo y fluido.
* **Estilización con CSS Modules:** Se han utilizado archivos `.module.css` para cada componente importante, asegurando que los estilos no choquen entre sí y manteniendo una estética moderna con bordes redondeados y un buscador tipo "píldora".
* **Diseño Visual:** Se ha implementado un fondo suave (`#f5f7fa`) y tipografías claras para mejorar la experiencia de usuario (UX).
