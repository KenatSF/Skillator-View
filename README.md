# Skillator-View

Skills para agentes extraídas de repositorios públicos, listas para usarse junto a pstack y su `poteto-mode`. Son 128 skills en 16 plugins, para Claude Code y para Cursor.

- [Guía de uso](docs/GUIA.md): cuándo usar cada skill y qué escribir.
- [Reporte](docs/REPORTE.md): qué tan útil es cada repositorio revisado y qué se tomó de él.

## Instalar en Claude Code

```
/plugin marketplace add KenatSF/Skillator-View
/plugin install skillator@skillator-view
/plugin install emil@skillator-view
/plugin install impeccable@skillator-view
```

Mientras `main` no tenga estos archivos, agrega el marketplace por rama:

```
/plugin marketplace add https://github.com/KenatSF/Skillator-View.git#claude/dazzling-knuth-0rzgzc
```

`skillator` es el enrutador y conviene instalarlo siempre. Del resto, instala solo lo que uses. La [guía](docs/GUIA.md#qué-instalar) propone combinaciones.

## Instalar en Cursor

Clona el repositorio y enlaza cada plugin en la carpeta local de Cursor. Después reinicia Cursor.

```bash
git clone https://github.com/KenatSF/Skillator-View ~/Skillator-View
```

```bash
mkdir -p ~/.cursor/plugins/local && for p in skillator emil; do ln -s ~/Skillator-View/plugins/$p ~/.cursor/plugins/local/$p; done
```

Si no aparecen, revisa que la configuración de tu equipo permita plugins locales.

## Actualizar las skills

`sources.json` fija el commit exacto de cada repositorio original. No edites a mano los archivos copiados, porque el script los reemplaza.

```bash
node scripts/sync.mjs --latest emil
```

```bash
node scripts/validate.mjs
```

El primer comando trae la última versión de un plugin. El segundo revisa manifiestos, enlaces, el enrutador y que la guía cubra todas las skills. Lee el diff antes de guardar el cambio: son instrucciones de terceros que tu agente va a obedecer.

## Licencias

Cada plugin conserva la licencia de su autor en `LICENSE` y su origen en `UPSTREAM.json`. Todos son MIT, salvo `impeccable`, que es Apache-2.0, los prompts de `seo-flow`, que son CC BY 4.0, y `modern-web`, que es Apache-2.0 con guías CC BY 4.0 (ver su `NOTICE.md`). `skillator`, `k6` y los `SKILL.md` de `design-md` y `modern-web-guidance` se escribieron para este repositorio.
