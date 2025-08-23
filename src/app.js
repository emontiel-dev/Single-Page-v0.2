// src/app.js

import { initRouter } from "./routes.js";

async function loadLayout() {
  try {
    const response = await fetch("/src/modules/layout.html");
    if (!response.ok) {
      throw new Error("No se pudo cargar el layout.");
    }
    const layoutContent = await response.text();

    // Inserta el contenido del layout al inicio del body
    document.body.insertAdjacentHTML("afterbegin", layoutContent);
  } catch (error) {
    console.error("Error al cargar el layout:", error);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  // Carga y renderiza el layout primero.
  // El 'await' es crucial para asegurar que el layout se cargue antes de continuar.
  await loadLayout();

  // Ahora que el header y la nav están en el DOM, inicializa el enrutador
  initRouter();
});
