// =============================================================================
//  🚀  SPACEX FLIGHT CONTROL CENTER
//  Centro de Control de Lanzamientos Espaciales
//
//  Proyecto de Desempeño · SENA Formación Complementaria 3406211
//  Módulo: JavaScript · Unidades 1 a 7
//
//  INSTRUCCIONES PARA EL APRENDIZ:
//  ─────────────────────────────────────────────────────────────────────────────
//  Este archivo está vacío. Tu tarea es implementar todas las funciones
//  necesarias para que la aplicación funcione de acuerdo al enunciado.
//
//  Pasos recomendados:
//    1. Lee el enunciado completo en ENUNCIADO.md
//    2. Abre spacex_control_vuelos.html en el navegador con F12 activo
//    3. Revisa el HTML para conocer los IDs disponibles
//    4. Revisa el CSS para conocer las clases que debes aplicar
//    5. Implementa las secciones de este archivo en orden
//
//  IMPORTANTE: No modifiques spacex_control_vuelos.html ni styles-vuelos.css
// =============================================================================


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 1 — ALMACÉN DE DATOS
//
//  Declara aquí las variables que guardarán el estado global de la aplicación:
//  la colección de lanzamientos registrados y cualquier variable de control
//  que necesites para el funcionamiento de la interfaz.
//
//  Piensa en qué tipo de estructura de datos es más apropiada para
//  mantener una lista de registros, cada uno con múltiples propiedades.
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 2 — FUNCIONES UTILITARIAS
//
//  Funciones de propósito general que pueden reutilizarse en distintas
//  partes del código. Considera qué operaciones se repiten frecuentemente
//  y valdría la pena encapsular como función auxiliar.
//
//  Por ejemplo: generar un identificador único para cada registro,
//  o transformar una fecha al formato que se mostrará en las tarjetas.
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 3 — RENDERIZADO DE TARJETAS
//
//  Funciones que leen el almacén de datos y convierten cada lanzamiento
//  en un elemento HTML visible dentro del contenedor del grid.
//
//  La tarjeta debe construirse como un elemento del DOM con la estructura
//  documentada en el archivo HTML. Revisa los comentarios del grid para
//  conocer exactamente qué clases y atributos debe tener cada parte.
//
//  IDs relevantes del HTML:
//    · #grid-lanzamientos  → contenedor donde se insertan las tarjetas
//    · #estado-vacio       → se muestra cuando no hay tarjetas
//    · #contador-visibles  → muestra cuántas tarjetas son visibles
//    · #contador-lanzamientos → contador de vuelos en la topbar
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 4 — ANIMACIONES DE TARJETAS (HOVER)
//
//  Cada tarjeta creada debe escuchar eventos del cursor y responder
//  aplicando o removiendo la clase CSS que activa la animación.
//
//  La clase de activación está definida en el archivo de estilos.
//  El CSS ya tiene la transición configurada para entrada y salida.
//
//  Eventos que debes capturar en cada tarjeta:
//    · mouseover  → activar el estado de hover
//    · mouseout   → desactivar el estado de hover
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 5 — FORMULARIO: REGISTRO Y EDICIÓN
//
//  Función que responde al evento de envío del formulario.
//  Debe leer el valor de cada campo, verificar que no estén vacíos,
//  construir el objeto del lanzamiento y añadirlo al almacén.
//  Si el campo oculto de edición contiene un ID, debe actualizar el
//  registro existente en lugar de crear uno nuevo.
//
//  IDs relevantes del HTML:
//    · #form-lanzamiento        → el elemento <form>
//    · #input-nombre-serie      → campo texto nombre
//    · #select-tipo-cohete      → campo selección tipo
//    · #input-fecha-lanzamiento → campo fecha y hora
//    · #input-objetivo-mision   → campo texto objetivo
//    · #input-id-edicion        → campo oculto con el ID en modo edición
//    · #btn-registrar           → botón principal del formulario
//    · #btn-cancelar-edicion    → botón para salir del modo edición
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 6 — CAMBIOS DE ESTADO
//
//  Funciones que modifican un lanzamiento existente:
//    · Modo edición: cargar los datos del registro en el formulario
//    · Cancelación: cambiar el estado del registro a "cancelado"
//
//  Las tarjetas tienen botones con los atributos data-id y data-action.
//  Puedes usar estos atributos para saber qué registro modificar y
//  qué acción ejecutar cuando el usuario hace clic.
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 7 — FILTRADO POR ESTADO
//
//  Funciones que muestran u ocultan tarjetas según el filtro activo.
//  Al aplicar un filtro, solo deben verse las tarjetas que coincidan
//  con el estado seleccionado. El botón activo debe marcarse visualmente.
//
//  IDs relevantes del HTML:
//    · #grupo-filtros  → contenedor de los botones de filtro
//
//  Atributo en los botones de filtro: data-filter
//  Valores posibles: "todos" · "pendiente" · "lanzado" · "cancelado"
//
//  Clase CSS del botón activo: atom-btn--filter-active
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 8 — RELOJ Y MONITOREO AUTOMÁTICO
//
//  Un intervalo de tiempo que se ejecuta cada segundo y realiza dos tareas:
//
//    Tarea A: Reloj en tiempo real
//      Obtener la hora actual en UTC y mostrarla en el elemento del reloj
//      usando el formato HH:MM:SSZ (horas, minutos, segundos + letra Z).
//
//    Tarea B: Detección automática de lanzamientos
//      Recorrer el almacén y buscar registros con estado "pendiente"
//      cuya fecha programada ya se haya alcanzado o superado.
//      Cuando se detecte uno, cambiar su estado a "lanzado" y
//      actualizar la vista para reflejar el cambio.
//
//  ID relevante del HTML:
//    · #reloj-principal → elemento donde se despliega la hora
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 9 — ESTADÍSTICAS
//
//  Función que recorre el almacén, cuenta los registros por estado
//  y actualiza los elementos del panel de estadísticas con los totales.
//
//  IDs relevantes del HTML:
//    · #stat-pendientes  → contador de lanzamientos pendientes
//    · #stat-lanzados    → contador de lanzamientos ejecutados
//    · #stat-cancelados  → contador de lanzamientos cancelados
//    · #stat-total       → total de registros en el sistema
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 10 — INICIALIZACIÓN
//
//  Punto de arranque de la aplicación. Todo el código que necesita
//  interactuar con elementos del DOM debe ejecutarse aquí, dentro de
//  un mecanismo que garantice que la página ya terminó de cargar.
//
//  Desde aquí debes:
//    · Conectar los eventos del formulario y los botones
//    · Iniciar el intervalo del reloj y el monitor automático
//    · Hacer el primer renderizado y actualizar las estadísticas
// ─────────────────────────────────────────────────────────────────────────────
// =============================================================================
//  🚀  SPACEX FLIGHT CONTROL CENTER
//  Centro de Control de Lanzamientos Espaciales
//
//  Proyecto de Desempeño · SENA Formación Complementaria 3406211
//  Módulo: JavaScript · Unidades 1 a 7
// =============================================================================


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 1 — ALMACÉN DE DATOS
// ─────────────────────────────────────────────────────────────────────────────

