# Skillator-View

Skills para agentes extraídas de repositorios públicos, listas para usarse junto a pstack y su `poteto-mode`. Son 135 skills en 17 plugins para Claude Code. En Cursor son 128 en 16, porque `muse-video` solo se instala en Claude Code.

- [Guía de uso](docs/GUIA.md): qué skill sirve para cada cosa y qué escribir.
- [Reporte](docs/REPORTE.md): qué tan útil es cada repositorio revisado y qué se tomó de él.

## Empezar en Claude Code

**1. Instala lo básico.** Corre esto en tu terminal, fuera de Claude Code:

```bash
claude plugin marketplace add cursor/plugins
claude plugin install pstack@cursor-plugins
claude plugin marketplace add KenatSF/Skillator-View
claude plugin install skillator@skillator-view
claude plugin install impeccable@skillator-view
```

`pstack` trae `poteto-mode`, que organiza el trabajo. `skillator` elige la skill adecuada. `impeccable` es un ejemplo para mejorar interfaces: cámbialo por [los plugins de tu tipo de trabajo](docs/GUIA.md#qué-instalar). Si ya tienes pstack, aunque sea de un fork, omite las dos primeras líneas.

**2. Carga los plugins.** Abre una sesión nueva. Si ya tenías una abierta, escribe `/reload-plugins`.

**3. Comprueba que están.** Escribe `/skillator` y debe aparecer `/skillator:skillator` en el menú. También puedes correr `claude plugin list` en la terminal.

**4. Pide algo.** Pon el comando al principio del mensaje:

```
/pstack:poteto-mode Usa skillator. Pule la pantalla de ajustes.
```

¿No quieres usar pstack? Escribe solo "Usa skillator. Pule la pantalla de ajustes."

Si prefieres instalar desde una sesión, usa `/plugin install skillator@skillator-view` y envía cada comando en un mensaje aparte.

### En la nube (claude.ai/code)

Los plugins que instalas en tu computadora no llegan a las sesiones en la nube. Agrega el marketplace `KenatSF/Skillator-View` en [claude.ai/customize/plugins](https://claude.ai/customize/plugins), activa los que quieras y abre una sesión nueva.

### Actualizar o quitar un plugin

| Para | En la terminal |
|---|---|
| Traer la última versión | `claude plugin marketplace update skillator-view` y luego `claude plugin update emil@skillator-view` |
| Apagarlo sin borrarlo | `claude plugin disable emil@skillator-view` |
| Volver a encenderlo | `claude plugin enable emil@skillator-view` |
| Quitarlo | `claude plugin uninstall emil@skillator-view` |

Después abre una sesión nueva o escribe `/reload-plugins`. Para que se actualicen solos, escribe `/plugin`, abre **Marketplaces**, elige `skillator-view` y activa la actualización automática.

## Empezar en Cursor

La instalación en Cursor no se ha probado. Clona el repositorio:

```bash
git clone https://github.com/KenatSF/Skillator-View ~/Skillator-View
```

Enlaza los plugins que quieras. Cambia la lista después de `in` y vuelve a correrlo cuando quieras agregar otros:

```bash
mkdir -p ~/.cursor/plugins/local && for p in skillator impeccable; do ln -sfn ~/Skillator-View/plugins/$p ~/.cursor/plugins/local/$p; done
```

Reinicia Cursor. Si no aparecen, revisa que la configuración de tu equipo permita plugins locales. Para actualizar, corre `git -C ~/Skillator-View pull` y reinicia. Para usar `poteto-mode`, instala también pstack con `/add-plugin pstack`.

En Cursor los nombres van sin prefijo: `/poteto-mode`, no `/pstack:poteto-mode`.

## Mantener este repositorio

Esto es para quien edita la colección, no para usarla.

`sources.json` fija el commit exacto de cada repositorio original. No edites a mano los archivos copiados, porque el script los reemplaza.

```bash
node scripts/sync.mjs --latest emil
```

```bash
node scripts/validate.mjs
```

El primer comando trae la última versión de un plugin. El segundo revisa manifiestos, enlaces, el enrutador y que la guía cubra cada skill, cada comando de instalación, la preparación y los plugins de cada receta. `muse-video` está en la lista `linked` de `sources.json`. De él solo se guarda el commit, porque su autor no publicó una licencia y copiarlo aquí sería redistribuirlo. `--latest muse-video` mueve ese commit. Lee sus cambios en GitHub antes de aceptarlo, porque el diff de aquí no los muestra.

Lee el diff antes de guardar el cambio: son instrucciones de terceros que tu agente va a obedecer.

## Licencias

Cada plugin copiado conserva la licencia de su autor en `LICENSE` y su origen en `UPSTREAM.json`. `muse-video` no tiene licencia, no se copia y se instala desde [el repositorio de su autor](https://github.com/kstost/agent-skills-muse-video-2). Los demás son MIT, salvo `impeccable`, que es Apache-2.0, los prompts de `seo-flow`, que son CC BY 4.0, y `modern-web`, que es Apache-2.0 con guías CC BY 4.0 (ver su `NOTICE.md`). `skillator`, `k6` y los `SKILL.md` de `design-md` y `modern-web-guidance` se escribieron para este repositorio.
