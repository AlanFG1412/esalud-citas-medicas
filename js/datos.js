// ==========================================================
//  datos.js
//  Aquí guardamos los datos de ejemplo del sistema eSalud.
//  Como todavía no hay una base de datos real, usamos arreglos
//  y localStorage para simular la información.
// ==========================================================

// Lista de especialidades que maneja la clínica
const ESPECIALIDADES = [
  "Cardiología",
  "Pediatría",
  "Dermatología",
  "Ginecología",
  "Medicina General",
  "Oftalmología"
];

// Lista de médicos de la clínica (id, nombre, especialidad, consultorio y correo)
const MEDICOS = [
  { id: 1, nombre: "Dr. Ricardo Salas Mendoza",  especialidad: "Cardiología",      consultorio: "Consultorio 101", correo: "medico@esalud.com" },
  { id: 2, nombre: "Dra. María Fernanda López",  especialidad: "Pediatría",        consultorio: "Consultorio 102", correo: "mlopez@esalud.com" },
  { id: 3, nombre: "Dr. Jorge Ramírez Ortiz",    especialidad: "Dermatología",     consultorio: "Consultorio 103", correo: "jramirez@esalud.com" },
  { id: 4, nombre: "Dra. Laura Jiménez Cruz",    especialidad: "Ginecología",      consultorio: "Consultorio 104", correo: "ljimenez@esalud.com" },
  { id: 5, nombre: "Dr. Ernesto Vega Torres",    especialidad: "Medicina General", consultorio: "Consultorio 105", correo: "evega@esalud.com" },
  { id: 6, nombre: "Dra. Sofía Herrera Ruiz",    especialidad: "Oftalmología",     consultorio: "Consultorio 106", correo: "sherrera@esalud.com" }
];

// Horarios de atención de la clínica (de 8:00 a 20:00 según el caso de estudio)
const HORARIOS = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00",
  "16:00", "17:00", "18:00", "19:00", "20:00"
];

// Función que crea los usuarios de prueba la primera vez que se abre el sitio
function crearUsuariosDePrueba() {

  // Revisa si ya existen usuarios guardados
  let usuarios = localStorage.getItem("usuarios");

  // Si no hay ninguno, crea tres usuarios de ejemplo (uno por rol)
  if (!usuarios) {

    let lista = [
      { id: 1, nombre: "Paciente Demo", correo: "paciente@esalud.com", contrasena: "1234", rol: "paciente" },
      { id: 2, nombre: "Dr. Ricardo Salas", correo: "medico@esalud.com", contrasena: "1234", rol: "medico" },
      { id: 3, nombre: "Administrador", correo: "admin@esalud.com", contrasena: "1234", rol: "admin" }
    ];

    // Guarda la lista de usuarios en localStorage
    localStorage.setItem("usuarios", JSON.stringify(lista));
  }
}

// Función que crea el arreglo de citas vacío la primera vez
function crearCitasVacias() {

  // Si todavía no existe el arreglo de citas, lo crea vacío
  if (!localStorage.getItem("citas")) {
    localStorage.setItem("citas", JSON.stringify([]));
  }
}

// Ejecuta las dos funciones al cargar cualquier página que use este archivo
crearUsuariosDePrueba();
crearCitasVacias();
