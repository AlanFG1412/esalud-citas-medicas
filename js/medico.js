// ==========================================================
//  medico.js
//  Panel del médico. Muestra las citas de su agenda y le
//  permite confirmarlas (RF-06).
// ==========================================================

// Guarda el médico que inició sesión (según su correo)
let medicoSesion = null;

// Cuando carga la página revisa que sea médico y muestra su agenda
window.addEventListener("load", function () {

  // Verifica que el usuario tenga rol de médico
  let usuario = verificarMedico();
  if (!usuario) return;

  // Muestra el nombre del médico en la bienvenida
  document.getElementById("bienvenidaMedico").textContent =
    "Bienvenido, " + usuario.nombre + ". Esta es tu agenda de citas.";

  // Busca en la lista de médicos cuál tiene el mismo correo que la sesión
  for (let i = 0; i < MEDICOS.length; i++) {
    if (MEDICOS[i].correo === usuario.correo) {
      medicoSesion = MEDICOS[i];
    }
  }

  // Carga las citas de ese médico
  cargarAgenda();
});

// Función que muestra las citas asignadas al médico
function cargarAgenda() {

  // Obtiene el contenedor de la agenda
  let contenedor = document.getElementById("contenedorAgenda");
  contenedor.innerHTML = "";

  // Si no se encontró al médico en la lista avisa
  if (!medicoSesion) {
    contenedor.innerHTML = "<p>No hay una agenda asociada a esta cuenta.</p>";
    return;
  }

  // Obtiene todas las citas guardadas
  let citas = JSON.parse(localStorage.getItem("citas"));

  // Filtra solo las citas de este médico
  let misCitas = citas.filter(function (c) {
    return c.medicoId === medicoSesion.id;
  });

  // Si no tiene citas muestra un mensaje
  if (misCitas.length === 0) {
    contenedor.innerHTML = "<p>No tienes citas agendadas por ahora.</p>";
    return;
  }

  // Recorre las citas y crea una tarjeta por cada una
  for (let i = 0; i < misCitas.length; i++) {
    let c = misCitas[i];

    // Elige la clase de la etiqueta según el tipo de consulta
    let claseBadge = "badge-presencial";
    if (c.tipo === "Teleconsulta") {
      claseBadge = "badge-teleconsulta";
    }

    // El botón de confirmar solo aparece si la cita sigue pendiente
    let botonConfirmar = "";
    if (c.estado === "Pendiente") {
      botonConfirmar = "<button onclick='confirmarCita(" + c.id + ")'>Confirmar cita</button>";
    }

    // Crea la tarjeta de la cita
    let tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta-cita");

    // Arma el contenido de la tarjeta
    tarjeta.innerHTML =
      "<h3>" + c.pacienteNombre + "</h3>" +
      "<span class='badge " + claseBadge + "'>" + c.tipo + "</span>" +
      "<p><strong>Fecha:</strong> " + c.fecha + " &nbsp; <strong>Hora:</strong> " + c.hora + "</p>" +
      "<p><strong>Correo del paciente:</strong> " + c.pacienteCorreo + "</p>" +
      "<p><strong>Estado:</strong> " + c.estado + "</p>" +
      botonConfirmar;

    // Agrega la tarjeta al contenedor
    contenedor.appendChild(tarjeta);
  }
}

// Función que confirma una cita cambiando su estado
function confirmarCita(id) {

  // Obtiene todas las citas guardadas
  let citas = JSON.parse(localStorage.getItem("citas"));

  // Busca la cita con ese id y cambia su estado a Confirmada
  for (let i = 0; i < citas.length; i++) {
    if (citas[i].id === id) {
      citas[i].estado = "Confirmada";
    }
  }

  // Guarda las citas actualizadas
  localStorage.setItem("citas", JSON.stringify(citas));

  // Vuelve a cargar la agenda para ver el cambio
  cargarAgenda();
}
