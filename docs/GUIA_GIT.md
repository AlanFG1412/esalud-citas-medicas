# Guía de comandos Git — Proyecto eSalud

Bitácora de los comandos que el equipo ejecuta durante el desarrollo. Está
ordenada en el mismo orden en que se usan: primero la configuración, luego la
creación del repositorio, después el desarrollo del módulo por ramas y al final
los comandos que sirven para generar las evidencias.

> **Importante:** cada integrante ejecuta sus propios comandos desde su
> computadora, con su propia cuenta. Git guarda el autor y la fecha de cada
> commit, y GitHub los muestra públicamente: el historial es la evidencia.

---

## 0. Configuración inicial (una sola vez por computadora)

```bash
# Verifica que Git esté instalado
git --version

# Identidad con la que se firmarán los commits
git config --global user.name "Alan"
git config --global user.email "alan@ejemplo.com"

# Rama principal llamada main por defecto
git config --global init.defaultBranch main

# Revisa la configuración guardada
git config --list
```

Cada integrante usa **su propio nombre y correo** (el mismo de su cuenta de
GitHub). Si el correo no coincide, GitHub no reconoce el commit como suyo y no
aparece en la lista de colaboradores.

---

## 1. Creación del repositorio (lo hace un solo integrante)

```bash
# Entra a la carpeta del proyecto
cd esalud-citas-medicas

# Inicializa el repositorio local
git init

# Revisa qué archivos detecta Git
git status

# Agrega todos los archivos al área de preparación (staging)
git add .

# Confirma el primer commit
git commit -m "chore: estructura inicial del proyecto eSalud"

# Conecta el repositorio local con el remoto de GitHub
git remote add origin https://github.com/USUARIO/esalud-citas-medicas.git

# Verifica el remoto configurado
git remote -v

# Sube la rama main al remoto y la deja enlazada
git push -u origin main

# Crea la rama de integración y la sube
git checkout -b develop
git push -u origin develop
```

## 2. Los demás integrantes clonan el repositorio

```bash
# Descarga una copia completa del repositorio
git clone https://github.com/USUARIO/esalud-citas-medicas.git
cd esalud-citas-medicas

# Descarga la rama develop desde el remoto
git checkout develop

# Confirma en qué rama se está trabajando
git branch
```

---

## 3. Desarrollo del módulo de agendado de citas

El módulo se repartió en tres funcionalidades, una por integrante. Cada quien
trabaja en su propia rama y no toca la rama de los demás.

| Integrante | Rama | Funcionalidad | Requerimiento |
|---|---|---|---|
| Alan | `feature/horarios-disponibles` | Generar los horarios libres del médico según la fecha | RF-03 |
| Adrián | `feature/agendar-cita` | Guardar la cita y elegir presencial o teleconsulta | RF-04, RF-09 |
| Giovanny | `feature/confirmacion-cita` | Mensaje de confirmación y validaciones | RF-05 |

### 3.1 Alan — rama `feature/horarios-disponibles`

```bash
git checkout develop
git pull origin develop

# Crea la rama de la funcionalidad y se cambia a ella
git checkout -b feature/horarios-disponibles

# ... edita js/citas.js (función generarHorarios) ...

# Revisa qué cambió antes de confirmar
git status
git diff js/citas.js

# Agrega solo el archivo modificado
git add js/citas.js
git commit -m "feat(agendar): genera los horarios disponibles del medico"

# ... edita css/style.css para marcar los horarios ocupados ...
git add css/style.css
git commit -m "style(css): marca en rojo los horarios ya ocupados"

# Sube la rama al remoto por primera vez
git push -u origin feature/horarios-disponibles
```

Después abre un **Pull Request** en GitHub de `feature/horarios-disponibles`
hacia `develop`, y asigna a Adrián como revisor.

### 3.2 Adrián — rama `feature/agendar-cita`

```bash
git checkout develop
git pull origin develop

git checkout -b feature/agendar-cita

# ... edita js/citas.js (función agendarCita) ...
git add js/citas.js
git commit -m "feat(agendar): guarda la cita seleccionada en localStorage"

# ... edita pages/agendar.html (selector de tipo de consulta) ...
git add pages/agendar.html
git commit -m "feat(agendar): agrega el tipo de consulta presencial y teleconsulta"

git push -u origin feature/agendar-cita
```

Abre un Pull Request hacia `develop` y asigna a Giovanny como revisor.

### 3.3 Giovanny — rama `feature/confirmacion-cita`

```bash
git checkout develop
git pull origin develop

git checkout -b feature/confirmacion-cita

# ... edita js/citas.js (mensaje de confirmación) ...
git add js/citas.js
git commit -m "feat(agendar): muestra el mensaje de confirmacion de la cita"

# ... edita js/citas.js (validaciones) ...
git add js/citas.js
git commit -m "fix(agendar): valida que se elija fecha y horario antes de confirmar"

git push -u origin feature/confirmacion-cita
```

