// La API key se lee del archivo .env (no se sube a GitHub).
// Vite solo expone variables que empiezan con VITE_.
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const $ = (id) => document.getElementById(id);
const inputCiudad = $("ciudad");
const btnClima = $("btn-clima");
const loader = $("loader");
const errorBox = $("error");
const resultado = $("resultado");

function mostrarError(mensaje) {
  errorBox.textContent = mensaje;
  errorBox.classList.remove("hidden");
  resultado.classList.add("hidden");
}

function setCargando(cargando) {
  loader.classList.toggle("hidden", !cargando);
  btnClima.disabled = cargando;
  btnClima.textContent = cargando ? "Consultando..." : "Clima";
}

function pintarClima(data) {
  const { name, sys, main, weather, wind } = data;
  const clima = weather[0];

  $("lugar").textContent = `${name}, ${sys.country}`;
  $("icono").src = `https://openweathermap.org/img/wn/${clima.icon}@2x.png`;
  $("icono").alt = clima.description;
  $("descripcion-top").textContent = clima.description;

  $("temperatura").textContent = `${Math.round(main.temp)} °C`;
  $("sensacion").textContent = `Sensación: ${Math.round(main.feels_like)} °C`;
  $("humedad").textContent = `${main.humidity} %`;
  $("descripcion").textContent = clima.description;
  $("viento").textContent = `${wind.speed} m/s`;
  $("viento-kmh").textContent = `${(wind.speed * 3.6).toFixed(1)} km/h`;

  errorBox.classList.add("hidden");
  resultado.classList.remove("hidden");
}

async function consultarClima() {
  const ciudad = inputCiudad.value.trim();

  if (!API_KEY || API_KEY === "tu_api_key_aqui") {
    mostrarError("Falta la API key. Copia .env.example a .env, coloca tu key y reinicia `npm run dev`.");
    return;
  }
  if (!ciudad) {
    mostrarError("Escribe el nombre de una ciudad.");
    inputCiudad.focus();
    return;
  }

  const params = new URLSearchParams({ q: ciudad, appid: API_KEY, units: "metric", lang: "es" });

  setCargando(true);
  errorBox.classList.add("hidden");
  try {
    const resp = await fetch(`${API_URL}?${params}`);
    if (resp.status === 401) {
      throw new Error("API key inválida o aún no activada (las keys nuevas pueden tardar hasta 2 horas).");
    }
    if (resp.status === 404) {
      throw new Error(`No se encontró la ciudad "${ciudad}".`);
    }
    if (!resp.ok) {
      throw new Error(`Error del servidor (${resp.status}). Intenta más tarde.`);
    }
    pintarClima(await resp.json());
  } catch (err) {
    mostrarError(err instanceof TypeError ? "No se pudo conectar. Revisa tu conexión a internet." : err.message);
  } finally {
    setCargando(false);
  }
}

btnClima.addEventListener("click", consultarClima);
inputCiudad.addEventListener("keydown", (e) => {
  if (e.key === "Enter") consultarClima();
});
