# Flujo de trabajo del equipo — eSalud

## Modelo elegido: GitHub Flow con rama de integración

El equipo trabaja con tres niveles de ramas:

```
main ──────●───────────────────────────────────────●──────  (versión estable, v1.0.0)
            \                                     /
develop ─────●──────●──────────●──────────●──────●────────  (integración)
              \      \          \         /
               \      \          \       /
feature/horarios-disponibles ─────●─────/                   (Alan · RF-03)
        \                              /
feature/agendar-cita ────────●────────/                     (Adrián · RF-04, RF-09)
          \                           /
feature/confirmacion-cita ────●──────/                      (Giovanny · RF-05)
```

| Rama | Quién escribe en ella | Cómo recibe cambios |
|---|---|---|
| `main` | Nadie directamente | Solo por *merge* de `develop`, ya probado |
| `develop` | Nadie directamente | Solo por *merge* de ramas `feature/*` vía Pull Request |
| `feature/*` | Su autor | Commits directos |

---

## Justificación del modelo

Se evaluaron tres opciones antes de decidir:

| Modelo | Ventaja | Por qué se descartó / eligió |
|---|---|---|
| **Trabajo directo en `main`** | Simple, sin ramas | **Descartado.** Con tres personas editando `js/citas.js` al mismo tiempo, cualquier error roto queda publicado de inmediato y no hay revisión previa. |
| **Git Flow completo** (`main`, `develop`, `feature`, `release`, `hotfix`) | Muy robusto para productos con versiones en paralelo | **Descartado.** Las ramas `release` y `hotfix` no aportan nada a un proyecto escolar de un solo entregable; agregan pasos que nadie usaría. |
| **GitHub Flow + rama `develop`** | Ramas cortas, revisión por Pull Request, `main` siempre desplegable | **Elegido.** Es el punto medio: se protege `main` (que es la rama que publica GitHub Pages), se revisa el código entre compañeros y se mantiene un historial legible. |

La decisión clave fue **proteger `main`**: como el sitio se despliega
automáticamente desde esa rama con GitHub Pages, cualquier commit defectuoso
ahí rompería la versión pública del proyecto. La rama `develop` funciona como
filtro: ahí se integra y se prueba todo antes de publicar.

---

## Reglas acordadas

1. **Una rama por funcionalidad.** Nunca se mezclan dos requerimientos en la
   misma rama.
2. **Nadie aprueba su propio Pull Request.** El revisor siempre es otro
   integrante.
3. **Antes de empezar a trabajar** siempre se hace `git pull origin develop`,
   para partir de la versión más reciente y reducir conflictos.
4. **Los merges hacia `develop` se hacen con `--no-ff`**, para que el historial
   muestre dónde empezó y terminó cada funcionalidad.
5. **Las ramas fusionadas se borran**, para que la lista de ramas refleje solo
   el trabajo en curso.
6. **Los avisos en el chat del equipo** indican qué archivo está tocando cada
   quien, ya que los tres modifican `js/citas.js`.

---

## Rotación de revisores

Se estableció una rotación para que todos revisen y todos sean revisados:

| Autor del Pull Request | Revisor asignado |
|---|---|
| Alan | Adrián |
| Adrián | Giovanny |
| Giovanny | Alan |

Esto garantiza que ningún cambio entre a `develop` sin que al menos otra persona
lo haya leído, y deja evidencia de la participación de los tres integrantes en
la pestaña *Pull requests* del repositorio.
