# AGENTS.md — `web-portfolio`

## Memoria y notas del proyecto (segundo cerebro)

Las notas, decisiones de diseño, contenido bilingüe (ES/EN) y tareas de planificación de este
proyecto viven fuera de este repositorio, en el segundo cerebro local:

- **Vault de este proyecto:** `~/cerebro/web-portfolio/`
  - Contrato local: `~/cerebro/web-portfolio/AGENTS.md`
  - Catálogo de notas: `~/cerebro/web-portfolio/index.md`
  - Registro de actividad: `~/cerebro/web-portfolio/log.md`
  - Tareas y deuda de documentación/diseño: `~/cerebro/web-portfolio/TODO.md`
- **Contrato raíz del cerebro:** `~/cerebro/AGENTS.md` (y `~/cerebro/config.json` para el esquema YAML v3.0).

## Reglas al trabajar con el cerebro

1. **Al iniciar tareas no triviales**, consulta `~/cerebro/web-portfolio/index.md` y `TODO.md` si necesitas contexto o decisiones previas.
2. **Al tomar decisiones relevantes** de diseño, arquitectura o contenido, regístralas en `~/cerebro/web-portfolio/` siguiendo el esquema YAML v3.0 (`tipo`, `created`, etc.) y actualiza `index.md` / `log.md`.
3. **Nunca mezcles código ni secretos:** el código fuente y los assets pertenecen a este repo (`~/web-portfolio`); en `~/cerebro/` solo van notas en Markdown y **jamás** credenciales o `.env`.
4. **Sincronización:** si usas varios entornos, recuerda hacer `git pull` en `~/cerebro` antes de leer/escribir y `git push` al terminar.
