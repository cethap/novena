# Novena de Aguinaldos Web App

Una aplicación web moderna y colaborativa para rezar la tradicional Novena de Aguinaldos. Construida con React y diseñada para ofrecer una experiencia premium y sincrónica para familias y amigos.

![Novena Screenshot](public/holly-family.png)

## ✨ Características Principales

*   **Experiencia Visual Premium**: Diseño responsivo con modo oscuro, modo alto contraste, efectos de nieve (`SnowEffect`) y confeti para celebrar.
*   **Modo Grupal en Tiempo Real**: Sincroniza la oración con amigos y familiares a través de Internet.
    *   **Anfitrión**: Crea una sala y controla el avance de la novena.
    *   **Invitados**: Se unen con un código o enlace y su pantalla sigue automáticamente al anfitrión.
    *   **Sincronización Total**: Sincroniza la navegación entre páginas, el carrusel de los Gozos y la selección del día en las Consideraciones.
*   **Contenido Completo**: Incluye todas las oraciones tradicionales:
    *   Oración para Todos los Días
    *   Consideraciones (Selección automática del día según la fecha)
    *   Oración a la Virgen
    *   Oración a San José
    *   Gozos (Carrusel interactivo con explicación)
    *   Oración al Niño Jesús
    *   Villancicos
*   **Rezos enlazados**: en «Se reza el Padrenuestro, el Avemaría y el Gloria», cada rezo abre su texto completo para quien no se lo sepa.
*   **Dos ediciones**: la de **papel** (la de este año, por defecto), con un pesebre de cartón, y la de **dulce** (la del año pasado). Se cambia desde el inicio o desde el menú y el dispositivo recuerda la elección.
*   **Villancicos con karaoke**: en la edición de papel cada villancico suena dentro de la aplicación, sobre un pesebre de cartón en vivo y con la letra resaltada palabra por palabra. El villancico empieza solo al elegirlo y el reproductor se puede ampliar a pantalla completa. La edición de dulce conserva los videos de YouTube.
*   **Instalable**: Optimizado como SPA (Single Page Application) para cargar instantáneamente.

## 🛠️ Tecnologías

Este proyecto moderniza una aplicación legacy utilizando un stack actual:

-   **Frontend**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
-   **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
-   **Enrutamiento**: [React Router v7](https://reactrouter.com/)
-   **Backend / Sincronización**: [Firebase Realtime Database](https://firebase.google.com/)
-   **Hosting**: Firebase Hosting
-   **Iconos**: [Lucide React](https://lucide.dev/)

## 🚀 Instalación y Uso Local

1.  **Clonar el repositorio** (o descargar los archivos):
    ```bash
    git clone <tu-repositorio>
    cd novena
    ```

2.  **Instalar dependencias**:
    ```bash
    npm install
    ```

3.  **Ejecutar en desarrollo**:
    ```bash
    npm run dev
    ```
    La aplicación estará disponible en `http://localhost:5173`.

4.  **Construir para producción**:
    ```bash
    npm run build
    ```
    Los archivos optimizados se generarán en la carpeta `dist`.

5.  **Revisar el código**:
    ```bash
    npm run lint
    ```

## 🎶 Villancicos de papel

El reproductor y las láminas de cartón viven en `public/papel/` (ver [su README](public/papel/README.md)).

Las grabaciones de los villancicos **no están en el repositorio**, porque pertenecen a sus autores. Antes de construir o desplegar hay que importarlas desde una carpeta local; sin ellas, los villancicos de la edición de papel se muestran en silencio:

```bash
node scripts/importar-villancicos.mjs <carpeta con las grabaciones>
```

## 🗂️ Dónde está cada cosa

| Ruta | Contenido |
| --- | --- |
| `src/data/oraciones.js`, `rezos.js` | Oraciones y los rezos que se enlazan desde ellas |
| `src/data/consideraciones.js`, `gozos.js`, `villancicos.js` | Consideraciones de cada día, gozos y letras |
| `src/data/ediciones.js` | Las ediciones de papel y de dulce, con sus imágenes |
| `src/components/views/` | Una vista por cada parte de la novena |
| `public/papel/` | Pesebre de cartón, reproductor de karaoke y taller de láminas |

## ☁️ Despliegue en Firebase

El proyecto está configurado para desplegarse fácilmente en Firebase Hosting.

1.  Asegúrate de tener la **Firebase CLI** instalada e iniciada sesión:
    ```bash
    npm install -g firebase-tools
    firebase login
    ```

2.  Desplegar:
    ```bash
    node scripts/importar-villancicos.mjs <carpeta con las grabaciones>
    npm run build
    firebase deploy
    ```

**Nota**: El archivo `firebase.json` ya está configurado para servir la carpeta `dist` y redirigir todas las rutas a `index.html` (necesario para React Router).

## 📱 Modo Grupal (Cómo funciona)

1.  Haga clic en **"Modo Grupal"** en la pantalla de inicio.
2.  **Anfitrión**: Presione "Iniciar como Anfitrión". Recibirá un código de 6 dígitos.
3.  **Compartir**: Use el botón "Invitar" para copiar el enlace directo (ej: `.../lobby?code=123456`).
4.  **Invitados**: Al abrir el enlace o ingresar el código, se unirán a la sesión.
5.  ¡Listo! Cualquier cambio que haga el anfitrión (cambiar de página, pasar un Gozo, cambiar el día) se reflejará instantáneamente en todos los dispositivos conectados.

## 📄 Licencia

El código se publica bajo la [licencia MIT](LICENSE). Las grabaciones de los villancicos no forman parte del repositorio ni de esta licencia: pertenecen a sus autores.

---

**Créditos:**
Hecho con amor por la familia **Tapasco Zúñiga**.

El pesebre de cartón usa el kit papercraft de xikhar (licencia MIT); ver [`public/papel/NOTICE.md`](public/papel/NOTICE.md).
