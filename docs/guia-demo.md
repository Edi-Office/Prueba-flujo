# Guía de la demo: flujo completo en GitHub

Repositorio de demostración con **datos 100% ficticios**. Muestra cómo un cambio viaja
del tablero al código, pasa por revisiones automáticas y llega a producción con aprobación.

## Enlaces

| Qué                    | Dónde                                               |
| ---------------------- | --------------------------------------------------- |
| Repositorio            | https://github.com/Edi-Office/Prueba-flujo          |
| Tablero (Projects)     | https://github.com/users/Edi-Office/projects/3      |
| Ejecuciones de Actions | https://github.com/Edi-Office/Prueba-flujo/actions  |
| Hallazgos de seguridad | https://github.com/Edi-Office/Prueba-flujo/security |
| App publicada          | https://edi-office.github.io/Prueba-flujo/          |

## Qué está configurado

**En el repositorio**

- **CI** (`ci.yml`): formato, pruebas unitarias y build en cada PR.
- **CodeQL** (`codeql.yml`): análisis de seguridad que comenta en la línea exacta del PR.
- **Revisión de dependencias** (`dependency-review.yml`): bloquea librerías con vulnerabilidades.
- **Etiquetado automático** (`labeler.yml`): etiqueta cada PR según los archivos que toca.
- **Despliegue** (`deploy.yml`): publica en GitHub Pages al hacer merge, **después de una aprobación**.
- **Dependabot**: PRs semanales para actualizar dependencias y alertas de seguridad.
- **Secret scanning con push protection**: bloquea un push que contenga llaves o tokens.
- **Protección de `main`** (ruleset «Proteger main»): todo entra por PR, con los checks en verde,
  conversaciones resueltas y sin hallazgos de seguridad altos o críticos.
- **Plantillas** de issue (Tarea y Bug) y de PR.

**En el tablero**

- Columnas: Pendiente → Por hacer → En progreso → Bloqueado → En revisión → Hecho.
- Campos: Priority (P0 alta, P1 media, P2 baja), Size (XS a XL), Start date y Target date.
- Automatizaciones: al cerrar un issue o hacer merge de un PR, la tarjeta pasa a **Hecho**.
- 13 issues de ejemplo en distintos estados para tener datos en las gráficas.

## Guion de la demo (unos 15 minutos)

### 1. El tablero (2 min)

Abre el tablero y muestra las columnas, las prioridades y la tarjeta en **Bloqueado**.
Mensaje clave: de un vistazo se ve qué avanza, qué está detenido y quién tiene qué.

### 2. GitHub detiene código inseguro (4 min)

Abre el PR **#15 «[DEMO · NO HACER MERGE] Mostrar precio con descuento»**.

1. Pestaña **Conversation**: el bot `github-advanced-security` comentó **«Code injection»** en la
   línea del `eval()`, con la explicación y el enlace al detalle.
2. Más abajo, el comentario de **Dependency Review** señala que `lodash@4.17.15` tiene vulnerabilidades.
3. Al final del PR: los checks en rojo y el botón de merge **bloqueado** por el ruleset.
4. Pestaña **Security**: el hallazgo queda registrado con su severidad (**crítica**).

Mensaje clave: nadie tuvo que revisar a mano para encontrarlo, y no hay forma de que llegue a `main`.

### 3. Un cambio limpio, de punta a punta (7 min)

Usa el issue **#7 «Filtro por categoría en el catálogo»** (columna _Por hacer_).

1. En el issue, asígnatelo y, en el panel derecho **Development → Create a branch**, crea la rama.
   Mueve la tarjeta a **En progreso**.
2. En la rama, presiona la tecla **`.`** para abrir el editor web (github.dev) y haz el cambio.
3. Abre el PR con **`Closes #7`** en la descripción (la plantilla ya lo trae).
4. Muestra cómo corren solos: **CI**, **CodeQL**, **Revisión de dependencias** y el **etiquetado**.
5. Con todo en verde, haz **Squash and merge**.
6. Regresa al tablero: el issue #7 se cerró solo y la tarjeta está en **Hecho**.
7. Ve a **Actions → Despliegue**: está **esperando aprobación**. Clic en **Review deployments →
   Approve and deploy**.
8. Abre la app publicada y muestra el cambio en vivo.

### 4. Dependabot y una actualización que se detiene (1 min)

Abre el PR **#1** de Dependabot (TypeScript 7). El CI falló porque Angular aún no es compatible con
esa versión. Mensaje clave: las actualizaciones automáticas no rompen nada porque pasan por las
mismas revisiones que el código del equipo.

### 5. Gráficas del avance (1 min)

Abre **Insights** en el tablero (ver la sección siguiente).

## Gráficas en Insights (configurar una sola vez)

En el tablero, botón **Insights** (icono de gráfica) → **New chart**. Para cada gráfica, en
**Configure** elige el tipo y los ejes:

| Gráfica                      | Layout                   | X-axis   | Group by | Y-axis         |
| ---------------------------- | ------------------------ | -------- | -------- | -------------- |
| Avance por estado            | Bar                      | Status   | –        | Count of items |
| Trabajo por prioridad        | Stacked column           | Priority | Status   | Count of items |
| Tamaño del trabajo pendiente | Stacked bar              | Size     | Status   | Count of items |
| Avance en el tiempo          | Stacked area (histórica) | Time     | Status   | Count of items |

Filtro útil para todas: `is:issue`, para no contar los PRs.

## Ajustes pendientes en la web

GitHub no permite configurarlos por API:

1. **Workflows → Auto-add to project**: filtro `is:issue is:open` y repositorio _Prueba-flujo_,
   para que solo entren issues y no PRs.
2. **Workflows → Pull request linked to issue**: estado **En revisión**, para que la tarjeta se mueva
   sola al abrir el PR.
3. **Workflows → Auto-archive items**: activarlo con `is:closed updated:<@today-14d`.
4. **Vistas**: renombrar o crear «Tablero», «Por persona» (Board agrupado por Assignees) y
   «Fechas» (Roadmap con Start date y Target date).

## Después de la demo

- Cierra el PR #15 sin hacer merge y borra su rama.
- Si quieres repetir la demo, reabre el issue #7 y regresa su tarjeta a _Por hacer_.
