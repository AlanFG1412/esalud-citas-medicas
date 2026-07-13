// ==========================================================
//  validate.js
//  Valida el formulario de contacto antes de enviarlo.
// ==========================================================

// Solo agrega la validación si existe el formulario de contacto
if (document.getElementById("contactForm")) {

  // Agrega un evento cuando se envía el formulario (submit)
  document.getElementById("contactForm").addEventListener("submit", function (e) {

    // Arreglo donde se guardarán los mensajes de error
    let errors = [];

    // Obtiene los valores escritos en los campos
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let mensaje = document.getElementById("mensaje").value;

    // Verifica que el nombre tenga al menos 3 caracteres
    if (nombre.length < 3) errors.push("El nombre debe tener al menos 3 caracteres.");

    // Verifica que el correo tenga un formato válido usando una expresión regular
    if (!/\S+@\S+\.\S+/.test(correo)) errors.push("Correo electrónico inválido.");

    // Verifica que el mensaje no esté vacío
    if (mensaje.length < 5) errors.push("El mensaje es muy corto.");

    // Si existen errores en el formulario
    if (errors.length > 0) {

      // Evita que el formulario se envíe
      e.preventDefault();

      // Muestra todos los errores en una sola ventana separados por salto de línea
      alert(errors.join("\n"));
    } else {

      // Si todo está bien evita el envío real y muestra un aviso de éxito
      e.preventDefault();
      alert("Mensaje enviado correctamente. Gracias por contactarnos.");
      document.getElementById("contactForm").reset();
    }
  });
}
