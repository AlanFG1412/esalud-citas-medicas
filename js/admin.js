// ==========================================================
//  admin.js
//  Panel de administración. Muestra los consultorios, la
//  ocupación de citas y genera reportes (RF-07 y RF-10).
// ==========================================================

// Cuando carga la página revisa que sea admin y arma las tablas
window.addEventListener("load", function () {

  // Verifica que el usuario tenga rol de administrador
  let usuario = verificarAdmin();
  if (!usuario) return;

  // Muestra el nombre del administrador en la bienvenida
  document.getElementById("bienvenidaAdmin").textContent =
    "Bienvenido, " + usuario.nombre + ". Tienes acceso completo al panel.";

  // Carga las tablas de consultorios y de citas
  cargarConsultorios();
  cargarCitas();
});

// Función que muestra la tabla de consultorios y médicos
function cargarConsultorios() {

  // Obtiene el contenedor de los consultorios
  let contenedor = document.getElementById("contenedorConsultorios");
  contenedor.innerHTML = "";

  // Crea la tabla
  let tabla = document.createElement("table");

  // Crea el encabezado de la tabla
  tabla.innerHTML =
    "<tr>" +
      "<th>Consultorio</th>" +
      "<th>Médico</th>" +
      "<th>Especialidad</th>" +
    "</tr>";

  // Recorre los médicos y crea una fila por cada uno
  for (let i = 0; i < MEDICOS.length; i++) {
    let m = MEDICOS[i];
    let fila = document.createElement("tr");

    fila.innerHTML =
      "<td>" + m.consultorio + "</td>" +
      "<td>" + m.nombre + "</td>" +
      "<td>" + m.especialidad + "</td>";

    tabla.appendChild(fila);
  }

  // Agrega la tabla al contenedor
  contenedor.appendChild(tabla);
}

// Función que muestra la tabla con todas las citas del sistema
function cargarCitas() {

  // Obtiene todas las citas guardadas
  let citas = JSON.parse(localStorage.getItem("citas"));

  // Obtiene el contenedor de las citas
  let contenedor = document.getElementById("contenedorCitas");
  contenedor.innerHTML = "";

  // Si no hay citas muestra un mensaje
  if (citas.length === 0) {
    contenedor.innerHTML = "<p>No hay citas registradas todavía.</p>";
    return;
  }

  // Crea la tabla
  let tabla = document.createElement("table");

  // Crea el encabezado de la tabla
  tabla.innerHTML =
    "<tr>" +
      "<th>Paciente</th>" +
      "<th>Médico</th>" +
      "<th>Fecha</th>" +
      "<th>Hora</th>" +
      "<th>Tipo</th>" +
      "<th>Estado</th>" +
      "<th>Acciones</th>" +
    "</tr>";

  // Recorre las citas y crea una fila por cada una
  for (let i = 0; i < citas.length; i++) {
    let c = citas[i];
    let fila = document.createElement("tr");

    fila.innerHTML =
      "<td>" + c.pacienteNombre + "</td>" +
      "<td>" + c.medicoNombre + "</td>" +
      "<td>" + c.fecha + "</td>" +
      "<td>" + c.hora + "</td>" +
      "<td>" + c.tipo + "</td>" +
      "<td>" + c.estado + "</td>" +
      "<td><button class='btn-eliminar' onclick='eliminarCita(" + c.id + ")'>Eliminar</button></td>";

    tabla.appendChild(fila);
  }

  // Agrega la tabla al contenedor
  contenedor.appendChild(tabla);
}

// Función que elimina una cita desde el panel de administración
function eliminarCita(id) {

  // Pide confirmación antes de eliminar
  if (!confirm("¿Seguro que quieres eliminar esta cita?")) return;

  // Obtiene todas las citas guardadas
  let citas = JSON.parse(localStorage.getItem("citas"));

  // Crea una lista nueva sin la cita eliminada
  let nuevas = citas.filter(function (c) {
    return c.id !== id;
  });

  // Guarda la lista actualizada
  localStorage.setItem("citas", JSON.stringify(nuevas));

  // Vuelve a cargar la tabla de citas
  cargarCitas();
}

// Función que genera un reporte de citas por especialidad (RF-10)
function generarReporte() {

  // Obtiene todas las citas guardadas
  let citas = JSON.parse(localStorage.getItem("citas"));

  // Obtiene el contenedor del reporte
  let contenedor = document.getElementById("contenedorReporte");

  // Si no hay citas no se puede generar el reporte
  if (citas.length === 0) {
    contenedor.innerHTML = "<p>No hay citas para generar el reporte.</p>";
    return;
  }

  // Cuenta cuántas citas hay por cada especialidad
  let conteo = {};
  for (let i = 0; i < citas.length; i++) {
    let esp = citas[i].especialidad;

    // Si la especialidad todavía no está en el conteo la inicia en 0
    if (!conteo[esp]) {
      conteo[esp] = 0;
    }

    // Suma uno a esa especialidad
    conteo[esp] = conteo[esp] + 1;
  }

  // Crea la tabla del reporte
  let tabla = document.createElement("table");
  tabla.innerHTML =
    "<tr><th>Especialidad</th><th>Citas agendadas</th></tr>";

  // Recorre el conteo y crea una fila por especialidad
  for (let especialidad in conteo) {
    let fila = document.createElement("tr");
    fila.innerHTML =
      "<td>" + especialidad + "</td>" +
      "<td>" + conteo[especialidad] + "</td>";
    tabla.appendChild(fila);
  }

  // Limpia el contenedor y muestra el reporte con el total
  contenedor.innerHTML = "<p><strong>Total de citas:</strong> " + citas.length + "</p>";
  contenedor.appendChild(tabla);
}
