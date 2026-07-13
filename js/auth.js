// ==========================================================
//  auth.js
//  Maneja el inicio de sesión, el registro y la sesión del
//  usuario. Los datos se guardan en localStorage.
// ==========================================================

// Función que inicia sesión con correo y contraseña
function iniciarSesion() {

  // Obtiene los valores escritos en el formulario
  let correo = document.getElementById("txtCorreo").value;
  let contrasena = document.getElementById("txtContrasena").value;

  // Valida que los campos no estén vacíos
  if (!correo || !contrasena) {
    mostrarError("mensajeError", "Por favor llena todos los campos.");
    return;
  }

  // Obtiene la lista de usuarios guardada en localStorage
  let usuarios = JSON.parse(localStorage.getItem("usuarios"));

  // Busca un usuario que tenga el mismo correo y contraseña
  let encontrado = null;
  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].correo === correo && usuarios[i].contrasena === contrasena) {
      encontrado = usuarios[i];
    }
  }

  // Si no encontró ningún usuario muestra un error
  if (!encontrado) {
    mostrarError("mensajeError", "Correo o contraseña incorrectos.");
    return;
  }

  // Guarda los datos del usuario en localStorage para manejar la sesión
  localStorage.setItem("sesion", JSON.stringify(encontrado));

  // Guarda la hora de inicio de sesión para controlar la expiración
  localStorage.setItem("tiempoSesion", Date.now());

  // Redirige según el rol del usuario
  if (encontrado.rol === "admin") {
    window.location.href = "admin.html";
  } else if (encontrado.rol === "medico") {
    window.location.href = "panel-medico.html";
  } else {
    window.location.href = "../index.html";
  }
}

// Función que registra un nuevo usuario (paciente o médico)
function registrarUsuario() {

  // Obtiene los valores del formulario de registro
  let nombre = document.getElementById("regNombre").value;
  let correo = document.getElementById("regCorreo").value;
  let contrasena = document.getElementById("regContrasena").value;
  let rol = document.getElementById("regRol").value;

  // Valida que todos los campos estén llenos
  if (!nombre || !correo || !contrasena) {
    mostrarMensaje("mensajeRegistro", "Por favor llena todos los campos.", "red");
    return;
  }

  // Obtiene la lista de usuarios actual
  let usuarios = JSON.parse(localStorage.getItem("usuarios"));

  // Revisa que el correo no esté registrado antes
  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].correo === correo) {
      mostrarMensaje("mensajeRegistro", "Ese correo ya está registrado.", "red");
      return;
    }
  }

  // Crea el nuevo usuario con un id sencillo (el tamaño de la lista + 1)
  let nuevo = {
    id: usuarios.length + 1,
    nombre: nombre,
    correo: correo,
    contrasena: contrasena,
    rol: rol
  };

  // Agrega el nuevo usuario a la lista y la guarda de nuevo
  usuarios.push(nuevo);
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  // Muestra mensaje de éxito
  mostrarMensaje("mensajeRegistro", "Cuenta creada correctamente. Ahora puedes iniciar sesión.", "green");

  // Limpia el formulario de registro
  document.getElementById("regNombre").value = "";
  document.getElementById("regCorreo").value = "";
  document.getElementById("regContrasena").value = "";

  // Regresa al panel de login después de 2 segundos
  setTimeout(function () { mostrarTab("login"); }, 2000);
}

// Función auxiliar que muestra un mensaje de error en un elemento
function mostrarError(idElemento, texto) {
  let el = document.getElementById(idElemento);
  if (!el) return;
  el.style.display = "block";
  el.style.color = "red";
  el.textContent = texto;
}

// Función auxiliar que muestra un mensaje con color personalizado
function mostrarMensaje(idElemento, texto, color) {
  let el = document.getElementById(idElemento);
  if (!el) return;
  el.style.display = "block";
  el.style.color = color;
  el.textContent = texto;
}

// Función que cierra la sesión eliminando los datos del localStorage
function cerrarSesion() {

  // Elimina los datos de sesión guardados
  localStorage.removeItem("sesion");
  localStorage.removeItem("tiempoSesion");

  // Averigua si estamos en la raíz o dentro de pages para armar la ruta
  let enRaiz = !window.location.pathname.includes("/pages/");

  // Regresa a la página de inicio de sesión
  if (enRaiz) {
    window.location.href = "pages/login.html";
  } else {
    window.location.href = "login.html";
  }
}

