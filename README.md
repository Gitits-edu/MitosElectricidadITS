# ⚡ Trivia Científica - Mitos de la Electricidad

Juego de trivia interactivo tipo "Jeopardy" desarrollado como una Aplicación Web Progresiva (PWA). Diseñado para 4 equipos, permite aprender sobre electricidad y física de manera divertida y competitiva.

## 🎮 Características

- **Multijugador Local**: Soporte para 4 grupos con marcadores independientes.
- **Formato Tablero**: 20 preguntas divididas en 4 categorías/columnas (Tesla, Edison, Faraday, Franklin) y 5 niveles de dificultad (100 a 500 puntos).
- **PWA (Progressive Web App)**: 
  - 📲 **Instalable**: Puedes instalarla en tu celular, tablet o PC como una app nativa.
  - 🔌 **Offline**: Funciona sin conexión a internet una vez cargada por primera vez.
- **Personalizable**: Las preguntas se cargan desde un archivo `Preguntas.csv` fácil de editar.

## 🚀 Cómo Jugar

1. **Equipos**: Divide a los participantes en 4 grupos.
2. **Turnos**: El juego indica automáticamente de quién es el turno.
3. **Selección**: El grupo elige una categoría y un valor (ej. "Nikola Tesla por 300").
4. **Respuesta**:
   - Se muestra la pregunta.
   - El grupo responde "Verdadero" o "Falso".
5. **Puntaje**:
   - ✅ **Correcto**: Suman los puntos.
   - ❌ **Incorrecto**: Restan los puntos.
6. **Ganador**: Al finalizar las 20 preguntas, se muestra una gráfica con los resultados finales.

## 🛠️ Instalación y Despliegue

### En GitHub Pages (Recomendado)
1. Sube los archivos de este repositorio a GitHub.
2. Ve a `Settings` > `Pages`.
3. Selecciona la rama `main` (o `master`) y la carpeta `/root`.
4. ¡Listo! Tu juego estará disponible en la URL proporcionada por GitHub.

### Ejecución Local
Debido a políticas de seguridad de los navegadores (CORS), **no puedes** abrir el archivo `index.html` directamente haciendo doble clic si quieres que cargue el archivo de preguntas `Preguntas.csv`.

Necesitas un servidor local. Algunas opciones:
- **VS Code**: Instala la extensión "Live Server" y da clic en "Go Live".
- **Python**: Abre una terminal en la carpeta y ejecuta: `python3 -m http.server`.
- **Node**: Usa `npx serve`.

## 📝 Personalización (Preguntas.csv)
Puedes cambiar las preguntas editando el archivo `Preguntas.csv`.
El formato debe ser **CSV (delimitado por comas)** con las siguientes columnas (sin encabezados obligatorios, el sistema los detecta y omite):

1. **Pregunta**: El texto de la pregunta.
2. **Respuesta Correcta**: `Verdadero` o `Falso`.
3. **Feedback Verdadero**: Mensaje que sale si el usuario responde "Verdadero".
4. **Feedback Falso**: Mensaje que sale si el usuario responde "Falso".

**Nota**: Asegúrate de mantener el archivo como `.csv` y usar comillas `"` si tu texto contiene comas.

## 👨‍💻 Créditos
Desarrollado por **Cristian Camilo Cañaveral Avilés**.
