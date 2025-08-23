// src/routes.js

// --- Funciones de renderizado (marcadores de posición) ---
const renderInicio = (container) => {
  container.innerHTML = "<h1></h1>";
};
const renderVenta = async (container) => {
  try {
    const response = await fetch("/src/modules/venta.html");
    if (!response.ok) {
      throw new Error("No se pudo cargar la vista de Venta.");
    }
    const content = await response.text();
    container.innerHTML = content;
  } catch (error) {
    console.error("Error al cargar la vista de Venta:", error);
    container.innerHTML = "<h1>Error al cargar la página de Venta</h1>";
  }
};
const renderClientes = (container) => {
  container.innerHTML = "<h1>Clientes</h1>";
};
const renderPedidos = (container) => {
  container.innerHTML = "<h1>Pedidos Guardados</h1>";
};

// --- Definición de Rutas ---
// Asegúrate de que las rutas aquí coincidan con los enlaces en layout.html
const routes = {
  "/": renderInicio,
  "/venta": renderVenta,
  "/clientes": renderClientes,
  "/pedidos": renderPedidos,
};

// --- Lógica del Enrutador ---

/** Resalta el enlace de navegación activo basado en la ruta actual */
function highlightActiveLink(path) {
  const navLinks = document.querySelectorAll(".main-nav a");
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === path) {
      link.classList.add("active");
    }
  });
}

/** Renderiza el contenido de la ruta en el contenedor principal */
function render(path) {
  // CAMBIO: Se busca el contenedor con el ID 'app'
  const appContainer = document.getElementById("app");
  if (!appContainer) {
    console.error("El contenedor principal #app no fue encontrado.");
    return;
  }

  // Si la ruta no está definida, se redirige a la página de inicio
  const renderFunction = routes[path] || routes["/"];

  appContainer.innerHTML = "";
  renderFunction(appContainer);

  // CAMBIO: Llamar a la función para resaltar el enlace activo
  highlightActiveLink(path);
}

/** Objeto para navegar programáticamente */
export const router = {
  navigate: (path) => {
    if (window.location.pathname === path) return;

    window.history.pushState({}, "", path);
    render(path);
  },
};

/** Inicializa el enrutador y los manejadores de eventos */
export function initRouter() {
  window.addEventListener("popstate", () => {
    render(window.location.pathname);
  });

  document.body.addEventListener("click", (e) => {
    const link = e.target.closest("[data-link]");
    if (link) {
      e.preventDefault();
      const href = link.getAttribute("href");
      router.navigate(href);
    }
  });

  render(window.location.pathname);
}
