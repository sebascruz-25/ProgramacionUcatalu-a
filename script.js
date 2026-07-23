// Nombre que usamos para guardar todo en el navegador (localStorage)
const STORAGE_KEY = "tableroTareas";

// Variable que guarda todo el estado de la app en memoria
let datos = cargarDatos();

// Carga los datos guardados en localStorage, o crea datos iniciales si es la primera vez
function cargarDatos() {
  const guardado = localStorage.getItem(STORAGE_KEY);

  if (guardado) {
    return JSON.parse(guardado);
  }

  // Datos iniciales de ejemplo, por si es la primera vez que se abre la app
  return {
    tareas: [
      { id: 1, texto: "Tender la cama", hecha: false },
      { id: 2, texto: "Cepillarse los dientes", hecha: false },
      { id: 3, texto: "Guardar los juguetes", hecha: false },
      { id: 4, texto: "Hacer la tarea", hecha: false }
    ],
    estrellas: 0,
    meta: 10,
    premios: 0,
    siguienteId: 5
  };
}

// Guarda el estado actual de "datos" en localStorage
function guardarDatos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
}

// Dibuja en pantalla todo lo que hay en "datos"
function renderizar() {
  // Actualizar los contadores de arriba
  document.getElementById("estrellasActuales").textContent = datos.estrellas;
  document.getElementById("metaActual").textContent = datos.meta;
  document.getElementById("premiosGanados").textContent = datos.premios;
  document.getElementById("inputMeta").value = datos.meta;

  // Volver a construir la lista de tareas desde cero
  const lista = document.getElementById("listaTareas");
  lista.innerHTML = "";

  for (let i = 0; i < datos.tareas.length; i++) {
    const tarea = datos.tareas[i];

    const li = document.createElement("li");
    li.className = tarea.hecha ? "tarea hecha" : "tarea";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarea.hecha;
    checkbox.addEventListener("change", function () {
      marcarTarea(tarea.id, checkbox.checked);
    });

    const texto = document.createElement("span");
    texto.textContent = tarea.texto;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "✕";
    btnEliminar.className = "btn-eliminar";
    btnEliminar.addEventListener("click", function () {
      eliminarTarea(tarea.id);
    });

    li.appendChild(checkbox);
    li.appendChild(texto);
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  }

  // Mostrar el mensaje de celebración solo si ya se llegó a la meta
  const mensaje = document.getElementById("mensajeCelebracion");
  if (datos.estrellas >= datos.meta) {
    mensaje.classList.remove("oculto");
  } else {
    mensaje.classList.add("oculto");
  }
}

// Marca (o desmarca) una tarea y suma o resta una estrella según corresponda
function marcarTarea(id, hecha) {
  for (let i = 0; i < datos.tareas.length; i++) {
    if (datos.tareas[i].id === id) {
      if (hecha && !datos.tareas[i].hecha) {
        datos.estrellas = datos.estrellas + 1;
      } else if (!hecha && datos.tareas[i].hecha) {
        datos.estrellas = datos.estrellas - 1;
      }
      datos.tareas[i].hecha = hecha;
    }
  }

  guardarDatos();
  renderizar();
}

// Elimina una tarea de la lista
function eliminarTarea(id) {
  datos.tareas = datos.tareas.filter(function (tarea) {
    return tarea.id !== id;
  });

  guardarDatos();
  renderizar();
}

// Agrega una tarea nueva a partir del texto escrito en el input
function agregarTarea() {
  const input = document.getElementById("inputTarea");
  const texto = input.value.trim();

  if (texto === "") {
    alert("Escribe el nombre de la tarea antes de agregarla");
    return;
  }

  datos.tareas.push({ id: datos.siguienteId, texto: texto, hecha: false });
  datos.siguienteId = datos.siguienteId + 1;
  input.value = "";

  guardarDatos();
  renderizar();
}

// Guarda la nueva meta de estrellas que define el papá o la mamá
function guardarMeta() {
  const input = document.getElementById("inputMeta");
  const nuevaMeta = parseInt(input.value);

  if (isNaN(nuevaMeta) || nuevaMeta <= 0) {
    alert("La meta debe ser un número mayor a cero");
    return;
  }

  datos.meta = nuevaMeta;
  guardarDatos();
  renderizar();
}

// Desmarca todas las tareas para empezar un nuevo día (las estrellas no se pierden)
function nuevoDia() {
  for (let i = 0; i < datos.tareas.length; i++) {
    datos.tareas[i].hecha = false;
  }

  guardarDatos();
  renderizar();
}

// Descuenta la meta de las estrellas actuales y suma un premio ganado
function reclamarPremio() {
  datos.estrellas = datos.estrellas - datos.meta;
  datos.premios = datos.premios + 1;

  guardarDatos();
  renderizar();
}

// Conectar los botones con sus funciones
document.getElementById("btnAgregarTarea").addEventListener("click", agregarTarea);
document.getElementById("btnGuardarMeta").addEventListener("click", guardarMeta);
document.getElementById("btnNuevoDia").addEventListener("click", nuevoDia);
document.getElementById("btnReclamarPremio").addEventListener("click", reclamarPremio);

// Primer dibujo de la pantalla al cargar la página
renderizar();