// Función que verifica si hay una sesión activa
// Si no hay sesión redirige al login
function verificarSesion() {

  // Obtiene los datos de sesión guardados
  let sesion = localStorage.getItem("sesion");
  let tiempo = localStorage.getItem("tiempoSesion");

  // Si no hay sesión redirige al login
  if (!sesion) {
    window.location.href = "../pages/login.html";
    return null;
  }

  // Verifica si pasaron más de 30 minutos sin actividad
  let treintaMinutos = 30 * 60 * 1000;
  if (Date.now() - tiempo > treintaMinutos) {
    cerrarSesion();
    return null;
  }

  // Actualiza el tiempo de actividad cada vez que se verifica
  localStorage.setItem("tiempoSesion", Date.now());

  // Devuelve los datos del usuario si la sesión es válida
  return JSON.parse(sesion);
}

// Función que verifica que el usuario sea administrador
function verificarAdmin() {

  // Verifica primero que haya sesión activa
  let usuario = verificarSesion();
  if (!usuario) return null;

  // Si el rol no es admin lo regresa al inicio
  if (usuario.rol !== "admin") {
    window.location.href = "../index.html";
    return null;
  }

  return usuario;
}

// Función que verifica que el usuario sea médico
function verificarMedico() {

  // Verifica primero que haya sesión activa
  let usuario = verificarSesion();
  if (!usuario) return null;

  // Si el rol no es médico lo regresa al inicio
  if (usuario.rol !== "medico") {
    window.location.href = "../index.html";
    return null;
  }

  return usuario;
}

// Función que actualiza el menú según si hay sesión activa o no
function actualizarMenu() {

  // Obtiene los datos de sesión guardados
  let sesion = localStorage.getItem("sesion");

  // Obtiene el nav para agregar las opciones
  let nav = document.querySelector("nav ul");
  if (!nav) return;

  // Elimina opciones de sesión previas para no duplicarlas
  ["opcionSesion", "opcionAdmin", "opcionMedico", "opcionPerfil"].forEach(function (id) {
    let el = document.getElementById(id);
    if (el) el.remove();
  });

  // Averigua si estamos en la raíz o dentro de la carpeta pages
  // para poner bien las rutas de los enlaces
  let enRaiz = !window.location.pathname.includes("/pages/");
  let ruta = enRaiz ? "pages/" : "";

  // Crea el elemento de lista para la opción de sesión
  let li = document.createElement("li");
  li.id = "opcionSesion";

  // Si hay sesión activa muestra opciones según el rol
  if (sesion) {
    let usuario = JSON.parse(sesion);

    // Si es admin agrega el enlace al panel de administración
    if (usuario.rol === "admin") {
      let liAdmin = document.createElement("li");
      liAdmin.id = "opcionAdmin";
      liAdmin.innerHTML = "<a href='" + ruta + "admin.html'>Panel Admin</a>";
      nav.appendChild(liAdmin);
    }

    // Si es médico agrega el enlace a su panel
    if (usuario.rol === "medico") {
      let liMedico = document.createElement("li");
      liMedico.id = "opcionMedico";
      liMedico.innerHTML = "<a href='" + ruta + "panel-medico.html'>Mi Agenda</a>";
      nav.appendChild(liMedico);
    }

    // Agrega enlace al perfil para todos los usuarios con sesión
    let liPerfil = document.createElement("li");
    liPerfil.id = "opcionPerfil";
    liPerfil.innerHTML = "<a href='" + ruta + "perfil.html'>Mi Perfil</a>";
    nav.appendChild(liPerfil);

    // Muestra la opción de cerrar sesión con el nombre del usuario
    li.innerHTML = "<a href='#' onclick='cerrarSesion()'>Cerrar sesión (" + usuario.nombre + ")</a>";

  } else {

    // Si no hay sesión muestra la opción de iniciar sesión
    li.innerHTML = "<a href='" + ruta + "login.html'>Iniciar sesión</a>";
  }

  // Agrega la opción al menú
  nav.appendChild(li);
}

// Ejecuta actualizarMenu cada vez que carga la página
window.addEventListener("load", actualizarMenu);
