// ==========================================================
//  historial.js
//  Muestra las citas del paciente en sesión y permite
//  cancelarlas (RF-08 y cancelación del RF-04).
// ==========================================================

// Cuando carga la página revisa la sesión y muestra las citas
window.addEventListener("load", function () {

  // Verifica que haya sesión activa
  let usuario = verificarSesion();
  if (!usuario) return;

  // Carga las citas de ese paciente
  cargarHistorial();
});

// Función que muestra las citas del paciente en sesión
function cargarHistorial() {

  // Obtiene los datos del paciente de la sesión
  let usuario = JSON.parse(localStorage.getItem("sesion"));

  // Obtiene todas las citas guardadas
  let citas = JSON.parse(localStorage.getItem("citas"));

  // Obtiene el contenedor donde se mostrarán las citas
  let contenedor = document.getElementById("contenedorHistorial");
  contenedor.innerHTML = "";

  // Filtra solo las citas del paciente que inició sesión
  let misCitas = citas.filter(function (c) {
    return c.pacienteCorreo === usuario.correo;
  });

  // Si no tiene citas muestra un mensaje
  if (misCitas.length === 0) {
    contenedor.innerHTML = "<p>Todavía no tienes citas agendadas.</p>";
    return;
  }

  // Recorre las citas del paciente y crea una tarjeta por cada una
  for (let i = 0; i < misCitas.length; i++) {
    let c = misCitas[i];

    // Elige la clase de la etiqueta según el tipo de consulta
    let claseBadge = "badge-presencial";
    if (c.tipo === "Teleconsulta") {
      claseBadge = "badge-teleconsulta";
    }

    // Crea la tarjeta de la cita
    let tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta-cita");

    // Arma el contenido de la tarjeta
    tarjeta.innerHTML =
      "<h3>" + c.medicoNombre + "</h3>" +
      "<span class='especialidad-tag'>" + c.especialidad + "</span> " +
      "<span class='badge " + claseBadge + "'>" + c.tipo + "</span>" +
      "<p><strong>Fecha:</strong> " + c.fecha + " &nbsp; <strong>Hora:</strong> " + c.hora + "</p>" +
      "<p><strong>Lugar:</strong> " + c.consultorio + "</p>" +
      "<p><strong>Estado:</strong> " + c.estado + "</p>" +
      "<button class='btn-cancelar' onclick='cancelarCita(" + c.id + ")'>Cancelar cita</button>";

    // Agrega la tarjeta al contenedor
    contenedor.appendChild(tarjeta);
  }
}

// Función que cancela una cita por su id
function cancelarCita(id) {

  // Pide confirmación antes de cancelar
  if (!confirm("¿Seguro que quieres cancelar esta cita?")) return;

  // Obtiene todas las citas guardadas
  let citas = JSON.parse(localStorage.getItem("citas"));

  // Crea una lista nueva sin la cita cancelada
  let nuevas = citas.filter(function (c) {
    return c.id !== id;
  });

  // Guarda la lista actualizada
  localStorage.setItem("citas", JSON.stringify(nuevas));

  // Vuelve a cargar el historial para que ya no aparezca
  cargarHistorial();
}
