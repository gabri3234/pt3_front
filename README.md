Para probar este proyecto en tu ordenador, sigue estos sencillos pasos:

1. **Instalar las dependencias:**
   Abre tu terminal en la carpeta del proyecto y ejecuta:
   npm install
   npm run dev
   El proyecto utiliza el principio de Separación de Responsabilidades. Cada carpeta tiene una única misión, lo que hace que el código sea fácil de leer, arreglar y escalar:
    src/app/ (Las Páginas): Aquí vive el enrutador de Next.js. Cada archivo llamado page.tsx dentro de esta carpeta se convierte automáticamente en una ruta (URL) de la web. Solo se encargan de dibujar la pantalla y coordinar la información.

    src/components/ (Las Piezas de Lego): Aquí guardamos componentes visuales reutilizables, como CountryCard.tsx. Así, si queremos cambiar el diseño de las tarjetas, lo hacemos en un solo lugar y se actualiza en toda la página.

    src/lib/api/ (El Motor de Datos): Aquí no hay diseño, solo lógica pura. axios.ts configura la conexión a internet, y country.ts hace las peticiones a la API. Separar esto de las páginas evita que los componentes visuales se ensucien con código de "fontanería".

    src/types/ (Las Reglas de TypeScript): Aquí definimos la "forma" que deben tener los datos (interfaces). Esto nos avisa de errores mientras programamos, antes de que el usuario vea la página.

    El proyecto tiene dos vistas principales:

    Ruta Principal (/): * Se encuentra en src/app/page.tsx.

        Al cargar, pide a la API una lista de todos los países. Para que sea más rápido, le pide a la API que solo devuelva la bandera, el nombre y la población usando el filtro ?fields=name,flags,population.

        Incluye un estado (useState) conectado a un <input> que filtra en tiempo real la lista de países comparando el texto con el nombre del país.

    Ruta Dinámica (/country/[name]): * Se encuentra en src/app/country/[name]/page.tsx.

        Cuando el usuario hace clic en una tarjeta, navega a esta ruta.

        Usamos useParams() para leer el nombre del país desde la URL, y hacemos una nueva petición a la API para traer todos los detalles (monedas, capital, subregión, etc.) exclusivos de ese país.

        La API de REST Countries devuelve datos un poco difíciles de manejar porque las "llaves" de los objetos cambian dependiendo del país. Por ejemplo, en España el idioma viene como "spa": "Spanish", pero en EE.UU. viene como "eng": "English".

