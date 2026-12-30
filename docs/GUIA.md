# Guía de uso con poteto-mode

¿Aún no instalaste nada? Empieza por el [README](../README.md#empezar-en-claude-code).

- [Quiero...](#quiero): de lo que necesitas a lo que escribes.
- [Cómo escribir el pedido](#cómo-escribir-el-pedido)
- [Qué instalar](#qué-instalar), con el comando de cada plugin.
- [Preparación, una sola vez](#preparación-una-sola-vez)
- [Skill por skill](#skill-por-skill): las 135, por plugin.
- [Recetas](#recetas) de varios pasos.
- [Si algo no funciona](#si-algo-no-funciona)

Los ejemplos usan la sintaxis de Claude Code. En Cursor escribe `/poteto-mode` en lugar de `/pstack:poteto-mode`, y usa el nombre de la skill sin el prefijo del plugin: `animate`, no `emil:animate`.

## Quiero...

Busca tu caso, [instala el plugin](#qué-instalar) si te falta, haz lo que diga "Antes" y copia el pedido. Si no está aquí, escribe "Usa skillator" y describe lo que quieres.

| Quiero | Plugin | Antes, una sola vez | Escribe |
|---|---|---|---|
| Mejorar una pantalla que ya existe | `impeccable` | Internet la primera vez | "Usa impeccable para pulir la página de precios" |
| Crear una landing desde cero | `hallmark` | Node | "Usa hallmark. Landing para una app de facturas. Adelante, sin preguntas" |
| Darle a mi proyecto el estilo de un sitio conocido | `design-md` | Nada | "Usa design-md. Quiero algo cercano a Linear" |
| Que no parezca hecho por IA | `antislop` | Python 3, si quieres medir contraste | "Usa antislop en modo after con la portada" y luego aprueba los números que quieras corregir |
| Agregar una animación | `emil` | Nada | "Usa emil:animate. Anima la entrada del menú" |
| Escribir botones y mensajes de error | `taste-copywriting` | Nada | "Usa taste-copywriting y reescribe los mensajes de error" |
| Escribir una página de venta | `marketing-picks` | Nada | "Usa marketing-picks:copywriting y escribe la portada" |
| Convertir más visitas | `marketing-picks` | Nada | "Usa marketing-picks:cro en la página de precios. Solo reporte" |
| Hacer un video corto con IA | `muse-video` | Conectar Higgsfield, que cobra por generar | "Usa muse-video:video-plan-skill. Video de 30 segundos sobre café en casa" |
| Editar un video que ya grabé | `muse-video` | ffmpeg y la fuente Montserrat | "Usa muse-video:auto-edit-skill. Quita los silencios de toma.mp4 y ponle subtítulos" |
| Aparecer mejor en Google | `seo` | Python 3.11 a 3.14. Pide: "Corre el setup de seo:seo" | "Usa seo:seo-page con example.com/precios" |
| Revisar mis anuncios | `paid-ads` | Nada | "Usa paid-ads:ads-audit con estos CSV de Google y Meta" |
| Saber qué se dice hoy de un tema | `last30days` | Python 3.12 o posterior. Envía `/last30days:last30days` solo, para elegir las fuentes | "Usa last30days sobre Bun en producción" |
| Acelerar una consulta a la base de datos | `ecc-picks` | Nada | "Usa ecc-picks:postgres-patterns. Esta consulta tarda 4 segundos" |
| Revisar la seguridad de mi código | `ecc-picks` | Nada | "Usa ecc-picks:security-review en el endpoint de subida" |
| Saber cuánta carga aguanta mi API | `k6` | [Instala k6](https://grafana.com/docs/k6/latest/set-up/install-k6/) | "Usa k6. ¿Aguanta /api/items 200 peticiones por segundo en staging?" |
| Hacer una extensión de Chrome | `modern-web` | Nada | "Usa modern-web:chrome-extensions. Una extensión que guarde la pestaña actual" |
| Entender una app sin tener su código | `rea` | Node | "Usa rea:reverse-engineer-anything y dime qué endpoints llama nuestra app en ./dist" |

## Cómo escribir el pedido

Un buen pedido dice qué skill usar, sobre qué trabajar y dónde parar:

```
/pstack:poteto-mode Usa impeccable. Pule la página de precios. Solo reporte, no edites.
```

- **El comando con `/` va al principio del mensaje.** Así se ejecuta directamente. A mitad de una frase solo cuenta como permiso para que el agente lo use, y puede que no lo haga.
- **Un comando por mensaje.** Si necesitas dos, envía el segundo cuando termine el primero.
- **Algunos comandos solo los inicias tú.** Es el caso de `/pstack:poteto-mode` y de [cinco de `emil`](#emil-movimiento-y-detalle). Si le pides al agente que los abra por ti, puede quedar bloqueado.
- **Las demás skills se piden con palabras.** Escribe el plugin y la skill, como en "Usa emil:animate". Un nombre suelto, como "launch", puede leerse como una palabra normal. Si la skill se llama igual que su plugin, basta un nombre: "Usa impeccable". También puedes escribir `/emil:animate` al principio.
- **Di "solo reporte"** si no quieres cambios todavía.

`poteto-mode` es opcional. Conviene para cambios de código que quieras verificados. Para una duda rápida, escribe el pedido sin él.

## Cómo se combinan

`poteto-mode` decide cómo se trabaja: qué playbook sigue, qué delega, cómo verifica y cómo abre el PR. Estas skills aportan el conocimiento de cada tema. La skill `skillator` las conecta: elige una, le dice al agente cómo cargarla, cómo pasarla a un subagente y qué hacer cuando una skill quiere preguntarte algo.

La forma más simple de usar todo:

```
/pstack:poteto-mode Usa skillator. Pule la pantalla de ajustes.
```

Si ya sabes cuál quieres, nómbrala:

```
/pstack:poteto-mode Usa emil:interrupt-ui. El panel salta si lo cierro mientras se abre.
```

Si no nombras ninguna, el agente puede encontrarla por su descripción. Nombrarla es más seguro.

### Reglas que conviene conocer

- **Una skill principal por pantalla.** `impeccable` y `hallmark` dan órdenes opuestas sobre diseño. No las juntes.
- **Si chocan, mandas tú, luego poteto-mode y luego la skill.**
- **pstack conserva lo suyo:** `no-comments` para comentarios, `unslop` para prosa, `technical-writing` para documentación y `arena` o `interrogate` para comparar modelos.
- **Si te vas y no puedes responder, dilo** ("no me esperes"). El agente toma valores razonables y te dice cuáles.

## Qué instalar

Cada plugin activo añade sus descripciones a todas tus sesiones. Los 17 juntos suman unos 12 000 tokens por sesión, así que instala solo los de tu trabajo. Corre los comandos en la terminal, después de [agregar el marketplace](../README.md#empezar-en-claude-code).

**Siempre**

```bash
claude plugin install skillator@skillator-view
```

**Interfaz de una app**

```bash
claude plugin install emil@skillator-view
claude plugin install impeccable@skillator-view
claude plugin install antislop@skillator-view
```

**Landing o sitio nuevo**

```bash
claude plugin install hallmark@skillator-view
claude plugin install design-md@skillator-view
claude plugin install taste-copywriting@skillator-view
```

**Backend, infraestructura y seguridad**, con pruebas de carga

```bash
claude plugin install ecc-picks@skillator-view
claude plugin install k6@skillator-view
```

**Marketing, SEO y anuncios**

```bash
claude plugin install marketing-picks@skillator-view
claude plugin install seo@skillator-view
claude plugin install paid-ads@skillator-view
```

**Videos cortos con IA**, solo en Claude Code

```bash
claude plugin install muse-video@skillator-view
```

**HTML, CSS y APIs del navegador, o una extensión de Chrome**

```bash
claude plugin install modern-web@skillator-view
```

**Investigación**

```bash
claude plugin install last30days@skillator-view
claude plugin install rea@skillator-view
```

**Consultas rápidas de diseño**

```bash
claude plugin install ui-ux-pro-max@skillator-view
```

Para tenerlo solo en un proyecto, entra en su carpeta y agrega `--scope project`. Se guarda en `.claude/settings.json`, que puedes compartir con tu equipo. Cada persona corre el mismo comando una vez en su copia.

Los que más ocupan son `seo` (unos 2950 tokens por sesión), `emil` (2690), `paid-ads` (1650), `marketing-picks` (1550) y `ecc-picks` (1060). Los demás no pasan de 360. Son estimaciones de `claude plugin details <plugin>` en la versión 2.1.358. Si dejas de usar uno, apágalo con `claude plugin disable`.

## Preparación, una sola vez

| Plugin | Qué necesita |
|---|---|
| `emil`, `taste-copywriting`, `design-md`, `ecc-picks`, `modern-web`, `skillator` | Nada |
| `marketing-picks` | Nada. Node 18 o posterior solo para el contador de `cro` |
| `paid-ads` | Nada para las guías y los cálculos (Python 3.11 o posterior). Para leer páginas, generar imágenes o hacer PDF, ver [paid-ads](#paid-ads-anuncios-pagados) |
| `muse-video` | Higgsfield conectado para generar escenas y voz. Cobra créditos. Para editar y revisar, ffmpeg, Python 3 y la fuente Montserrat |
| `ui-ux-pro-max` | Python 3 |
| `antislop` | Python 3 para medir contraste. `antislop-pixel` necesita además su `requirements.txt`, Chromium de Playwright y ffmpeg |
| `hallmark` | Node. Para revisar la página ya dibujada, `puppeteer-core` y Chrome |
| `impeccable` | Internet la primera vez |
| `k6` | [Instalar k6](https://grafana.com/docs/k6/latest/set-up/install-k6/) |
| `rea` | Node. Para binarios nativos, Ghidra, Hopper o IDA, y `npx rea-agents setup` |
| `last30days` | Python 3.12 o posterior. Corre `/last30days:last30days` una vez sin poteto-mode para elegir las fuentes |
| `seo` | Python 3.11 a 3.14. Pídele al agente: "Corre el setup de seo:seo" |

Para que `antislop` no pregunte su modo en cada sesión:

```bash
mkdir -p ~/.config/antislop && echo '{"mode":"during"}' > ~/.config/antislop/settings.json
```

## Skill por skill

En los ejemplos se omite `/pstack:poteto-mode`. Agrégalo al inicio cuando quieras su forma de trabajo, salvo en los que ya empiezan con `/`.

### skillator

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `skillator:skillator` | Cuando no sabes cuál toca | "Usa skillator. Revisa por qué esta página se siente barata" |

### emil: movimiento y detalle

Playbooks de pstack donde encaja: Feature, Bug fix, Prototype y Perf issue.

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `emil:animate` | Crear una animación web | "Usa emil:animate. Anima la entrada del menú de usuario" |
| `emil:animate-expo` | Lo mismo en React Native | "Usa emil:animate-expo. Anima la hoja de filtros" |
| `emil:choreograph` | Varios elementos se mueven juntos | "Usa emil:choreograph. Ordena la entrada del modal y su contenido" |
| `emil:interrupt-ui` | Una animación salta o ignora clics | "Usa emil:interrupt-ui. El panel salta si lo cierro rápido" |
| `emil:gestures` | Arrastrar, deslizar, hojas inferiores | "Usa emil:gestures. Haz que el cajón siga el dedo" |
| `emil:animation-performance` | La animación va a tirones | "Usa emil:animation-performance. La lista se traba en móvil" |
| `emil:fix-layout-shift` | El contenido brinca al cargar | "Usa emil:fix-layout-shift en la página de producto" |
| `emil:remove-animations` | Hay demasiado movimiento | "Usa emil:remove-animations en el panel de administración" |
| `emil:find-animation-opportunities` | Saber dónde falta movimiento. Solo propone | "Usa emil:find-animation-opportunities en el flujo de pago" |
| `emil:improve-animations` | Auditar todo el movimiento. Solo planea | "Usa emil:improve-animations y dame el plan por prioridad" |
| `emil:review-animations` | Revisar el movimiento de un diff | `/emil:review-animations revisa mis cambios` |
| `emil:emil-design-eng` | Criterio general para pulir un componente | "Usa emil:emil-design-eng y revisa este botón" |
| `emil:apple-design` | Movimiento con física, estilo iOS | "Usa emil:apple-design para esta hoja deslizable" |
| `emil:mobile-native` | Que una web se sienta como app | "Usa emil:mobile-native en la versión de teléfono" |
| `emil:break-ui` | Probar con datos extremos | "Usa emil:break-ui en la tarjeta de perfil" |
| `emil:prototype` | Comparar varias versiones de una pieza | `/emil:prototype tres versiones del selector de fecha` |
| `emil:ui-research` | Ver cómo lo resuelven otros antes de construir | "Usa emil:ui-research. ¿Cómo debería funcionar la búsqueda?" |
| `emil:pick-ui-library` | Elegir una librería | `/emil:pick-ui-library necesito un menú de comandos` |
| `emil:ask-sonner` | Usar Sonner para avisos | "Usa emil:ask-sonner. Aviso con estado de carga al guardar" |
| `emil:animation-vocabulary` | Saber cómo se llama un efecto | "Usa emil:animation-vocabulary. ¿Cómo se llama ese rebote al abrir?" |
| `emil:learn-taste` | Guardar tus correcciones como reglas | `/emil:learn-taste con lo que te corregí hoy` |
| `emil:write-swift` | Escribir Swift moderno | "Usa emil:write-swift y migra este servicio a Swift 6" |
| `emil:ask-emil` | Elegir dentro de este plugin. `skillator` ya lo hace | `/emil:ask-emil quiero mejorar un menú` |

`prototype`, `pick-ui-library`, `review-animations`, `learn-taste` y `ask-emil` solo las puedes iniciar tú. Su autor las marcó así y el agente no puede abrirlas, ni siquiera desde `poteto-mode`. Escribe el comando como mensaje aparte, en la misma sesión donde ya activaste `poteto-mode`. Si una de ellas es la adecuada, `skillator` te dirá qué comando escribir.

### impeccable: mejorar lo que ya existe

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `impeccable:impeccable` | Criticar, auditar o pulir una interfaz | "Usa impeccable para pulir la página de precios" |

Después del nombre puedes dar un comando. Los más útiles:

| Comando | Qué hace |
|---|---|
| `init` | Escribe `PRODUCT.md` con lo que es tu producto. Hazlo primero |
| `document` | Escribe `DESIGN.md` a partir de tu código |
| `critique` | Revisión de experiencia con calificación. No edita |
| `audit` | Accesibilidad, rendimiento y tamaños de pantalla |
| `polish` | Último repaso antes de publicar |
| `harden` | Errores, idiomas y casos raros |
| `onboard` | Primer uso y pantallas vacías |
| `typeset`, `layout`, `colorize` | Tipografía, espacios y color |
| `bolder`, `quieter`, `distill` | Más carácter, más calma o más simple |
| `clarify` | Etiquetas y mensajes de error |

Los demás son `shape`, `extract`, `animate`, `delight`, `overdrive`, `adapt`, `optimize`, `live`, `generate` y `craft`. Si ofrece instalar su hook, puedes rechazarlo: `poteto-mode` ya verifica el resultado.

### hallmark: página nueva

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `hallmark:hallmark` | Landing o sitio desde cero | "Usa hallmark. Landing para una app de facturas de freelancers. Adelante, sin preguntas" |

Hace cuatro preguntas. "Adelante, sin preguntas" las salta y te lista lo que supuso.

### design-md: dirección visual

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `design-md:design-md` | El proyecto no tiene `DESIGN.md` o quieres el estilo de un sitio | "Usa design-md. Quiero algo cercano a Linear" |

Hazlo antes de `impeccable`, `hallmark` o `antislop`. Los tres leen ese archivo.

### antislop: que no parezca generado

Carga siempre `antislop:antislop` junto con la específica.

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `antislop:antislop` | Reglas base y revisión final | "Usa antislop en modo after. Dime si esta página parece hecha por IA" |
| `antislop:antislop-ui` | Color, componentes y composición | "Usa antislop y antislop:antislop-ui al construir este panel" |
| `antislop:antislop-human` | Contraste, teclado, foco y estados | "Usa antislop:antislop-human y corrige la accesibilidad del formulario" |
| `antislop:antislop-layoutmobile` | Paso de teléfono a escritorio | "Usa antislop:antislop-layoutmobile. La tabla se desborda en móvil" |
| `antislop:antislop-copywriting` | Revisar titulares y textos | "Usa antislop:antislop-copywriting y revisa la portada" |
| `antislop:antislop-pixel` | Copiar una captura o página 1:1 | "Usa antislop:antislop-pixel con esta captura y dame el design.md" |

`antislop-pixel` con un video o un enlace puede tardar más de 20 minutos y gastar mucha cuota. Con una captura es más rápido. En el playbook Visual parity, úsalo para capturar y comparar, sin tocar la referencia.

### taste-copywriting: textos de interfaz

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `taste-copywriting:taste-copywriting` | Escribir botones, errores y portada | "Usa taste-copywriting y reescribe los mensajes de error" |

Para prosa larga usa `unslop` de pstack.

### ui-ux-pro-max: consulta rápida

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `ui-ux-pro-max:ui-ux-pro-max` | Una duda puntual de paleta, gráfica, tipografía o tecnología | "Usa ui-ux-pro-max. ¿Qué gráfica conviene para retención por cohorte?" |

Úsala como consulta, no como guía principal del diseño.

### seo

Encaja en Investigation cuando audita y en Feature o Bug fix cuando corrige.

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `seo:seo` | Punto de entrada. Reparte el trabajo | "Usa seo:seo y dime por dónde empezar con example.com" |
| `seo:seo-page` | Una sola URL | "Usa seo:seo-page con example.com/precios" |
| `seo:seo-audit` | Un sitio completo | "Usa seo:seo-audit con example.com. Solo reporte" |
| `seo:seo-technical` | Rastreo, indexación, velocidad y seguridad | "Usa seo:seo-technical. Google no indexa el blog" |
| `seo:seo-content` | Calidad del contenido | "Usa seo:seo-content con este artículo" |
| `seo:seo-content-brief` | Encargo para escribir un artículo | "Usa seo:seo-content-brief para 'facturación electrónica'" |
| `seo:seo-schema` | Datos estructurados | "Usa seo:seo-schema y agrega el marcado de producto" |
| `seo:seo-sitemap` | Revisar o crear el sitemap | "Usa seo:seo-sitemap y valida el nuestro" |
| `seo:seo-images` | Peso, formato y texto alternativo | "Usa seo:seo-images en la portada" |
| `seo:seo-geo` | Aparecer en ChatGPT, Perplexity y AI Overviews | "Usa seo:seo-geo con nuestra guía principal" |
| `seo:seo-agentic` | Que un agente pueda leer y usar el sitio | "Usa seo:seo-agentic y revisa robots.txt y llms.txt" |
| `seo:seo-sxo` | La página no responde a lo que se busca | "Usa seo:seo-sxo. Tenemos visitas y nadie se registra" |
| `seo:seo-plan` | Estrategia general | "Usa seo:seo-plan para una clínica dental" |
| `seo:seo-cluster` | Agrupar palabras clave en temas | "Usa seo:seo-cluster con esta lista" |
| `seo:seo-competitor-pages` | Páginas "X vs Y" o "alternativas a X" | "Usa seo:seo-competitor-pages contra dos competidores" |
| `seo:seo-programmatic` | Muchas páginas generadas con datos | "Usa seo:seo-programmatic para páginas por ciudad" |
| `seo:seo-hreflang` | Sitio en varios idiomas | "Usa seo:seo-hreflang en las versiones es y en" |
| `seo:seo-local` | Negocio local | "Usa seo:seo-local para nuestra sucursal" |
| `seo:seo-maps` | Posición en mapas y reseñas. Partes piden servicios externos | "Usa seo:seo-maps con nuestro perfil" |
| `seo:seo-ecommerce` | Tienda en línea | "Usa seo:seo-ecommerce en las fichas de producto" |
| `seo:seo-backlinks` | Enlaces entrantes | "Usa seo:seo-backlinks con example.com" |
| `seo:seo-google` | Datos de Search Console, PageSpeed y GA4. Pide credenciales de Google | "Usa seo:seo-google y dame los clics del mes" |
| `seo:seo-drift` | Detectar cambios entre versiones | "Usa seo:seo-drift. Guarda la línea base antes de desplegar" |
| `seo:seo-flow` | Prompts del método FLOW | "Usa seo:seo-flow para la etapa Find" |
| `seo:seo-publish` | Publicar un artículo en Markdown que ya existe | "Usa seo:seo-publish con docs/post.md. Sin PR" |

`seo:seo-publish` tiene su propio flujo de PR. Con `poteto-mode` manda el de pstack. Los datos de DataForSEO que algunas skills mencionan no están incluidos.

### last30days: qué se dice ahora

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `last30days:last30days` | Opiniones recientes sobre un tema | "Usa last30days sobre Bun en producción" |

Encaja en Investigation. Si no diste permiso para leer cookies, el agente trabaja solo con fuentes abiertas.

### rea: cómo funciona una app ya compilada

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `rea:reverse-engineer-anything` | No tienes el código fuente | "Usa rea:reverse-engineer-anything y dime qué endpoints llama nuestra app Electron en ./dist" |

Si tienes el código, usa `how` de pstack.

### k6: pruebas de carga

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `k6:k6` | Medir una API con carga | "Usa k6. ¿Aguanta /api/items 200 peticiones por segundo en staging?" |

Encaja en Perf issue y Hillclimb. Los números pasan por `benchmark-checklist` antes de reportarse. No prueba contra producción sin tu permiso explícito.

### ecc-picks: backend, infraestructura y seguridad

Encajan en Feature, Bug fix y Refactoring. Son referencias: el agente las lee y sigue con el flujo de pstack.

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `ecc-picks:database-migrations` | Cambiar un esquema sin caídas | "Usa ecc-picks:database-migrations. Renombra username a display_name sin downtime" |
| `ecc-picks:postgres-patterns` | Índices, tipos y consultas lentas | "Usa ecc-picks:postgres-patterns. Esta consulta tarda 4 segundos" |
| `ecc-picks:redis-patterns` | Caché, bloqueos y límites de uso | "Usa ecc-picks:redis-patterns y agrega caché al catálogo" |
| `ecc-picks:api-design` | Diseñar o revisar una API REST | "Usa ecc-picks:api-design y define los endpoints de pedidos" |
| `ecc-picks:contract-first` | Frontend y backend avanzan a la vez | "Usa ecc-picks:contract-first. Escribe primero el OpenAPI de facturas" |
| `ecc-picks:deployment-patterns` | CI/CD, salud del servicio y vuelta atrás | "Usa ecc-picks:deployment-patterns y agrega rollback al pipeline" |
| `ecc-picks:kubernetes-patterns` | Manifiestos y fallos en el clúster | "Usa ecc-picks:kubernetes-patterns. El pod se reinicia sin parar" |
| `ecc-picks:terraform-patterns` | Módulos, estado y plan seguro | "Usa ecc-picks:terraform-patterns y separa staging de producción" |
| `ecc-picks:security-review` | Código con login, pagos o datos del usuario | "Usa ecc-picks:security-review en el endpoint de subida" |
| `ecc-picks:web-perimeter-owasp-2025-audit` | Revisar desde fuera un sitio tuyo | "Usa ecc-picks:web-perimeter-owasp-2025-audit en nuestro staging" |
| `ecc-picks:mcp-dependency-review` | Paquetes sin versión fija en tu configuración MCP | "Usa ecc-picks:mcp-dependency-review con .mcp.json" |
| `ecc-picks:e2e-testing` | Pruebas de Playwright | "Usa ecc-picks:e2e-testing. La prueba de login falla a veces" |
| `ecc-picks:click-path-audit` | Un botón no hace lo que promete | "Usa ecc-picks:click-path-audit en la bandeja de correo" |

El agente te pide permiso antes de tocar una base compartida, aplicar Terraform o escribir en un clúster que no sea local.

### modern-web: la plataforma web actual

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `modern-web:modern-web-guidance` | Antes de escribir CSS o JavaScript para algo que el navegador ya resuelve | "Usa modern-web:modern-web-guidance. Haz este menú con popover y anchor positioning" |
| `modern-web:chrome-extensions` | Crear, depurar o publicar una extensión de Chrome | "Usa modern-web:chrome-extensions. Una extensión que guarde la pestaña actual" |

Las 217 guías están en el repositorio. No se instala nada desde npm y no se envía telemetría. Publicar en la Chrome Web Store pide tu permiso.

### paid-ads: anuncios pagados

Trabaja con los archivos que exportas de cada plataforma. No trae código que escriba en una cuenta de anuncios. Si conectas un servidor MCP que sí pueda escribir, el único freno es el texto de las skills, así que revisa cada cambio antes de aprobarlo.

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `paid-ads:ads` | Punto de entrada, reparte el trabajo | "Usa paid-ads:ads. Revisa mis exportaciones de este mes" |
| `paid-ads:ads-setup` | Alta de cuenta, objetivos y límites de gasto | "Usa paid-ads:ads-setup para mi tienda" |
| `paid-ads:ads-audit` | Auditar varias plataformas | "Usa paid-ads:ads-audit con estos CSV de Google y Meta" |
| `paid-ads:ads-google` | Google Ads | "Usa paid-ads:ads-google con esta exportación" |
| `paid-ads:ads-meta` | Facebook e Instagram | "Usa paid-ads:ads-meta. Las campañas gastan y no venden" |
| `paid-ads:ads-youtube` | YouTube Ads | "Usa paid-ads:ads-youtube con esta exportación. ¿Qué videos gastan sin resultados?" |
| `paid-ads:ads-linkedin` | LinkedIn Ads | "Usa paid-ads:ads-linkedin con este CSV. Los leads salen muy caros" |
| `paid-ads:ads-tiktok` | TikTok Ads | "Usa paid-ads:ads-tiktok con este reporte y revisa el píxel" |
| `paid-ads:ads-microsoft` | Microsoft y Bing Ads | "Usa paid-ads:ads-microsoft. Importé las campañas de Google, revisa qué quedó mal" |
| `paid-ads:ads-apple` | Apple Ads | "Usa paid-ads:ads-apple con este reporte de palabras clave de mi app" |
| `paid-ads:ads-amazon` | Amazon Ads | "Usa paid-ads:ads-amazon con el reporte de términos de búsqueda. Quiero bajar el ACOS" |
| `paid-ads:ads-reddit` | Reddit Ads | "Usa paid-ads:ads-reddit y revisa a qué comunidades apunto" |
| `paid-ads:ads-pinterest` | Pinterest Ads | "Usa paid-ads:ads-pinterest con las campañas de mi catálogo" |
| `paid-ads:ads-snapchat` | Snapchat Ads | "Usa paid-ads:ads-snapchat con mi campaña de instalaciones" |
| `paid-ads:ads-x` | X Ads | "Usa paid-ads:ads-x con este reporte de publicaciones promocionadas" |
| `paid-ads:ads-attribution` | Conversiones que no cuadran | "Usa paid-ads:ads-attribution. Meta y GA4 no coinciden" |
| `paid-ads:ads-server-side-tracking` | API de conversiones y GTM de servidor | "Usa paid-ads:ads-server-side-tracking. Meta cuenta dos veces cada compra" |
| `paid-ads:ads-math` | CPA, ROAS, MER y punto de equilibrio | "Usa paid-ads:ads-math. ¿Qué CPA aguanto con 40% de margen?" |
| `paid-ads:ads-budget` | Repartir presupuesto y pujas | "Usa paid-ads:ads-budget con 2000 al mes" |
| `paid-ads:ads-plan` | Estrategia y plan de medios | "Usa paid-ads:ads-plan para lanzar la app" |
| `paid-ads:ads-test` | Diseñar y leer una prueba de anuncios | "Usa paid-ads:ads-test con dos ganchos" |
| `paid-ads:ads-competitor` | Anuncios de la competencia | "Usa paid-ads:ads-competitor con estos dos competidores" |
| `paid-ads:ads-dna` | Perfil de marca a partir de un sitio | "Usa paid-ads:ads-dna con mi sitio" |
| `paid-ads:ads-create` | Conceptos, textos y briefs | "Usa paid-ads:ads-create. Cinco conceptos para Meta" |
| `paid-ads:ads-creative` | Revisar creatividades y desgaste | "Usa paid-ads:ads-creative con este reporte" |
| `paid-ads:ads-generate` | Imágenes de anuncios. Usa APIs de pago | "Usa paid-ads:ads-generate con este brief" |
| `paid-ads:ads-photoshoot` | Variantes de foto de producto. Usa APIs de pago | "Usa paid-ads:ads-photoshoot con esta foto" |
| `paid-ads:ads-landing` | Página a la que llega el anuncio | "Usa paid-ads:ads-landing con esta URL" |
| `paid-ads:ads-launch` | Borrador de lanzamiento | "Usa paid-ads:ads-launch en borrador" |
| `paid-ads:ads-optimize` | Borrador de cambios reversibles | "Usa paid-ads:ads-optimize en borrador" |
| `paid-ads:ads-monitor` | Seguimiento semanal | "Usa paid-ads:ads-monitor con la corrida anterior" |
| `paid-ads:ads-report` | Reporte para cliente | "Usa paid-ads:ads-report en PDF" |
| `paid-ads:ads-research` | Actualizar fuentes vencidas | "Usa paid-ads:ads-research y dime qué fuentes ya vencieron" |
| `paid-ads:ads-validate` | Validar una corrida y sus archivos | "Usa paid-ads:ads-validate con la carpeta de la última auditoría" |

Los cálculos y diagnósticos corren sin instalar nada: `PYTHONPATH=<carpeta del plugin> python3 -m claude_ads_core`.

Para leer páginas, capturar landings, hacer PDF o generar imágenes hace falta el setup, con Python 3.11 a 3.13. No pidas solo "corre el setup", porque `ads-setup` nombra un `install.sh` que no viene aquí. Pide: "Corre `scripts/manage_install.py --deps-only` del plugin paid-ads con Python 3.11, 3.12 o 3.13. No uses install.sh". Instala paquetes y escribe en `~/.claude/skills/ads/`, fuera del plugin. Se probó en Linux con las tres versiones. Para quitarlo, corre el mismo script con `--uninstall`.

- Los paquetes quedan en `~/.claude/skills/ads/.venv`, no en el Python del sistema. Los scripts se corren con `~/.claude/skills/ads/.venv/bin/python`. `skillator` se lo indica al agente.
- La captura de landings necesita además Chromium: `~/.claude/skills/ads/.venv/bin/playwright install chromium`. Si instalas Chromium con otro Playwright, puede quedar una versión que el plugin no encuentra.
- `ads-generate` y `ads-photoshoot` piden tu clave del proveedor. El setup solo cubre Stability y Atlas. Gemini, OpenAI y Replicate piden paquetes que no vienen.
- Muchas de sus fuentes vencen antes de marzo de 2027, así que conviene actualizar el plugin cada tres meses.

### marketing-picks: marketing de un producto

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `marketing-picks:product-marketing` | Definir producto, público y posicionamiento. Hazlo primero | "Usa marketing-picks:product-marketing y redacta el contexto a partir de este repo" |
| `marketing-picks:customer-research` | Sacar conclusiones de reseñas, entrevistas o tickets | "Usa marketing-picks:customer-research con estas 40 reseñas" |
| `marketing-picks:competitor-profiling` | Ficha de un competidor con fuentes | "Usa marketing-picks:competitor-profiling con estas dos URL" |
| `marketing-picks:marketing-ideas` | No sabes qué probar para crecer | "Usa marketing-picks:marketing-ideas. Cinco ideas sin presupuesto" |
| `marketing-picks:copywriting` | Escribir una página de venta completa | "Usa marketing-picks:copywriting y escribe la portada" |
| `marketing-picks:offers` | La oferta no se vende | "Usa marketing-picks:offers y mejora la oferta de mi curso" |
| `marketing-picks:pricing` | Precio, planes y paquetes | "Usa marketing-picks:pricing. ¿Cobro por usuario o por uso?" |
| `marketing-picks:launch` | Planear un lanzamiento | "Usa marketing-picks:launch para la versión 2" |
| `marketing-picks:cro` | Hay visitas y pocas conversiones | "Usa marketing-picks:cro en la página de precios. Solo reporte" |
| `marketing-picks:signup` | El registro pierde gente | "Usa marketing-picks:signup. ¿Qué campos quito?" |
| `marketing-picks:onboarding` | Los usuarios nuevos no vuelven | "Usa marketing-picks:onboarding y rediseña la primera sesión" |
| `marketing-picks:emails` | Secuencias de correo. Solo redacta | "Usa marketing-picks:emails. Bienvenida de cinco correos" |
| `marketing-picks:social` | Publicaciones orgánicas y calendario | "Usa marketing-picks:social. Ideas para dos semanas, en borrador" |
| `marketing-picks:analytics` | Qué eventos medir y cómo | "Usa marketing-picks:analytics y define los eventos del registro" |
| `marketing-picks:ab-testing` | Diseñar o leer una prueba A/B | "Usa marketing-picks:ab-testing. ¿Ya puedo detener esta prueba?" |
| `marketing-picks:churn-prevention` | Los clientes cancelan o fallan los cobros | "Usa marketing-picks:churn-prevention en el flujo de cancelación" |

Algunas nombran socios de pago o productos del autor. El agente debe decirte de quién son.

### muse-video: videos cortos con IA

Son siete pasos, y cada uno deja archivos que lee el siguiente. Puedes entrar en cualquiera. Los tres primeros no generan video ni cobran, salvo que apruebes un análisis de pago.

| Skill | Cuándo | Ejemplo |
|---|---|---|
| `muse-video:market-research-skill` | Saber qué publican y anuncian tus competidores | "Usa muse-video:market-research-skill para mi cafetería. Solo fuentes gratuitas" |
| `muse-video:content-brief-skill` | Pasar de la investigación a guiones y prompts | "Usa muse-video:content-brief-skill con market-report.md. Solo redacta" |
| `muse-video:video-plan-skill` | Definir escenas, tiempos y voz antes de generar | "Usa muse-video:video-plan-skill. 30 segundos, sin rostro, sobre café en casa" |
| `muse-video:scenes-skill` | Generar las escenas del plan aprobado. Cobra créditos | "Usa muse-video:scenes-skill y cotiza el plan. No generes nada" |
| `muse-video:voice-and-avatar-skill` | Agregar voz, música o presentador. Cobra créditos | "Usa muse-video:voice-and-avatar-skill. Una toma de prueba del bloque 1" |
| `muse-video:auto-edit-skill` | Unir los clips o editar tu propia grabación | "Usa muse-video:auto-edit-skill. Quita los silencios de toma.mp4 y ponle subtítulos" |
| `muse-video:quality-gate-skill` | Revisar el video terminado | "Usa muse-video:quality-gate-skill con edit/final_9x16.mp4" |

- Se instala desde [el repositorio de su autor](https://github.com/kstost/agent-skills-muse-video-2), porque no publicó una licencia que permita copiarlo aquí.
- El freno del gasto es solo texto: la skill le pide al agente cotizar, generar un clip de prueba y esperar tu aprobación. Fija un tope en créditos cuando hagas el pedido.
- Sin la fuente Montserrat, ffmpeg pone los subtítulos con otra y no avisa.
- Los comandos de edición usan sintaxis de bash. En Windows córrelos en Git Bash o WSL.
- Para investigar clientes sin hacer video, usa `marketing-picks:customer-research`. Para textos de anuncios sin video, `paid-ads:ads-create`.

## Recetas

Cada receta dice qué plugins usa. Instala los que te falten con los comandos de [Qué instalar](#qué-instalar) y revisa su [preparación](#preparación-una-sola-vez). Los pasos con `/pstack:poteto-mode` necesitan además pstack. Envía cada paso en un mensaje y espera a que termine.

### Rediseñar una pantalla

Necesitas `impeccable`, `antislop` y `emil`.

1. `Usa impeccable init`. **Se detiene** a preguntarte por tu producto. Contesta antes de seguir.
2. `Usa impeccable critique en la pantalla de ajustes. Solo reporte.` Puede terminar con preguntas sobre qué mejorar primero.
3. `/pstack:poteto-mode Usa impeccable polish y corrige los tres problemas principales.`
4. `/pstack:poteto-mode Usa antislop en modo after con el resultado.` **Se detiene** con una lista numerada y no corrige nada todavía.
5. `Corrige los números 1, 3 y 4.` Cambia los números por los que apruebes.
6. `/emil:review-animations revisa el movimiento del diff.`

### Lanzar una landing

Necesitas `design-md`, `hallmark` y `seo`. Antes del paso 3, corre una vez el setup de `seo`.

1. `/pstack:poteto-mode Usa design-md. Algo cercano a Stripe.`
2. `/pstack:poteto-mode Usa hallmark y respeta DESIGN.md. Landing para una app de facturas. Adelante, sin preguntas.` Sin la última frase, **se detiene** con cuatro preguntas.
3. `/pstack:poteto-mode Usa seo:seo-page con la versión de staging.`

### Hacer un video corto

Necesitas `muse-video` y Higgsfield conectado.

1. `Usa muse-video:video-plan-skill. Video de 30 segundos sobre café en casa, sin rostro.` **Se detiene** con una sola lista de preguntas y luego espera que apruebes el plan.
2. `Usa muse-video:scenes-skill. Cotiza todo y genera solo el bloque 1. Tope: 50 créditos.` **Se detiene** para que veas el clip antes de generar los demás.
3. `Apruebo el bloque 1. Genera el resto dentro del tope.`
4. `Usa muse-video:voice-and-avatar-skill. Cotiza las voces y genera una toma de prueba.` **Se detiene** para que la escuches.
5. `Usa muse-video:auto-edit-skill con el plan aprobado.`
6. `Usa muse-video:quality-gate-skill con el resultado.`

### Acelerar una API

Necesitas `k6`, el plugin y también [el programa](https://grafana.com/docs/k6/latest/set-up/install-k6/).

1. `/pstack:poteto-mode Usa k6. Línea base de /api/items en local, 50 peticiones por segundo.`
2. `/pstack:poteto-mode Baja el p95 a la mitad y mide con el mismo script de k6.`

## Si algo no funciona

| Síntoma | Qué hacer |
|---|---|
| Instalaste un plugin y no aparece al escribir `/` | Escribe `/reload-plugins` o abre una sesión nueva. Revisa con `claude plugin list` que diga `enabled` |
| `/pstack:poteto-mode` no existe | Falta pstack. Instálalo con el [paso 1 del README](../README.md#empezar-en-claude-code) |
| Funciona en tu computadora y no en claude.ai/code | Los plugins locales no llegan a la nube. Agrégalos [en tu cuenta](../README.md#en-la-nube-claudeaicode) |
| Escribiste el comando y no se ejecutó | Ponlo al principio del mensaje, sin texto antes |
| El agente no usa la skill | Nómbrala con su prefijo, como `emil:animate` |
| "cannot be used with the Skill tool" | Solo tú puedes iniciarla. Escribe su comando al principio de un mensaje, como `/emil:prototype` o `/pstack:poteto-mode` |
| `seo` dice que falta el entorno | Pide: "Corre el setup de seo:seo" |
| En Cursor un comando muestra `${CLAUDE_PLUGIN_ROOT}` | Agrega "Usa skillator" al pedido. Le explica al agente cómo resolver esa ruta |
| Dos skills de diseño se contradicen | Apaga la que no uses, por ejemplo con `claude plugin disable hallmark@skillator-view` |
