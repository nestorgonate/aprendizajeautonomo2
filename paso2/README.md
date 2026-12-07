# Reporte del Clima

Front end en HTML, CSS y JavaScript que consulta el clima actual en la API de [OpenWeatherMap](https://openweathermap.org/) y muestra **temperatura, humedad, descripción y viento**.

## Requisitos
- Node.js 18 o superior

## Configuración
1. Crea una cuenta en https://openweathermap.org/ y genera una API key en **My API keys**.
2. Copia el archivo de ejemplo y pega tu key:
   ```bash
   cp .env.example .env
   # edita .env -> VITE_OPENWEATHER_API_KEY=tu_key
   ```
3. Instala dependencias y ejecuta:
   ```bash
   npm install
   npm run dev
   ```
4. Abre http://localhost:5173, entra en **Clima** y pulsa el botón **Clima**.

> El archivo `.env` está en `.gitignore`, así que la key no se sube a GitHub.
> Ten en cuenta que, como la petición sale desde el navegador, la key se puede ver en las herramientas de desarrollador.
