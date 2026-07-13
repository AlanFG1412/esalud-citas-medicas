// ==========================================================
//  perfil.js
//  Muestra y guarda los datos del perfil del usuario.
// ==========================================================

// Carga los datos actuales del perfil cuando abre la página
window.addEventListener("load", function () {

  // Verifica que haya sesión activa antes de mostrar el perfil
  let usuario = verificarSesion();
  if (!usuario) return;

  // Rellena los campos con los datos actuales del usuario en sesión
  document.getElementById("perfilNombre").value = usuario.nombre;
  document.getElementById("perfilCorreo").value = usuario.correo;
  document.getElementById("perfilRol").value = usuario.rol;
});

// Función que guarda los cambios del perfil
function guardarPerfil() {

  // Obtiene los datos actuales de la sesión
  let usuario = JSON.parse(localStorage.getItem("sesion"));

  // Obtiene los nuevos valores escritos por el usuario
  let nombre = document.getElementById("perfilNombre").value.trim();
  let correo = document.getElementById("perfilCorreo").value.trim();

  // Valida que los campos no estén vacíos
  if (!nombre || !correo) {
    mostrarMensaje("mensajePerfil", "Por favor llena todos los campos.", "red");
    return;
  }

  // Actualiza los datos en la sesión
  usuario.nombre = nombre;
  usuario.correo = correo;
  localStorage.setItem("sesion", JSON.stringify(usuario));

  // También actualiza los datos en la lista de usuarios guardada
  let usuarios = JSON.parse(localStorage.getItem("usuarios"));
  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].id === usuario.id) {
      usuarios[i].nombre = nombre;
      usuarios[i].correo = correo;
    }
  }
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  // Muestra el mensaje de éxito
  mostrarMensaje("mensajePerfil", "Perfil actualizado correctamente.", "green");
}
