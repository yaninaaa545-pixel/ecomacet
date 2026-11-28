ECOMACET – MACETAS PERSONALIZADAS
================================

CONTENIDO
- index.html: estructura y secciones de la web.
- styles.css: diseño adaptable a celular y computadora.
- script.js: catálogo, precios, recomendador y formulario.
- public/img/: cuatro imágenes creadas para el catálogo.
- backend/: API Node.js + Express + MongoDB para guardar pedidos.

ABRIR EN VISUAL STUDIO CODE
1. Descomprimí ecomacet.zip.
2. Abrí Visual Studio Code > Archivo > Abrir carpeta > ecomacet.
3. Para ver la web, abrí index.html con Live Server (extensión de VS Code) o usá cualquier servidor estático.

PRECIOS
Son precios de ejemplo en pesos uruguayos ($U). Cambialos en el arreglo products de script.js según tus costos reales.

FUNCIONAMIENTO DE LA DEMOSTRACIÓN
- El catálogo se genera desde el arreglo products.
- El recomendador usa las opciones elegidas para sugerir un producto. Es una función inteligente basada en reglas, no una conexión a un modelo externo de IA.
- Si el backend no está conectado, el formulario guarda pedidos en el almacenamiento local del navegador. Eso sirve para probar, pero no es un registro compartido ni permanente entre dispositivos.
- Acceso admin de demostración: usuario admin / contraseña macetas123. No es seguro para producción; cambiarlo y usar autenticación real antes de publicar.

CONECTAR EL BACKEND CON MONGODB
1. Instalar Node.js LTS.
2. Crear una base de datos en MongoDB Atlas y copiar la cadena de conexión.
3. Abrir una terminal dentro de la carpeta backend.
4. Ejecutar: npm install
5. Copiar .env.example a un archivo llamado .env y completar MONGODB_URI, ADMIN_USER y ADMIN_PASSWORD.
6. Ejecutar: npm start
7. La API queda disponible en http://localhost:3000.
8. Para producción, configurar la URL pública de la API en script.js (window.ECOMACET_API_URL) y desplegar el backend en un servicio que ejecute Node.js.

PUBLICAR EN GITHUB PAGES
GitHub Pages aloja el frontend estático, no el servidor Node.js ni MongoDB. Subí index.html, styles.css, script.js y public/ al repositorio. En Settings > Pages elegí Deploy from a branch, branch main y carpeta /(root). El backend debe desplegarse por separado y la web debe apuntar a su URL pública.

GIT: 15 COMMITS
Realizá cambios reales y guardalos por etapas. Ejemplo de 15 mensajes:
1 Crear estructura inicial
2 Agregar encabezado y navegación
3 Crear sección de presentación
4 Diseñar estilos generales
5 Agregar catálogo de productos
6 Incorporar imágenes del catálogo
7 Mostrar precios en pesos uruguayos
8 Crear sección de personalización
9 Agregar recomendador de macetas
10 Crear formulario de pedidos
11 Agregar almacenamiento local de prueba
12 Crear panel de administración demostrativo
13 Crear API con Express
14 Conectar pedidos con MongoDB
15 Ajustar diseño responsive y documentación

Comandos: git init | git add . | git commit -m "mensaje". Repetí add y commit en cada etapa. No hagas 15 commits vacíos: cada commit debe guardar un cambio real.