// Array principal que almacena todos los objetos de lanzamiento
let lanzamientos = [];

// Variable que guarda el filtro activo actual
let filtroActivo = "todos";


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 2 — FUNCIONES UTILITARIAS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Genera un ID único con el prefijo "SX-" seguido de un número
 * incremental basado en la cantidad actual de lanzamientos.
 * Siempre produce un ID de 4 dígitos con ceros a la izquierda.
 * @returns {string} Identificador único, ej: "SX-0001"
 */
function generarId() {
  const numero = lanzamientos.length + 1;
  return "SX-" + String(numero).padStart(4, "0");
}

/**
 * Formatea una cadena de fecha/hora local (datetime-local) al formato
 * legible que se mostrará en la tarjeta: DD/MM/AAAA · HH:MM UTC
 * @param {string} fechaStr - Valor del input datetime-local (YYYY-MM-DDTHH:MM)
 * @returns {string} Fecha formateada, ej: "15/08/2025 · 14:30 UTC"
 */
function formatearFecha(fechaStr) {
  if (!fechaStr) return "—";
  const fecha = new Date(fechaStr);
  const dia   = String(fecha.getDate()).padStart(2, "0");
  const mes   = String(fecha.getMonth() + 1).padStart(2, "0");
  const anio  = fecha.getFullYear();
  const horas = String(fecha.getHours()).padStart(2, "0");
  const mins  = String(fecha.getMinutes()).padStart(2, "0");
  return `${dia}/${mes}/${anio} · ${horas}:${mins} UTC`;
}

