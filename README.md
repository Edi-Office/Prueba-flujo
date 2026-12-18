# Catálogo demo

Proyecto de **demostración** para mostrar un flujo de trabajo completo en GitHub:
issues y tablero en **GitHub Projects**, integración continua con **GitHub Actions**,
revisión automática de código y despliegue con aprobación a **GitHub Pages**.

> Todos los productos, precios y datos de este repositorio son **ficticios**.

## Qué está automatizado

| Automatización                      | Archivo                                   | Cuándo corre                        |
| ----------------------------------- | ----------------------------------------- | ----------------------------------- |
| Lint, pruebas y build               | `.github/workflows/ci.yml`                | Cada PR y cada push a `main`        |
| Análisis de seguridad (CodeQL)      | `.github/workflows/codeql.yml`            | Cada PR, push a `main` y cada lunes |
| Revisión de dependencias            | `.github/workflows/dependency-review.yml` | Cada PR                             |
| Etiquetado de PRs                   | `.github/workflows/labeler.yml`           | Cada PR                             |
| Despliegue a Pages (con aprobación) | `.github/workflows/deploy.yml`            | Cada merge a `main`                 |
| Avisos del despliegue en Teams      | `.github/actions/aviso-teams/`            | Durante cada despliegue             |
| Avisos de PR en Teams               | `.github/workflows/avisos-pr.yml`         | PR nuevo y checks fallidos en PRs   |
| Actualización de dependencias       | `.github/dependabot.yml`                  | Cada lunes                          |

Los avisos a Teams se activan solo si existe el secreto `TEAMS_WEBHOOK_URL` (la URL de un flujo
"Enviar alertas de webhook a un chat" de la app Workflows de Teams). Sin él, se omiten.

## Desarrollo local

```bash
nvm use              # Node 24 (versión del archivo .nvmrc)
npm ci
npm start            # http://localhost:4200
npm run test:ci      # pruebas unitarias
npm run lint         # ESLint (reglas de Angular y de seguridad)
npm run format:check # formato con Prettier
```
