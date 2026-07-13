# Guía de contribución — eSalud

Convenciones que sigue el equipo para trabajar de forma ordenada sobre el
repositorio. Todos los integrantes las respetan sin excepción.

---

## 1. Ramas

| Rama | Propósito | ¿Se escribe directo en ella? |
|---|---|---|
| `main` | Versión estable, lista para desplegar | No |
| `develop` | Integración de funcionalidades terminadas | No (solo por *merge*) |
| `feature/<nombre>` | Una funcionalidad nueva | Sí, es la rama de trabajo |
| `fix/<nombre>` | Corrección de un error detectado | Sí |
| `docs/<nombre>` | Cambios solo de documentación | Sí |

### Nomenclatura de ramas

- Todo en minúsculas, palabras separadas por guiones.
- El nombre describe **qué** se hace, no quién lo hace.

```
feature/horarios-disponibles      correcto
feature/agendar-cita              correcto
fix/validacion-fecha-vacia        correcto

rama-de-alan                      incorrecto
Feature/Cosas                     incorrecto
arreglos                          incorrecto
```

---

## 2. Mensajes de commit

Se usa el formato **Conventional Commits**, en español y en tiempo presente:

```
<tipo>(<alcance>): <descripción breve en minúsculas>
```

| Tipo | Cuándo se usa |
|---|---|
| `feat` | Se agrega una funcionalidad nueva |
| `fix` | Se corrige un error |
| `docs` | Solo cambia documentación |
| `style` | Cambios de formato o CSS que no afectan la lógica |
| `refactor` | Se reorganiza código sin cambiar su comportamiento |
| `test` | Se agregan o corrigen pruebas |
| `chore` | Tareas de mantenimiento (`.gitignore`, configuración) |

### Ejemplos reales del proyecto

```
feat(agendar): genera los horarios disponibles del medico
feat(agendar): guarda la cita seleccionada en localStorage
feat(agendar): agrega el tipo de consulta presencial y teleconsulta
fix(agendar): valida que se elija una fecha antes de confirmar
docs(readme): agrega las instrucciones de instalacion
style(css): marca en rojo los horarios ya ocupados
```

### Reglas

- Una idea por commit. Si el mensaje necesita un "y", probablemente son dos commits.
- Sin punto final.
- Máximo 72 caracteres en la primera línea.
- Nunca se hace `commit` de código que no funciona.

---

## 3. Ciclo de trabajo

1. Actualizar `develop` antes de empezar:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Crear la rama de la funcionalidad:
   ```bash
   git checkout -b feature/horarios-disponibles
   ```
3. Trabajar y hacer commits pequeños y frecuentes:
   ```bash
   git add js/citas.js
   git commit -m "feat(agendar): genera los horarios disponibles del medico"
   ```
4. Subir la rama al repositorio remoto:
   ```bash
   git push -u origin feature/horarios-disponibles
   ```
5. Abrir un **Pull Request** de `feature/...` hacia `develop` en GitHub.
6. Otro integrante revisa el PR y lo aprueba.
7. Se hace *merge* y se borra la rama:
   ```bash
   git branch -d feature/horarios-disponibles
   git push origin --delete feature/horarios-disponibles
   ```

---

## 4. Pull Requests

Cada PR debe incluir:

- **Título:** el mismo formato de los commits.
- **Descripción:** qué se hizo, qué requerimiento cubre (RF-XX) y cómo probarlo.
- **Revisor asignado:** siempre un integrante distinto al autor.

Plantilla sugerida:

```markdown
## Descripción
Agrega la generación de horarios disponibles según la fecha elegida.

## Requerimiento
RF-03 — Consulta de disponibilidad de horarios.

## Cómo probarlo
1. Iniciar sesión como paciente.
2. Entrar a Médicos y elegir "Ver disponibilidad y agendar".
3. Seleccionar una fecha: deben aparecer los horarios de 08:00 a 20:00.
4. Los horarios ya ocupados aparecen tachados.

## Capturas
(imagen del resultado)
```

Un PR **no se fusiona** hasta que un compañero lo aprueba. Nadie aprueba su
propio PR.

---

## 5. Conflictos

Si al fusionar aparece un conflicto:

1. `git status` muestra los archivos en conflicto.
2. Abrir el archivo y buscar los marcadores `<<<<<<<`, `=======`, `>>>>>>>`.
3. Conservar el código correcto de ambas partes y borrar los marcadores.
4. Marcar el conflicto como resuelto y cerrar la fusión:
   ```bash
   git add pages/agendar.html
   git commit
   ```

Si la fusión se complica, se puede cancelar con `git merge --abort` y volver a
intentarla.

**Para reducir conflictos:** avisar en el chat del equipo qué archivo se está
tocando, hacer `git pull` seguido antes de trabajar y mantener las ramas cortas.