/**
 * Convierte el valor interno del tipo de cohete al nombre legible
 * que se muestra en las tarjetas.
 * @param {string} tipo - Valor del select (falcon, falcon-heavy, starship)
 * @returns {string} Nombre del cohete en formato display
 */
function nombreCohete(tipo) {
  const nombres = {
    "falcon":       "FALCON 9",
    "falcon-heavy": "FALCON HEAVY",
    "starship":     "STARSHIP"
  };
  return nombres[tipo] || tipo.toUpperCase();
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 3 — RENDERIZADO DE TARJETAS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Actualiza el contador de la topbar con el total de lanzamientos.
 */
function actualizarContadorTopbar() {
  document.getElementById("contador-lanzamientos").textContent = lanzamientos.length;
}

/**
 * Calcula cuántas tarjetas son visibles según el filtro activo
 * y actualiza el elemento #contador-visibles.
 */
function actualizarContadorVisibles() {
  const tarjetas = document.querySelectorAll("#grid-lanzamientos .organism-launch-card");
  let visibles = 0;
  tarjetas.forEach(t => {
    if (t.style.display !== "none") visibles++;
  });
  document.getElementById("contador-visibles").textContent = visibles + " REGISTROS";
}

/**
 * Lee el array `lanzamientos` y construye/reemplaza todas las tarjetas
 * dentro del grid. Muestra el estado vacío cuando no hay datos.
 */
function renderizarTarjetas() {
  const grid        = document.getElementById("grid-lanzamientos");
  const estadoVacio = document.getElementById("estado-vacio");

  // Eliminar todas las tarjetas existentes (no el estado vacío)
  const tarjetasExistentes = grid.querySelectorAll(".organism-launch-card");
  tarjetasExistentes.forEach(t => t.remove());

  if (lanzamientos.length === 0) {
    estadoVacio.style.display = "";
    actualizarContadorVisibles();
    actualizarContadorTopbar();
    actualizarEstadisticas();
    return;
  }

  // Hay lanzamientos: ocultar estado vacío
  estadoVacio.style.display = "none";

  lanzamientos.forEach(vuelo => {
    const tarjeta = crearTarjeta(vuelo);
    agregarEventosHover(tarjeta);
    grid.appendChild(tarjeta);
  });

  aplicarFiltro(filtroActivo, false);
  actualizarContadorTopbar();
  actualizarEstadisticas();
}

/**
 * Crea y retorna el elemento <article> de una tarjeta con todos
 * sus elementos internos, clases y atributos data-.
 * @param {Object} vuelo - Objeto con los datos del lanzamiento
 * @returns {HTMLElement} Elemento article listo para insertar en el DOM
 */
function crearTarjeta(vuelo) {
  const article = document.createElement("article");
  article.className = `organism-launch-card organism-launch-card--${vuelo.estado}`;
  article.dataset.id     = vuelo.id;
  article.dataset.tipo   = vuelo.tipo;
  article.dataset.estado = vuelo.estado;

  // ── Header ──
  const header = document.createElement("div");
  header.className = "molecule-card-header";

  const spanId = document.createElement("span");
  spanId.className = "molecule-card-header__id atom-mono";
  spanId.textContent = vuelo.id;

  const badge = document.createElement("span");
  badge.className = `atom-badge atom-badge--${vuelo.estado}`;
  badge.textContent = vuelo.estado.toUpperCase();

  header.appendChild(spanId);
  header.appendChild(badge);

  // ── Body ──
  const body = document.createElement("div");
  body.className = "molecule-card-body";

  const nombre = document.createElement("div");
  nombre.className = "molecule-card-body__name";
  nombre.textContent = vuelo.nombre;

  const tipo = document.createElement("div");
  tipo.className = "molecule-card-body__type";
  tipo.textContent = nombreCohete(vuelo.tipo);

  const objetivo = document.createElement("div");
  objetivo.className = "molecule-card-body__objective";
  objetivo.textContent = vuelo.objetivo;

  const fecha = document.createElement("div");
  fecha.className = "molecule-card-body__date atom-mono";
  fecha.textContent = formatearFecha(vuelo.fecha);

  // El elemento fecha también muestra el countdown cuando el vuelo es pendiente.
  // Se le asigna data-countdown-id para que tickCountdowns() lo encuentre.
  if (vuelo.estado === "pendiente") {
    fecha.dataset.countdownId = vuelo.id;
    fecha.textContent = calcularCountdown(vuelo.fechaMs);
  }

  body.appendChild(nombre);
  body.appendChild(tipo);
  body.appendChild(objetivo);
  body.appendChild(fecha);

  // ── Footer ──
  const footer = document.createElement("div");
  footer.className = "molecule-card-footer";

  const btnEditar = document.createElement("button");
  btnEditar.className = "atom-btn atom-btn--secondary atom-btn--sm";
  btnEditar.dataset.action = "editar";
  btnEditar.dataset.id = vuelo.id;
  btnEditar.textContent = "EDITAR";

  const btnCancelar = document.createElement("button");
  btnCancelar.className = "atom-btn atom-btn--danger atom-btn--sm";
  btnCancelar.dataset.action = "cancelar";
  btnCancelar.dataset.id = vuelo.id;
  btnCancelar.textContent = "CANCELAR";

  footer.appendChild(btnEditar);
  footer.appendChild(btnCancelar);

  // ── Ensamblar tarjeta ──
  article.appendChild(header);
  article.appendChild(body);
  article.appendChild(footer);

  // Delegación de eventos para los botones de la tarjeta
  footer.addEventListener("click", manejarAccionTarjeta);

  return article;
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 4 — ANIMACIONES DE TARJETAS (HOVER)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Añade los listeners de mouseover y mouseout a una tarjeta para
 * activar la clase de animación CSS al pasar el cursor.
 * @param {HTMLElement} tarjeta - Elemento article de la tarjeta
 */
function agregarEventosHover(tarjeta) {
  tarjeta.addEventListener("mouseover", function () {
    this.classList.add("is-hovered");
  });

  tarjeta.addEventListener("mouseout", function () {
    this.classList.remove("is-hovered");
  });
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 5 — FORMULARIO: REGISTRO Y EDICIÓN
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Maneja el evento submit del formulario.
 * Valida los campos, y según si hay un ID de edición activo,
 * crea un nuevo lanzamiento o actualiza el existente.
 * @param {Event} e - Evento de envío del formulario
 */
function manejarFormulario(e) {
  e.preventDefault();

  const nombre   = document.getElementById("input-nombre-serie").value.trim();
  const tipo     = document.getElementById("select-tipo-cohete").value;
  const fecha    = document.getElementById("input-fecha-lanzamiento").value;
  const objetivo = document.getElementById("input-objetivo-mision").value.trim();
  const idEdicion = document.getElementById("input-id-edicion").value;

  // Validación: todos los campos son obligatorios
  if (!nombre || !tipo || !fecha || !objetivo) {
    alert("⚠️ Por favor completa todos los campos antes de registrar el lanzamiento.");
    return;
  }

  // Convertir la fecha local del input a milisegundos para comparación exacta
  const fechaMs = new Date(fecha).getTime();

  if (idEdicion) {
    // ── Modo edición: actualizar registro existente ──
    const indice = lanzamientos.findIndex(v => v.id === idEdicion);
    if (indice !== -1) {
      lanzamientos[indice].nombre   = nombre;
      lanzamientos[indice].tipo     = tipo;
      lanzamientos[indice].fecha    = fecha;
      lanzamientos[indice].fechaMs  = fechaMs;
      lanzamientos[indice].objetivo = objetivo;
    }
    salirModoEdicion();
  } else {
    // ── Modo registro: crear nuevo lanzamiento ──
    const nuevoVuelo = {
      id:       generarId(),
      nombre:   nombre,
      tipo:     tipo,
      fecha:    fecha,
      fechaMs:  fechaMs,
      objetivo: objetivo,
      estado:   "pendiente"
    };
    lanzamientos.push(nuevoVuelo);
  }

  limpiarFormulario();
  renderizarTarjetas();
}

/**
 * Limpia todos los campos del formulario.
 */
function limpiarFormulario() {
  document.getElementById("input-nombre-serie").value      = "";
  document.getElementById("select-tipo-cohete").value      = "";
  document.getElementById("input-fecha-lanzamiento").value = "";
  document.getElementById("input-objetivo-mision").value   = "";
  document.getElementById("input-id-edicion").value        = "";
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 6 — CAMBIOS DE ESTADO
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Maneja los clics en los botones de acción dentro de cada tarjeta.
 * Detecta la acción (editar / cancelar) y el ID del registro.
 * @param {Event} e - Evento clic en el footer de la tarjeta
 */
function manejarAccionTarjeta(e) {
  const boton = e.target.closest("[data-action]");
  if (!boton) return;

  const accion = boton.dataset.action;
  const id     = boton.dataset.id;

  if (accion === "editar") {
    activarModoEdicion(id);
  } else if (accion === "cancelar") {
    cancelarLanzamiento(id);
  }
}

/**
 * Carga los datos del lanzamiento indicado en el formulario
 * y activa el modo edición (muestra el botón de cancelar edición).
 * @param {string} id - ID del lanzamiento a editar
 */
function activarModoEdicion(id) {
  const vuelo = lanzamientos.find(v => v.id === id);
  if (!vuelo) return;

  document.getElementById("input-nombre-serie").value      = vuelo.nombre;
  document.getElementById("select-tipo-cohete").value      = vuelo.tipo;
  document.getElementById("input-fecha-lanzamiento").value = vuelo.fecha;
  document.getElementById("input-objetivo-mision").value   = vuelo.objetivo;
  document.getElementById("input-id-edicion").value        = vuelo.id;

  // Mostrar botón cancelar edición y actualizar texto del botón principal
  document.getElementById("btn-cancelar-edicion").style.display = "";
  document.getElementById("btn-registrar").textContent = "✎ ACTUALIZAR LANZAMIENTO";

  // Hacer scroll al formulario en pantallas pequeñas
  document.getElementById("form-lanzamiento").scrollIntoView({ behavior: "smooth" });
}

/**
 * Restablece el formulario a su estado inicial (modo registro).
 */
function salirModoEdicion() {
  document.getElementById("btn-cancelar-edicion").style.display = "none";
  document.getElementById("btn-registrar").innerHTML = "&#9654;&nbsp;REGISTRAR LANZAMIENTO";
  document.getElementById("input-id-edicion").value = "";
}

/**
 * Cambia el estado de un lanzamiento a "cancelado" si no está
 * ya en ese estado.
 * @param {string} id - ID del lanzamiento a cancelar
 */
function cancelarLanzamiento(id) {
  const vuelo = lanzamientos.find(v => v.id === id);
  if (!vuelo) return;

  if (vuelo.estado === "cancelado") {
    alert("ℹ️ Este lanzamiento ya está cancelado.");
    return;
  }

  if (confirm(`¿Cancelar el lanzamiento ${id}?`)) {
    vuelo.estado = "cancelado";
    renderizarTarjetas();
  }
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 7 — FILTRADO POR ESTADO
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Aplica el filtro indicado: muestra u oculta tarjetas según su
 * atributo data-estado, y marca el botón activo visualmente.
 * @param {string} filtro - Valor del filtro ("todos" | "pendiente" | "lanzado" | "cancelado")
 * @param {boolean} actualizarBotones - Si true, sincroniza la clase activa en los botones
 */
function aplicarFiltro(filtro, actualizarBotones = true) {
  filtroActivo = filtro;

  const tarjetas = document.querySelectorAll("#grid-lanzamientos .organism-launch-card");

  tarjetas.forEach(tarjeta => {
    const estadoTarjeta = tarjeta.dataset.estado;
    if (filtro === "todos" || estadoTarjeta === filtro) {
      tarjeta.style.display = "";
    } else {
      tarjeta.style.display = "none";
    }
  });

  if (actualizarBotones) {
    const botonesFiltro = document.querySelectorAll("#grupo-filtros .atom-btn--filter");
    botonesFiltro.forEach(btn => {
      btn.classList.toggle("atom-btn--filter-active", btn.dataset.filter === filtro);
    });
  }

  actualizarContadorVisibles();
}

/**
 * Maneja los clics en el grupo de botones de filtro.
 * @param {Event} e - Evento clic en el contenedor de filtros
 */
function manejarFiltros(e) {
  const boton = e.target.closest("[data-filter]");
  if (!boton) return;
  aplicarFiltro(boton.dataset.filter);
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 8 — RELOJ Y MONITOREO AUTOMÁTICO
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Actualiza el reloj en tiempo real y detecta lanzamientos cuya
 * fecha programada ya se ha alcanzado para marcarlos como "lanzado".
 * Se ejecuta cada segundo mediante setInterval.
 */
function tickRelojYMonitor() {
  // ── Tarea A: Reloj UTC ──
  const ahora = new Date();
  const hh = String(ahora.getUTCHours()).padStart(2, "0");
  const mm = String(ahora.getUTCMinutes()).padStart(2, "0");
  const ss = String(ahora.getUTCSeconds()).padStart(2, "0");
  document.getElementById("reloj-principal").textContent = `${hh}:${mm}:${ss}Z`;

  // ── Tarea B: Detección automática de lanzamientos ──
  let huboCambio = false;
  const ahoraMs = ahora.getTime();

  lanzamientos.forEach(vuelo => {
    if (vuelo.estado === "pendiente") {
      // vuelo.fechaMs es el timestamp en ms guardado al registrar (ver Sección 5)
      if (ahoraMs >= vuelo.fechaMs) {
        vuelo.estado = "lanzado";
        huboCambio = true;
      }
    }
  });

  if (huboCambio) {
    renderizarTarjetas();
  }
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 9 — ESTADÍSTICAS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Recorre el array de lanzamientos, cuenta por estado y actualiza
 * los elementos del panel de estadísticas.
 */
function actualizarEstadisticas() {
  const conteo = { pendiente: 0, lanzado: 0, cancelado: 0 };

  lanzamientos.forEach(vuelo => {
    if (conteo[vuelo.estado] !== undefined) {
      conteo[vuelo.estado]++;
    }
  });

  document.getElementById("stat-pendientes").textContent = conteo.pendiente;
  document.getElementById("stat-lanzados").textContent   = conteo.lanzado;
  document.getElementById("stat-cancelados").textContent = conteo.cancelado;
  document.getElementById("stat-total").textContent      = lanzamientos.length;
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 11 — CONTADOR REGRESIVO EN VIVO (T-MINUS)
//
//  Muestra en cada tarjeta pendiente el tiempo exacto que falta para
//  el lanzamiento en formato T-DD:HH:MM:SS, actualizándose cada segundo.
//  Cuando el contador llega a cero, dispara una animación de ignición
//  directamente sobre la tarjeta afectada, sin recargar el grid.
//
//  Funciones:
//    · calcularCountdown(fechaMs)  → string con el tiempo restante
//    · tickCountdowns()            → actualiza todos los contadores vivos
//    · dispararIgnicion(id)        → animación de ignición en la tarjeta
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Calcula el tiempo restante entre ahora y fechaMs y lo devuelve
 * como string con formato T-DD:HH:MM:SS o T+00:00:00 si ya pasó.
 * @param {number} fechaMs - Timestamp del lanzamiento en milisegundos
 * @returns {string} Tiempo restante formateado
 */
function calcularCountdown(fechaMs) {
  const diff = fechaMs - Date.now();
  if (diff <= 0) return "T+00:00:00";

  const totalSeg = Math.floor(diff / 1000);
  const dias  = Math.floor(totalSeg / 86400);
  const horas = Math.floor((totalSeg % 86400) / 3600);
  const mins  = Math.floor((totalSeg % 3600) / 60);
  const segs  = totalSeg % 60;

  const hh = String(horas).padStart(2, "0");
  const mm = String(mins).padStart(2, "0");
  const ss = String(segs).padStart(2, "0");

  if (dias > 0) {
    return `T-${dias}D ${hh}:${mm}:${ss}`;
  }
  return `T-${hh}:${mm}:${ss}`;
}

/**
 * Recorre todos los elementos con data-countdown-id en el DOM y
 * actualiza su texto con el tiempo restante calculado en tiempo real.
 * Si el contador de un vuelo llega a cero, dispara la animación de
 * ignición en su tarjeta (sin necesidad de re-renderizar el grid).
 */
function tickCountdowns() {
  const elementos = document.querySelectorAll("[data-countdown-id]");
  elementos.forEach(el => {
    const id    = el.dataset.countdownId;
    const vuelo = lanzamientos.find(v => v.id === id);
    if (!vuelo || vuelo.estado !== "pendiente") return;

    const texto = calcularCountdown(vuelo.fechaMs);
    el.textContent = texto;

    // Si ya llegó a cero, disparar ignición textual
    if (texto === "T+00:00:00") {
      dispararIgnicion(id);
    }
  });
}

/**
 * Ejecuta una secuencia textual de ignición directamente sobre los
 * elementos de texto de la tarjeta (fecha y badge), sin CSS ni style.
 * Muestra los mensajes de la sala de control uno por uno usando setInterval.
 * No modifica el estado del lanzamiento (eso lo hace el monitor en Sección 8).
 * @param {string} id - ID del lanzamiento que acaba de ser lanzado
 */
function dispararIgnicion(id) {
  const tarjeta = document.querySelector(`.organism-launch-card[data-id="${id}"]`);
  if (!tarjeta || tarjeta.dataset.ignicionActiva) return;

  // Marcar para no disparar múltiples veces
  tarjeta.dataset.ignicionActiva = "true";

  // Encontrar el elemento de fecha/countdown de esta tarjeta
  const elFecha = tarjeta.querySelector("[data-countdown-id]");

  // Secuencia de textos que se muestran uno tras otro en el elemento de fecha,
  // simulando la cuenta de ignición de la sala de control real.
  const secuencia = [
    "🔴 T-00:00:00",
    "⚡ IGNITION SEQUENCE START",
    "🔥 MAIN ENGINE START",
    "🚀 LIFTOFF — GODSPEED",
    "✅ LANZAMIENTO CONFIRMADO"
  ];

  let paso = 0;
  const intervaloIgnicion = setInterval(() => {
    if (elFecha) elFecha.textContent = secuencia[paso];
    paso++;
    if (paso >= secuencia.length) {
      clearInterval(intervaloIgnicion);
      // Restaurar el texto de fecha normal al terminar la secuencia
      if (elFecha) elFecha.textContent = formatearFecha(
        lanzamientos.find(v => v.id === id)?.fecha || ""
      );
    }
  }, 600);

  // También actualizar el badge de estado visualmente con texto
  const badge = tarjeta.querySelector(".atom-badge");
  if (badge) {
    const textoOriginal = badge.textContent;
    let parpadeos = 0;
    const intervaloBadge = setInterval(() => {
      badge.textContent = parpadeos % 2 === 0 ? "⬆ LANZANDO..." : textoOriginal;
      parpadeos++;
      if (parpadeos >= 8) {
        clearInterval(intervaloBadge);
        badge.textContent = "LANZADO";
      }
    }, 400);
  }
}


// ─────────────────────────────────────────────────────────────────────────────
//  SECCIÓN 10 — INICIALIZACIÓN
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Punto de arranque de la aplicación.
 * Se ejecuta cuando el DOM está completamente cargado.
 */
document.addEventListener("DOMContentLoaded", function () {

  // ── Ocultar botón cancelar edición al iniciar (no estamos en modo edición) ──
  document.getElementById("btn-cancelar-edicion").style.display = "none";

  // ── Conectar evento de envío del formulario ──
  document.getElementById("form-lanzamiento").addEventListener("submit", manejarFormulario);

  // ── Conectar botón de cancelar edición ──
  document.getElementById("btn-cancelar-edicion").addEventListener("click", function () {
    limpiarFormulario();
    salirModoEdicion();
  });

  // ── Conectar grupo de botones de filtro ──
  document.getElementById("grupo-filtros").addEventListener("click", manejarFiltros);

  // ── Iniciar intervalo: reloj + monitor automático (cada 1 segundo) ──
  // El mismo intervalo de 1s llama también al ticker de countdowns
  setInterval(function() {
    tickRelojYMonitor();
    tickCountdowns();
  }, 1000);
  // Ejecutar inmediatamente para no esperar 1 segundo
  tickRelojYMonitor();
  tickCountdowns();

  // ── Primer renderizado y estadísticas iniciales ──
  renderizarTarjetas();
  actualizarEstadisticas();
});