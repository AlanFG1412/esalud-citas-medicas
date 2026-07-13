# Matriz de trazabilidad de requerimientos — eSalud

Relaciona cada requerimiento funcional del caso de estudio con el archivo y la
función que lo implementan, y con los pasos para comprobarlo en el sitio.

Cuentas de prueba (contraseña `1234` en las tres):
`paciente@esalud.com` · `medico@esalud.com` · `admin@esalud.com`

---

## RF-01 — Registro e inicio de sesión

| | |
|---|---|
| **Archivos** | `pages/login.html`, `js/auth.js` |
| **Funciones** | `iniciarSesion()`, `registrarUsuario()`, `verificarSesion()` |
| **Rama de desarrollo** | `feature/autenticacion` |

**Cómo comprobarlo**
1. Abrir el sitio y entrar a *Iniciar sesión*.
2. En la pestaña *Crear cuenta*, registrar un paciente nuevo.
3. Iniciar sesión con esa cuenta: el menú superior cambia y muestra el nombre.
4. La sesión se guarda en `localStorage` y expira a los 30 minutos de inactividad.

---

## RF-02 — Búsqueda de médicos por especialidad o nombre

| | |
|---|---|
| **Archivos** | `pages/medicos.html`, `js/medicos.js` |
| **Funciones** | `mostrarMedicos()`, `filtrarMedicos()`, `llenarEspecialidades()` |
| **Rama de desarrollo** | `feature/busqueda-medicos` |

**Cómo comprobarlo**
1. Entrar a *Médicos*.
2. Escribir "cardio" en el buscador: se filtran los médicos de Cardiología.
3. Elegir una especialidad en el menú desplegable: la lista se reduce a esa especialidad.

---

## RF-03 — Consulta de disponibilidad de horarios

| | |
|---|---|
| **Archivos** | `pages/agendar.html`, `js/citas.js` |
| **Funciones** | `generarHorarios()`, `seleccionarHorario()` |
| **Rama de desarrollo** | `feature/horarios-disponibles` (Alan) |

**Cómo comprobarlo**
1. Elegir un médico y pulsar *Ver disponibilidad y agendar*.
2. Seleccionar una fecha: aparecen los horarios de 08:00 a 20:00.
3. Los horarios ya ocupados por otra cita aparecen tachados y no se pueden elegir.

---

## RF-04 — Agendar y cancelar citas

| | |
|---|---|
| **Archivos** | `js/citas.js`, `js/historial.js` |
| **Funciones** | `agendarCita()`, `cancelarCita()` |
| **Rama de desarrollo** | `feature/agendar-cita` (Adrián) |

**Cómo comprobarlo**
1. Con fecha y horario seleccionados, pulsar *Confirmar cita*.
2. Entrar a *Mis Citas*: la cita aparece con estado "Pendiente".
3. Pulsar *Cancelar cita*: se pide confirmación y la cita desaparece.

---

## RF-05 — Confirmación de la cita al paciente

| | |
|---|---|
| **Archivos** | `js/citas.js` |
| **Funciones** | `agendarCita()` → `mostrarMensaje()` |
| **Rama de desarrollo** | `feature/confirmacion-cita` (Giovanny) |

**Cómo comprobarlo**
1. Al confirmar una cita, aparece el mensaje con la fecha, la hora y el correo
   al que se envió la confirmación.

> En el prototipo el envío de correo está **simulado**: se muestra el aviso en
> pantalla en lugar de enviar un correo real, ya que el sistema no cuenta con
> servidor. En la propuesta técnica esta función corresponde a Nodemailer/SMTP.

---

## RF-06 — Panel del médico

| | |
|---|---|
| **Archivos** | `pages/panel-medico.html`, `js/medico.js` |
| **Funciones** | `cargarAgenda()`, `confirmarCita()`, `verificarMedico()` |
| **Rama de desarrollo** | `feature/panel-medico` |

**Cómo comprobarlo**
1. Cerrar sesión e iniciar como `medico@esalud.com`.
2. El sistema redirige a *Mi Agenda* y muestra las citas asignadas a ese médico.
3. Pulsar *Confirmar cita*: el estado cambia de "Pendiente" a "Confirmada".

---

## RF-07 — Gestión de consultorios (administrador)

| | |
|---|---|
| **Archivos** | `pages/admin.html`, `js/admin.js` |
| **Funciones** | `cargarConsultorios()`, `cargarCitas()`, `eliminarCita()` |
| **Rama de desarrollo** | `feature/panel-admin` |

**Cómo comprobarlo**
1. Iniciar sesión como `admin@esalud.com`.
2. En el *Panel Admin* se ve la tabla de consultorios con su médico y especialidad.
3. La sección *Ocupación de citas* lista todas las citas del sistema y permite eliminarlas.

---

## RF-08 — Historial de citas del paciente

| | |
|---|---|
| **Archivos** | `pages/historial.html`, `js/historial.js` |
| **Funciones** | `cargarHistorial()` |
| **Rama de desarrollo** | `feature/historial-citas` |

**Cómo comprobarlo**
1. Como paciente, entrar a *Mis Citas*.
2. Se listan únicamente las citas de ese paciente, con médico, fecha, hora,
   lugar, tipo de consulta y estado.

---

## RF-09 — Consulta presencial o teleconsulta

| | |
|---|---|
| **Archivos** | `pages/agendar.html`, `js/citas.js` |
| **Funciones** | `agendarCita()` (campo `tipo`) |
| **Rama de desarrollo** | `feature/agendar-cita` (Adrián) |

**Cómo comprobarlo**
1. Al agendar, elegir *Teleconsulta* en el menú *Tipo de consulta*.
2. En *Mis Citas* la cita aparece con una etiqueta morada de Teleconsulta;
   las presenciales aparecen con etiqueta verde.

---

## RF-10 — Reportes de atención por especialidad

| | |
|---|---|
| **Archivos** | `pages/admin.html`, `js/admin.js` |
| **Funciones** | `generarReporte()` |
| **Rama de desarrollo** | `feature/panel-admin` |

**Cómo comprobarlo**
1. Como administrador, entrar al *Panel Admin*.
2. Pulsar *Generar reporte*: se muestra el total de citas y el número de citas
   agendadas por cada especialidad.

---

## Resumen

| RF | Requerimiento | Estado |
|---|---|---|
| RF-01 | Registro e inicio de sesión | Implementado |
| RF-02 | Búsqueda de médicos | Implementado |
| RF-03 | Disponibilidad de horarios | Implementado |
| RF-04 | Agendar y cancelar citas | Implementado |
| RF-05 | Confirmación al paciente | Implementado (correo simulado) |
| RF-06 | Panel del médico | Implementado |
| RF-07 | Gestión de consultorios | Implementado |
| RF-08 | Historial de citas | Implementado |
| RF-09 | Presencial o teleconsulta | Implementado |
| RF-10 | Reportes por especialidad | Implementado |
