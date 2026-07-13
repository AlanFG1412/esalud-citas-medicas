# eSalud — Plataforma Web de Citas Médicas

Sitio web para la gestión de citas médicas en clínicas privadas. Permite a los
pacientes buscar médicos por especialidad, consultar la disponibilidad de horarios
y agendar consultas presenciales o teleconsultas; a los médicos revisar y confirmar
su agenda; y al administrador gestionar consultorios y generar reportes.

Proyecto académico de la asignatura **Desarrollo Web Integral**, Tecnologías de la
Información, **Universidad Tecnológica de Puebla**.

---

## Integrantes del equipo

| Integrante | Rol en el proyecto | Usuario de GitHub |
|---|---|---|
| Alan | Desarrollo del módulo de disponibilidad y horarios | `@usuario-alan` |
| Adrián | Desarrollo del registro de citas y tipo de consulta | `@usuario-adrian` |
| Giovanny | Confirmación de citas, validaciones e integración | `@usuario-giovanny` |

> Reemplaza los usuarios de GitHub por los reales antes de entregar.

---

## Tecnologías

| Capa | Tecnología |
|---|---|
| Estructura | HTML5 |
| Estilos | CSS3 (diseño responsivo con *media queries*) |
| Lógica | JavaScript (ES6, sin frameworks) |
| Persistencia | `localStorage` del navegador |
| Control de versiones | Git + GitHub |
| Despliegue | GitHub Pages |

El prototipo no requiere servidor ni base de datos: los datos se simulan con
arreglos y `localStorage`, lo que permite ejecutarlo abriendo el sitio en
cualquier navegador.

---

## Estructura del repositorio

```
esalud-citas-medicas/
├── index.html              # Página de inicio
├── sitemap.xml             # Mapa del sitio
├── README.md               # Este archivo
├── CONTRIBUTING.md         # Convenciones de ramas, commits y Pull Requests
├── .gitignore              # Archivos excluidos del control de versiones
│
├── css/
│   └── style.css           # Hoja de estilos única del sitio
│
├── img/
│   └── logo.svg            # Logotipo de eSalud
│
├── js/
│   ├── datos.js            # Datos de ejemplo (médicos, especialidades, horarios)
│   ├── auth.js             # Inicio de sesión, registro y manejo de sesión
│   ├── medicos.js          # Búsqueda y filtrado de médicos
│   ├── citas.js            # Módulo de agendado de citas
│   ├── historial.js        # Historial de citas del paciente
│   ├── medico.js           # Panel del médico
│   ├── admin.js            # Panel de administración y reportes
│   ├── perfil.js           # Edición del perfil de usuario
│   ├── search.js           # Buscador interno del sitio
│   └── validate.js         # Validación del formulario de contacto
│
├── pages/
│   ├── login.html          # Inicio de sesión y registro
│   ├── medicos.html        # Búsqueda de médicos
│   ├── agendar.html        # Agendado de citas
│   ├── historial.html      # Mis citas
│   ├── panel-medico.html   # Agenda del médico
│   ├── admin.html          # Panel de administración
│   ├── perfil.html         # Perfil del usuario
│   └── contacto.html       # Formulario de contacto
│
└── docs/
    ├── GUIA_GIT.md              # Comandos de Git usados en el proyecto
    ├── FLUJO_DE_TRABAJO.md      # Modelo de ramificación del equipo
    ├── MATRIZ_REQUERIMIENTOS.md # Trazabilidad RF-01 a RF-10
    └── evidencias/              # Capturas del control de versiones
```

---

## Cómo ejecutar el proyecto

### Opción 1 — Live Server (recomendada)

1. Clona el repositorio:
   ```bash
   git clone https://github.com/USUARIO/esalud-citas-medicas.git
   cd esalud-citas-medicas
   ```
2. Abre la carpeta en Visual Studio Code.
3. Instala la extensión **Live Server**.
4. Clic derecho sobre `index.html` → **Open with Live Server**.

### Opción 2 — Abrir directamente

Abre `index.html` con doble clic. Todas las funciones operan correctamente,
excepto el buscador interno del sitio (`search.js`), que necesita un servidor
local porque lee los archivos HTML con `fetch()`.

---

## Cuentas de prueba

Se crean automáticamente la primera vez que se abre el sitio. La contraseña de
las tres cuentas es `1234`.

| Rol | Correo | Contraseña |
|---|---|---|
| Paciente | `paciente@esalud.com` | `1234` |
| Médico | `medico@esalud.com` | `1234` |
| Administrador | `admin@esalud.com` | `1234` |

---

## Requerimientos funcionales implementados

| ID | Requerimiento | Implementado en |
|---|---|---|
| RF-01 | Registro e inicio de sesión de usuarios | `pages/login.html`, `js/auth.js` |
| RF-02 | Búsqueda de médicos por especialidad o nombre | `pages/medicos.html`, `js/medicos.js` |
| RF-03 | Consulta de disponibilidad de horarios | `pages/agendar.html`, `js/citas.js` |
| RF-04 | Agendar y cancelar citas | `js/citas.js`, `js/historial.js` |
| RF-05 | Confirmación de la cita al paciente | `js/citas.js` (mensaje simulado) |
| RF-06 | Panel del médico con su agenda | `pages/panel-medico.html`, `js/medico.js` |
| RF-07 | Gestión de consultorios (administrador) | `pages/admin.html`, `js/admin.js` |
| RF-08 | Historial de citas del paciente | `pages/historial.html`, `js/historial.js` |
| RF-09 | Consulta presencial o teleconsulta | `pages/agendar.html`, `js/citas.js` |
| RF-10 | Reportes de atención por especialidad | `pages/admin.html`, `js/admin.js` |

El detalle de cada requerimiento, con los pasos para reproducirlo, está en
[`docs/MATRIZ_REQUERIMIENTOS.md`](docs/MATRIZ_REQUERIMIENTOS.md).

---

## Flujo de trabajo del equipo

El equipo trabaja con tres tipos de rama:

- `main` — versión estable y desplegable. Nadie escribe directamente en ella.
- `develop` — rama de integración donde se unen las funcionalidades terminadas.
- `feature/<nombre>` — una rama por funcionalidad, creada a partir de `develop`.

Los cambios se integran mediante **Pull Requests** revisados por otro integrante.
Las convenciones completas están en [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## Licencia

Proyecto con fines académicos — Universidad Tecnológica de Puebla, 2026.