Abre un Pull Request hacia `develop` y asigna a Alan como revisor.

---

## 4. Integración de los cambios

Una vez aprobados los Pull Requests, se fusionan las ramas en `develop`.

```bash
git checkout develop
git pull origin develop

# Fusiona la rama de Alan conservando el registro de la fusión
git merge --no-ff feature/horarios-disponibles

# Fusiona la rama de Adrián
git merge --no-ff feature/agendar-cita

# Fusiona la rama de Giovanny
git merge --no-ff feature/confirmacion-cita

# Sube la integración
git push origin develop
```

Se usa `--no-ff` (*no fast-forward*) a propósito: obliga a Git a crear un commit
de fusión, de modo que en el historial se ve claramente dónde empezó y terminó
cada funcionalidad. Con un *fast-forward* esa información se pierde.

### 4.1 Resolución de conflictos

Como Alan, Adrián y Giovanny modificaron `js/citas.js`, es normal que al fusionar
aparezca un conflicto:

```bash
git merge --no-ff feature/agendar-cita
# CONFLICT (content): Merge conflict in js/citas.js
# Automatic merge failed; fix conflicts and then commit the result.

# Muestra los archivos en conflicto
git status
```

Al abrir `js/citas.js` aparecen los marcadores:

```
<<<<<<< HEAD
  // versión que ya estaba en develop
=======
  // versión que llega de la rama feature/agendar-cita
>>>>>>> feature/agendar-cita
```

Se conserva el código correcto de ambas partes, se borran los marcadores y se
cierra la fusión:

```bash
git add js/citas.js
git commit -m "merge: integra el agendado de citas resolviendo conflicto en citas.js"
git push origin develop
```

Si la fusión se complica, se puede cancelar y dejar todo como estaba:

```bash
git merge --abort
```

---

## 5. Publicación de la versión estable

```bash
git checkout main
git pull origin main

# Integra todo lo probado en develop
git merge --no-ff develop

# Etiqueta la versión entregable
git tag -a v1.0.0 -m "Version 1.0.0 - modulo de agendado de citas terminado"

# Sube la rama y la etiqueta
git push origin main
git push origin v1.0.0
```

Con la rama `main` publicada se activa **GitHub Pages** desde
*Settings → Pages → Branch: main → /(root)*, y el sitio queda accesible en línea.

---

## 6. Limpieza de ramas ya fusionadas

```bash
# Borra la rama local
git branch -d feature/horarios-disponibles

# Borra la rama en el remoto
git push origin --delete feature/horarios-disponibles

# Lista todas las ramas, locales y remotas
git branch -a
```

---

## 7. Comandos para generar las evidencias

Estos comandos producen la salida que se captura para el documento.

```bash
# Historial en forma de árbol, con ramas y fusiones
git log --oneline --graph --all --decorate

# Historial detallado con autor y fecha
git log --pretty=format:"%h - %an, %ar : %s"

# Número de commits por integrante (evidencia de participación)
git shortlog -sn --all

# Commits de un integrante en específico
git log --author="Adrián" --oneline

# Quién escribió cada línea de un archivo
git blame js/citas.js

# Detalle de un commit concreto
git show a1b2c3d

# Diferencias entre dos ramas
git diff develop..main
```

---

## 8. Comandos de apoyo usados durante el desarrollo

| Comando | Para qué sirvió |
|---|---|
| `git restore js/citas.js` | Descartar cambios locales que salieron mal |
| `git restore --staged js/citas.js` | Sacar un archivo del *staging* sin perder los cambios |
| `git reset --soft HEAD~1` | Deshacer el último commit conservando los cambios |
| `git revert a1b2c3d` | Anular un commit ya subido creando otro que lo revierte |
| `git stash` | Guardar cambios sin terminar para cambiar de rama |
| `git stash pop` | Recuperar los cambios guardados |
| `git fetch origin` | Ver qué hay de nuevo en el remoto sin fusionarlo |
| `git pull origin develop` | Descargar y fusionar los cambios del remoto |

---

## 9. Errores comunes y cómo se resolvieron

| Problema | Causa | Solución aplicada |
|---|---|---|
| `rejected — non-fast-forward` al hacer `push` | El remoto tenía commits nuevos | `git pull origin develop` y volver a hacer `push` |
| Se hizo commit en `develop` por error | No se cambió de rama antes de trabajar | `git reset --soft HEAD~1`, crear la rama y volver a confirmar |
| Se subió `.DS_Store` | Faltaba el `.gitignore` | Agregar `.gitignore` y `git rm --cached .DS_Store` |
| El commit no aparece con el autor correcto | Correo mal configurado | Corregir con `git config --global user.email` |
