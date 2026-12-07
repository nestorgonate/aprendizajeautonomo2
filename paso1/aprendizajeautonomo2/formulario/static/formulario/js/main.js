document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const btn = document.getElementById("btn-guardar");
  const msg = document.getElementById("msg");
  const counter = document.getElementById("msg-counter");
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validators = {
    name: (v) => (!v ? "El nombre es obligatorio." : v.length > 50 ? "Máximo 50 caracteres." : ""),
    email: (v) => (!v ? "El email es obligatorio." : !EMAIL_RE.test(v) ? "Ingresa un email válido." : ""),
    msg: (v) => (!v ? "El mensaje es obligatorio." : ""),
  };

  function validateField(input) {
    const error = validators[input.name](input.value.trim());
    input.classList.toggle("invalid", Boolean(error));
    form.querySelector(`.error[data-for="${input.name}"]`).textContent = error;
    return !error;
  }

  // Validar al salir del campo y limpiar error mientras escribe
  Object.keys(validators).forEach((name) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) validateField(input);
    });
  });

  // Contador de caracteres
  const updateCounter = () => {
    counter.textContent = `${msg.value.length} / ${msg.maxLength}`;
  };
  msg.addEventListener("input", updateCounter);
  updateCounter();

  // Envío
  form.addEventListener("submit", (e) => {
    const inputs = Object.keys(validators).map((n) => form.elements[n]);
    const allValid = inputs.map(validateField).every(Boolean);
    if (!allValid) {
      e.preventDefault();
      inputs.find((i) => i.classList.contains("invalid"))?.focus();
      return;
    }
    btn.disabled = true;
    btn.textContent = "Guardando...";
  });

  // Alertas: cerrar manualmente o automáticamente
  document.querySelectorAll(".alert").forEach((alert) => {
    const close = () => {
      alert.classList.add("hide");
      setTimeout(() => alert.remove(), 400);
    };
    alert.querySelector(".alert__close").addEventListener("click", close);
    setTimeout(close, 6000);
  });
});
