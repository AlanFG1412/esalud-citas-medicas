# Evidencias del control de versiones

Capturas que respaldan el uso de Git y GitHub durante el desarrollo del módulo
de agendado de citas. Cada captura se guarda en esta carpeta con el nombre
indicado y se inserta en el documento del Producto 02.

---

## Capturas de la terminal

| # | Archivo | Qué debe mostrar | Comando que la genera |
|---|---|---|---|
| 1 | `01-git-config.png` | Identidad configurada de cada integrante | `git config --list` |
| 2 | `02-git-init.png` | Repositorio local inicializado | `git init` |
| 3 | `03-git-add-commit.png` | Archivos preparados y primer commit | `git status` + `git add .` + `git commit -m "..."` |
| 4 | `04-git-remote-push.png` | Repositorio remoto conectado y rama subida | `git remote -v` + `git push -u origin main` |
| 5 | `05-git-clone.png` | Clonación del repositorio por otro integrante | `git clone https://github.com/...` |
| 6 | `06-git-branch.png` | Ramas creadas y rama activa | `git branch -a` |
| 7 | `07-git-checkout.png` | Cambio a la rama de la funcionalidad | `git checkout -b feature/horarios-disponibles` |
| 8 | `08-git-diff.png` | Cambios hechos antes de confirmar | `git diff js/citas.js` |
| 9 | `09-git-pull.png` | Descarga de cambios del remoto | `git pull origin develop` |
| 10 | `10-git-merge.png` | Fusión de una rama con `--no-ff` | `git merge --no-ff feature/agendar-cita` |
| 11 | `11-conflicto.png` | Conflicto detectado y marcadores en el archivo | `git status` tras el conflicto |
| 12 | `12-conflicto-resuelto.png` | Conflicto resuelto y fusión cerrada | `git add` + `git commit` |
| 13 | `13-git-log-graph.png` | Historial completo con ramas y fusiones | `git log --oneline --graph --all --decorate` |
| 14 | `14-git-shortlog.png` | Commits por integrante | `git shortlog -sn --all` |
| 15 | `15-git-tag.png` | Etiqueta de la versión entregable | `git tag -a v1.0.0 -m "..."` |

---

## Capturas de GitHub (interfaz web)

| # | Archivo | Qué debe mostrar | Dónde se obtiene |
|---|---|---|---|
| 16 | `16-repo-github.png` | Página principal del repositorio con el README | Portada del repositorio |
| 17 | `17-ramas-github.png` | Lista de ramas creadas | Pestaña *Branches* |
| 18 | `18-pull-request.png` | Pull Request abierto con revisor asignado | Pestaña *Pull requests* |
| 19 | `19-pr-revision.png` | Comentario de revisión y aprobación del PR | Dentro del Pull Request |
| 20 | `20-pr-merge.png` | Pull Request fusionado | Dentro del Pull Request |
| 21 | `21-commits-historial.png` | Historial de commits con autores y fechas | Pestaña *Commits* |
| 22 | `22-contributors.png` | Participación de los tres integrantes | *Insights → Contributors* |
| 23 | `23-network.png` | Gráfico de ramas y fusiones | *Insights → Network* |
| 24 | `24-github-pages.png` | Sitio publicado y funcionando | *Settings → Pages* y el sitio en línea |

---

## Recomendaciones para las capturas

- La terminal debe mostrar el **prompt con el nombre de la carpeta y la rama**,
  para que se vea el contexto del comando.
- No recortar la salida: se debe leer el comando completo y su resultado.
- En las capturas de GitHub debe verse el **nombre de usuario y la fecha**, ya que
  eso es lo que demuestra la participación de cada integrante.
- Cada integrante toma las capturas de **sus propios** comandos, desde su equipo.
