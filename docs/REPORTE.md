# Reporte de utilidad

Revisión del 22 de diciembre de 2026 de los 13 repositorios de la carpeta Skills, más tres agregados el 24 de diciembre y uno el 30.

## Resumen

| Repositorio | Veredicto | Qué quedó aquí |
|---|---|---|
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | **Usar** | Plugin `emil`, 23 skills |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | **Usar** | Plugin `impeccable`, 1 skill con 24 comandos |
| [nutlope/hallmark](https://github.com/nutlope/hallmark) | **Usar** | Plugin `hallmark`, 1 skill |
| [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) | **Usar** | Plugin `antislop`, 6 de 7 skills |
| [morluto/rea](https://github.com/morluto/rea) | **Usar si haces ingeniería inversa** | Plugin `rea`, 1 skill |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | **Usar si investigas tendencias** | Plugin `last30days`, 1 skill |
| [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | **Usar si haces SEO** | Plugin `seo`, 25 de 30 skills |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **Adaptado** | Plugin `design-md`, 134 referencias y una skill nueva |
| [grafana/k6](https://github.com/grafana/k6) | **Adaptado** | Plugin `k6`, una skill nueva |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **Parcial** | Plugin `ui-ux-pro-max`, 1 de 7 skills |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | **Casi nada** | Plugin `taste-copywriting`, 1 skill |
| [karpathy/llm-council](https://github.com/karpathy/llm-council) | **Descartado** | Nada |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | **Parcial** | Plugin `ecc-picks`, 13 de 329 skills |
| [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | **Adaptado** | Plugin `modern-web`, 2 skills y 217 guías |
| [AgriciDaniel/claude-ads](https://github.com/AgriciDaniel/claude-ads) | **Usar si haces anuncios** | Plugin `paid-ads`, 34 skills |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | **Parcial** | Plugin `marketing-picks`, 16 de 53 skills |
| [kstost/agent-skills-muse-video-2](https://github.com/kstost/agent-skills-muse-video-2) | **Enlazado, si haces videos con IA** | Plugin `muse-video`, 7 skills que se instalan desde su repositorio |

Si solo vas a usar tres, usa `emil`, `impeccable` y `antislop`.

## Uno por uno

### emilkowalski/skills

**Es la mejor de la lista.** Son instrucciones en texto, sin scripts, hooks ni red. Cada skill hace una cosa: crear una animación, volverla interrumpible, quitar las que sobran o corregir saltos de contenido. Se copió el conjunto completo porque unas citan a otras.

### pbakaus/impeccable

**La mejor para mejorar una interfaz que ya existe.** Critica, audita, pule, ajusta tipografía y revisa accesibilidad.

- La primera vez descarga un programa desde las versiones publicadas del autor en GitHub y comprueba su huella SHA-256. Si no puede, trabaja sin él.
- Se quitaron los hooks. Corrían ese programa al iniciar la sesión, después de cada edición y al terminar cada turno.

### nutlope/hallmark

**La mejor para una página nueva desde cero.** Trae 50 temas con imagen y un verificador del resultado. No sirve para retocar un diseño existente. Pesa 6.9 MB, casi todo imágenes de los temas.

### miqdadbadjuber/anti-slop

**Buen filtro final** para que una interfaz o un texto no parezcan generados. También reproduce una captura o una página 1:1 y calcula contraste. Se dejó fuera `antislop-code`, porque pstack ya hace eso con `no-comments`.

### morluto/rea

**Seria y especializada.** Explica cómo funciona una app, un paquete o un binario, con evidencia. La skill son instrucciones, y el trabajo lo hace el paquete `rea-agents` de npm. Se tomó la variante que fija la versión 7.1.0. Úsala solo con software que tengas derecho a analizar.

### mvanhorn/last30days-skill

**Útil para saber qué se dice hoy de un tema.** Consulta Reddit, Hacker News, GitHub, Polymarket y más.

- Necesita Python 3.12 o posterior. La primera vez descarga un programa del autor y verifica su huella.
- X necesita una clave o leer las cookies de tu navegador. Las cookies solo se leen si tú lo autorizas.
- Se quitaron 14 MB de demos y un hook que leía la conversación al terminar cada turno.

### AgriciDaniel/claude-seo

**Muy completa, y la más pesada de preparar.** Cubre auditoría técnica, contenido, datos estructurados, SEO local y presencia en buscadores con IA.

- Hay que correr una vez su instalador, que crea un entorno de Python propio.
- Se dejaron fuera cinco skills que exigen cuenta o clave propia: Bing, DataForSEO, generación de imágenes, PostHog y Shopify.
- Se quitaron sus hooks, que se ejecutaban en cada lectura, edición y búsqueda. Uno era una protección: impedía que el agente abriera las credenciales guardadas en `~/.config/claude-seo`. Si guardas claves ahí, no le pidas al agente que lea esa carpeta.
- Aquí el plugin se llama `seo`, porque Claude Code no acepta nombres de plugin que empiecen por `claude-`.

### VoltAgent/awesome-design-md

**No es una skill.** Son 134 archivos `DESIGN.md` que describen el estilo de sitios conocidos. Sirven mucho, porque `impeccable`, `hallmark` y `antislop` piden justo ese archivo. Se escribió una skill que elige uno y lo adapta. Las marcas son de sus dueños, así que la skill quita nombre, logo y color exacto.

### grafana/k6

**No es una skill.** Es un programa de pruebas de carga, muy bueno, con licencia AGPL. No se copió su código. Se escribió una skill breve que enseña al agente a usarlo y a no reportar mediciones inválidas. Tienes que instalar k6 aparte.

### nextlevelbuilder/ui-ux-pro-max-skill

**Vale por su buscador local** de paletas, tipografías, reglas de UX y guías por tecnología. Las otras seis skills del repositorio son genéricas y repiten lo que ya cubren las demás. Una parte necesita APIs de pago.

### Leonxlnx/taste-skill

**No compensa.** La skill principal pesa 114 MB, instala un hook que puede retener un turno hasta 10 minutos y hace lo mismo que `hallmark` e `impeccable`. Solo se rescató la de textos de interfaz, que es corta y buena.

### karpathy/llm-council

**No es una skill.** Es una aplicación web para preguntar a varios modelos y combinar respuestas. No tiene licencia, así que no se puede redistribuir, y su autor avisa que no le dará soporte. pstack ya cubre la idea con `arena` e `interrogate`.

### affaan-m/ECC

**Buen material dentro de un sistema que compite con pstack.** Trae 329 skills, 72 agentes, comandos, reglas y 31 hooks. Su instalación completa impone otro flujo de planeación, pruebas y revisión. No lo instales junto a `poteto-mode`.

- Se tomaron 13 skills que cubren lo que ni pstack ni los demás repositorios tienen: bases de datos, APIs, despliegue, Kubernetes, Terraform, seguridad y Playwright.
- Se dejó fuera el resto: skills de flujo que chocan con pstack, guías básicas por lenguaje y temas de nicho, como aduanas, salud o criptomonedas.
- La selección se hizo por nombre, descripción y tamaño. No se leyeron las 329 a fondo. Si necesitas otra, por ejemplo de Django, Laravel o Kotlin, agrégala en `sources.json` y corre `scripts/sync.mjs`.

## Tres repositorios agregados

Revisión del 24 de diciembre de 2026. La lectura inicial fue sin ejecutar su código; las pruebas vinieron después.

### GoogleChrome/modern-web-guidance

**Flujo.** Su skill principal busca y descarga guías con `npx modern-web-guidance@latest` antes de escribir código web. La segunda, `chrome-extensions`, son instrucciones con archivos de referencia.

- Ese `npx` corre la última versión publicada, sin revisión, y tiene telemetría activa por defecto: envía a Google las búsquedas del agente y las guías que pide.
- Las guías ya están en el repositorio como texto. Se copiaron con sus enlaces apuntando a los archivos locales y se escribió una skill que las busca.
- Se pierde `legacy-scan`, que solo existe en el programa de npm.

### AgriciDaniel/claude-ads

**Flujo.** `ads` recibe el pedido y lo pasa a una skill. Alta del cliente, lectura de tus exportaciones, diagnóstico con Python, un subagente por plataforma, calificación (solo Google y Meta) y reporte. Los cambios salen como borrador. `ads-launch` y `ads-optimize` también describen cómo aplicarlos con tu aprobación, si conectas una herramienta que pueda escribir en la cuenta.

- No se encontró código que escriba en una cuenta de anuncios. Con un servidor MCP que sí escriba, el freno es solo texto.
- `ads-generate` y `ads-photoshoot` llaman APIs de imagen de pago y el código no pone tope de gasto.
- Se dejaron fuera la interfaz opcional con hooks y los scripts `install.sh` e `install.ps1`. El instalador en Python sí viene, porque es el setup. No corre solo, y sin `--deps-only` instalaría skills y agentes en `~/.claude`.

### coreyhaines31/marketingskills

**Flujo.** `product-marketing` escribe `.agents/product-marketing.md` y las demás lo leen antes de preguntar. Cada una se apoya en referencias y nombra a sus vecinas.

- Se tomaron 16 de 53: las que no repiten `seo`, no piden cuentas de pago, no envían mensajes masivos ni programan tareas solas.
- Se dejaron fuera sus 71 programas de línea de comandos y `AGENTS.md`, que pide consultar versiones en internet en cada sesión.
- Algunas skills nombran socios que pagan y productos del autor. El texto se dejó igual.

Qué se probó de estos tres, en Linux con Claude Code:

- Las 52 skills cargan junto a pstack y a los demás plugins.
- `poteto-mode` con `skillator` eligió `ads-math`, `modern-web-guidance` y `cro` para tres pedidos y los completó.
- Los cálculos de `paid-ads` corren sin instalar nada. Su setup funciona con Python 3.11, 3.12 y 3.13, y después genera PDF.

Sin probar: Cursor, la captura de una landing real, las APIs de imagen de pago y cada skill una por una.

## Un repositorio enlazado

### kstost/agent-skills-muse-video-2

Revisión del 30 de diciembre de 2026, con lectura completa de sus 7 skills, 13 archivos de referencia y un script.

**Flujo.** Investigación, brief, plan, escenas, voz, edición y revisión final. El plan queda en `plan.json` y las skills siguientes no lo cambian sin preguntar. Las escenas y la voz salen de Higgsfield.

- **No tiene licencia**, así que no se puede redistribuir. El marketplace apunta a su repositorio en el commit 601fbb9 y Claude Code lo descarga de ahí. Si el autor borra el repositorio, deja de instalarse.
- No trae hooks, servidores ni instaladores. Su único script, `captions.py`, no usa la red.
- Antes de cada gasto pide cotizar y esperar tu aprobación. Ese freno es solo texto.
- Pide permiso del dueño para clonar una voz o animar un rostro real, y prohíbe inventar testimonios, cifras o tiempos de subtítulos.
- `market-research-skill` y `content-brief-skill` tocan temas de `marketing-picks`, `last30days` y `paid-ads`. Se enlazaron porque producen los archivos que leen los pasos siguientes.
- El repositorio repite tres referencias en dos skills y trae cada skill también en ZIP. No afecta el uso.

Qué se probó, en Linux:

- Las 7 skills se instalan desde el marketplace y cargan. Suman unos 360 tokens por sesión.
- Las recetas de ffmpeg para armar bloques, unir, poner presentador, acercar, mezclar música, ajustar volumen, quemar subtítulos y pasar a 16:9 corrieron con clips sintéticos. El resultado midió 1080x1920, 30 fps y -13.6 LUFS, dentro del rango que pide `quality-gate-skill`.
- `captions.py` agrupa las palabras y se detiene si el guion no coincide con el audio.
- El plan de ejemplo cumple sus propias reglas de tiempo y palabras.

Sin probar: generar escenas, voz o presentador en Higgsfield, porque cuesta créditos, la transcripción con Whisper, y Windows.

## Qué se probó

Todo se probó en Linux con Claude Code y tu fork de pstack instalado.

| Prueba | Resultado |
|---|---|
| Instalar los 16 plugins copiados junto a pstack | Las 128 skills cargan sin errores ni nombres repetidos |
| Validador de `cursor_plugins` con los manifiestos de Cursor y de Claude | Pasa |
| `poteto-mode` con `skillator` | Eligió `emil:interrupt-ui` y corrigió el error, con comprobación en el navegador |
| `poteto-mode` sin nombrar ninguna skill | Encontró `emil:interrupt-ui` por su cuenta |
| `poteto-mode` delegando a un subagente | El subagente recibió la ruta y leyó `taste-copywriting` |
| `impeccable` sin nadie que responda | Terminó sin detenerse a preguntar |
| `antislop` sin nadie que responda | Terminó, eligió el modo y lo dijo |
| `hallmark` sin nadie que responda | Creó la landing en unos 10 minutos y pasa su verificador. La prueba se cortó a los 14 minutos, antes del informe final |
| Instalar desde GitHub | Funciona |
| `poteto-mode` con una migración de base de datos | Eligió `ecc-picks:database-migrations` y escribió los cuatro pasos sin caída. La prueba se cortó por tiempo mientras ensayaba con 40 millones de filas |
| Skills reservadas para ti | El agente no las abre y te da el comando |
| k6 contra un servidor local | Distingue bien éxito, límite superado, carga insuficiente y error de script |
| `seo` | El instalador funciona y revisa una página de prueba |
| `rea` | Encontró el endpoint de una app de prueba en JavaScript |
| `ui-ux-pro-max` y los temas de `hallmark` | Sus buscadores responden |

Sin probar:

- **Cursor.** El formato es válido, pero no se instaló ahí.
- **`last30days` con datos reales.** Arranca, pero la red de la prueba bloqueaba Reddit y Hacker News.
- **`antislop-pixel`, las 25 skills de `seo`, las 23 de `emil` y las 13 de `ecc-picks` una por una.** Se comprobó que cargan y que sus enlaces existen.
- **Binarios nativos en `rea`** y todo lo que pide claves de pago.
