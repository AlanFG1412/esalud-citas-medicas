// ==========================================================
//  citas.js
//  Permite ver los horarios disponibles de un médico y
//  agendar una cita (presencial o teleconsulta).
//  RF-03, RF-04, RF-05 y RF-09.
// ==========================================================

// Guarda el médico con el que se va a agendar
let medicoActual = null;

// Guarda el horario que el usuario selecciona
let horarioSeleccionado = null;

// Cuando carga la página revisa la sesión y muestra el médico
window.addEventListener("load", function () {

  // Verifica que haya sesión activa (si no, manda al login)
  let usuario = verificarSesion();
  if (!usuario) return;

  // Obtiene el médico que se eligió en la página anterior
  let guardado = localStorage.getItem("medicoSeleccionado");

  // Si no hay médico seleccionado avisa y regresa a la lista
  if (!guardado) {
    document.getElementById("infoMedico").innerHTML =
      "<p>No elegiste un médico. Regresa a la sección de Médicos.</p>";
    return;
  }

  // Convierte el médico guardado a objeto y lo muestra
  medicoActual = JSON.parse(guardado);
  mostrarInfoMedico();
});

// Función que muestra los datos del médico seleccionado
function mostrarInfoMedico() {

  // Escribe la información del médico en la página
  document.getElementById("infoMedico").innerHTML =
    "<h3>" + medicoActual.nombre + "</h3>" +
    "<span class='especialidad-tag'>" + medicoActual.especialidad + "</span>" +
    "<p><strong>Ubicación:</strong> " + medicoActual.consultorio + "</p>";
}

// Función que genera los horarios disponibles para la fecha elegida
function generarHorarios() {

  // Obtiene la fecha que eligió el usuario
  let fecha = document.getElementById("fechaCita").value;

  // Obtiene el contenedor de los horarios
  let contenedor = document.getElementById("contenedorHorarios");

  // Si no eligió fecha muestra un aviso
  if (!fecha) {
    contenedor.innerHTML = "<p>Primero elige una fecha.</p>";
    return;
  }

  // Reinicia el horario seleccionado porque cambió la fecha
  horarioSeleccionado = null;

  // Obtiene todas las citas guardadas
  let citas = JSON.parse(localStorage.getItem("citas"));

  // Arma una lista con las horas que ya están ocupadas ese día con ese médico
  let ocupadas = [];
  for (let i = 0; i < citas.length; i++) {
    if (citas[i].medicoId === medicoActual.id && citas[i].fecha === fecha) {
      ocupadas.push(citas[i].hora);
    }
  }

  // Limpia el contenedor antes de dibujar los horarios
  contenedor.innerHTML = "";

  // Recorre todos los horarios de atención y crea un botón por cada uno
  for (let i = 0; i < HORARIOS.length; i++) {
    let hora = HORARIOS[i];

    // Crea el div del horario
    let div = document.createElement("div");
    div.classList.add("horario");
    div.textContent = hora;

    // Si la hora ya está ocupada la marca como ocupada
    if (ocupadas.includes(hora)) {
      div.classList.add("ocupado");
    } else {
      // Si está libre, al hacer clic se selecciona
      div.setAttribute("onclick", "seleccionarHorario('" + hora + "', this)");
    }

    // Agrega el horario al contenedor
    contenedor.appendChild(div);
  }
}

// Función que marca el horario que el usuario eligió
function seleccionarHorario(hora, elemento) {

  // Quita la marca de todos los horarios
  let todos = document.querySelectorAll(".horario");
  for (let i = 0; i < todos.length; i++) {
    todos[i].classList.remove("seleccionado");
  }

  // Marca solo el horario que se tocó
  elemento.classList.add("seleccionado");

  // Guarda la hora elegida
  horarioSeleccionado = hora;
}

// Función que agenda la cita con todos los datos
function agendarCita() {

  // Obtiene la fecha y el tipo de consulta
  let fecha = document.getElementById("fechaCita").value;
  let tipo = document.getElementById("tipoConsulta").value;

  // Valida que haya fecha
  if (!fecha) {
    mostrarMensaje("mensajeCita", "Por favor elige una fecha.", "red");
    return;
  }

  // Valida que se haya elegido un horario
  if (!horarioSeleccionado) {
    mostrarMensaje("mensajeCita", "Por favor selecciona un horario disponible.", "red");
    return;
  }

  // Obtiene los datos del paciente desde la sesión
  let usuario = JSON.parse(localStorage.getItem("sesion"));

  // Obtiene el arreglo de citas
  let citas = JSON.parse(localStorage.getItem("citas"));

  // Crea el objeto de la nueva cita
  let nueva = {
    id: Date.now(),                       // usa la fecha actual como id único
    medicoId: medicoActual.id,
    medicoNombre: medicoActual.nombre,
    especialidad: medicoActual.especialidad,
    consultorio: medicoActual.consultorio,
    pacienteNombre: usuario.nombre,
    pacienteCorreo: usuario.correo,
    fecha: fecha,
    hora: horarioSeleccionado,
    tipo: tipo,
    estado: "Pendiente"
  };

  // Agrega la cita al arreglo y lo guarda
  citas.push(nueva);
  localStorage.setItem("citas", JSON.stringify(citas));

  // Muestra el mensaje de confirmación (simula el correo del RF-05)
  mostrarMensaje("mensajeCita",
    "Cita agendada para el " + fecha + " a las " + horarioSeleccionado +
    ". Se envió un correo de confirmación a " + usuario.correo + " (simulado).",
    "green");

  // Vuelve a generar los horarios para que la hora aparezca ocupada
  generarHorarios();
}
