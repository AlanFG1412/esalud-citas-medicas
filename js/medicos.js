// ==========================================================
//  medicos.js
//  Muestra la lista de médicos y permite buscarlos por
//  nombre o por especialidad (RF-02).
// ==========================================================

// Obtiene el contenedor donde se mostrarán las tarjetas de médicos
let contenedorMedicos = document.getElementById("contenedorMedicos");

// Función que muestra una lista de médicos como tarjetas en el DOM
function mostrarMedicos(lista) {

  // Limpia el contenedor antes de dibujar
  contenedorMedicos.innerHTML = "";

  // Si la lista está vacía muestra un mensaje
  if (lista.length === 0) {
    contenedorMedicos.innerHTML = "<p>No se encontraron médicos con esa búsqueda.</p>";
    return;
  }

  // Recorre cada médico y crea su tarjeta
  for (let i = 0; i < lista.length; i++) {
    let m = lista[i];

    // Crea el div de la tarjeta
    let tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta-medico");

    // Arma el contenido HTML de la tarjeta
    tarjeta.innerHTML =
      "<h3>" + m.nombre + "</h3>" +
      "<span class='especialidad-tag'>" + m.especialidad + "</span>" +
      "<p><strong>Ubicación:</strong> " + m.consultorio + "</p>" +
      "<button onclick='agendarCon(" + m.id + ")'>Ver disponibilidad y agendar</button>";

    // Agrega la tarjeta al contenedor
    contenedorMedicos.appendChild(tarjeta);
  }
}

// Función que llena el menú desplegable con las especialidades
function llenarEspecialidades() {

  // Obtiene el select del filtro
  let select = document.getElementById("filtroEspecialidad");

  // Recorre las especialidades y crea una opción por cada una
  for (let i = 0; i < ESPECIALIDADES.length; i++) {
    let opcion = document.createElement("option");
    opcion.value = ESPECIALIDADES[i];
    opcion.textContent = ESPECIALIDADES[i];
    select.appendChild(opcion);
  }
}

// Función que filtra los médicos según lo que escribe o elige el usuario
function filtrarMedicos() {

  // Obtiene el texto escrito y lo pasa a minúsculas
  let texto = document.getElementById("buscadorMedicos").value.toLowerCase();

  // Obtiene la especialidad elegida en el menú
  let especialidad = document.getElementById("filtroEspecialidad").value;

  // Filtra la lista de médicos
  let resultado = MEDICOS.filter(function (m) {

    // Revisa si el nombre o la especialidad coinciden con el texto
    let coincideTexto = m.nombre.toLowerCase().includes(texto) ||
                        m.especialidad.toLowerCase().includes(texto);

    // Revisa si la especialidad coincide (o si eligió "Todas")
    let coincideEsp = especialidad === "" || m.especialidad === especialidad;

    return coincideTexto && coincideEsp;
  });

  // Muestra el resultado del filtro
  mostrarMedicos(resultado);
}

// Función que guarda el médico elegido y lleva a la página de agendar
function agendarCon(id) {

  // Busca el médico por su id dentro del arreglo
  let medico = null;
  for (let i = 0; i < MEDICOS.length; i++) {
    if (MEDICOS[i].id === id) {
      medico = MEDICOS[i];
    }
  }

  // Guarda el médico seleccionado en localStorage
  localStorage.setItem("medicoSeleccionado", JSON.stringify(medico));

  // Lleva a la página para agendar la cita
  window.location.href = "agendar.html";
}

// Cuando carga la página llena el filtro y muestra todos los médicos
window.addEventListener("load", function () {
  llenarEspecialidades();
  mostrarMedicos(MEDICOS);
});
