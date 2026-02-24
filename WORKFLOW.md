# Esquema de trabajo — Mini proyectos frontend con Vanilla JS

## Visión general del flujo

```
1. Análisis  →  2. Estructura  →  3. Tokens CSS  →  4. Componentes  →  5. Ensamblaje  →  6. Pulido
```

---

## Paso 1 — Analizar el diseño

Antes de escribir una sola línea de código, estudia el diseño.

**Preguntas clave:**
- ¿Cuántas "piezas" visuales distintas hay?
- ¿Qué piezas se repiten?
- ¿Qué datos son estáticos y cuáles podrían ser dinámicos?
- ¿Hay estados interactivos? (hover, focus, active)

**Resultado esperado:** una lista mental (o en papel) de los bloques del UI.

```
Ejemplo — Social Links Profile:
  └── Página
        ├── Tarjeta
        │     ├── Avatar
        │     ├── Info (nombre, ubicación, bio)
        │     └── Lista de links (5 items iguales)
        └── Attribution
```

---

## Paso 2 — Definir la estructura de archivos

Antes de crear archivos, decide cómo organizarlos.

```
proyecto/
├── index.html              ← punto de entrada, solo contiene el placeholder raíz
├── main.js                 ← orquestador: importa y ejecuta todos los componentes
├── style.css               ← todos los estilos en un solo archivo (en proyectos pequeños)
└── components/
    ├── root.js             ← componente raíz, define el layout general
    ├── [bloque-a].js       ← un archivo por componente visual
    ├── [bloque-b].js
    └── ...
```

**Regla:** un componente = un archivo = una responsabilidad visual.

---

## Paso 3 — Definir los tokens de diseño (CSS)

Antes de escribir reglas CSS, extrae los valores repetidos del diseño como variables.

```css
:root {
  /* Colores */
  --color-bg:       hsl(0, 0%, 8%);
  --color-surface:  hsl(0, 0%, 12%);
  --color-btn:      hsl(0, 0%, 20%);
  --color-accent:   hsl(75, 94%, 57%);
  --color-text:     hsl(0, 0%, 100%);

  /* Tipografía */
  --font-base:      'Inter', sans-serif;
  --text-sm:        0.875rem;
  --text-lg:        1.5rem;

  /* Espaciado */
  --gap-sm:   0.5rem;
  --gap-md:   1rem;
  --gap-lg:   1.5rem;
  --radius:   8px;
}
```

**Por qué:** si el diseño cambia un color, lo cambias en un solo lugar.

---

## Paso 4 — Crear los componentes (de adentro hacia afuera)

### El patrón base

```js
export const miComponente = () => {
    const selector = 'app-mi-componente'   // ← selector del placeholder en el HTML

    const setTemplate = () => `
        <div class="mi-componente">
            Contenido aquí
        </div>
    `

    document.querySelector(selector).outerHTML = setTemplate()
    //                                 ↑ reemplaza el placeholder con el HTML real
}
```

### Orden de creación recomendado

Empieza por los componentes más internos (los que no tienen hijos) y sube hacia la raíz.

```
1. Componentes hoja     → avatar, profile-info, social-links, attribution
2. Componentes rama     → profile-card  (contiene los anteriores como placeholders)
3. Componente raíz      → root          (contiene todo)
```

**Por qué este orden:** cuando escribes el template de un componente rama, ya sabes
exactamente qué placeholders internos necesita.

### Composición de componentes

Un componente rama incluye los placeholders de sus hijos en su template:

```js
// profile-card.js
export const profileCard = () => {
    const selector = 'app-profile-card'

    const setTemplate = () => `
        <article class="card">
            <app-avatar></app-avatar>          <!-- placeholder hijo -->
            <app-profile-info></app-profile-info>
            <app-social-links></app-social-links>
        </article>
    `

    document.querySelector(selector).outerHTML = setTemplate()
}
```

---

## Paso 5 — Ensamblar en main.js

`main.js` es el director de orquesta. Llama a los componentes **en orden de afuera hacia adentro**,
porque cada llamada deposita en el DOM los placeholders que necesita la siguiente.

```js
import { root }        from './components/root.js'
import { profileCard } from './components/profile-card.js'
import { avatar }      from './components/avatar.js'
import { profileInfo } from './components/profile-info.js'
import { socialLinks } from './components/social-links.js'
import { attribution } from './components/attribution.js'

// Orden crítico: el padre siempre antes que sus hijos
root()          // deposita: app-profile-card, app-attribution
profileCard()   // deposita: app-avatar, app-profile-info, app-social-links
avatar()
profileInfo()
socialLinks()
attribution()
```

**Regla del orden:** si `root()` coloca `<app-profile-card>` en el DOM,
solo entonces `profileCard()` puede encontrarlo con `querySelector`.

---

## Paso 6 — Pulido visual

Con la estructura y datos correctos, refina el CSS:

**Checklist:**
- [ ] ¿Funciona en móvil (375px) y escritorio (1440px)?
- [ ] ¿Los estados hover/focus son visibles?
- [ ] ¿El espaciado es consistente con el diseño?
- [ ] ¿Los colores del diseño están todos aplicados?
- [ ] ¿Las fuentes cargan correctamente?
- [ ] ¿Los iconos escalan bien y cambian de color con `fill: currentColor`?

---

## Resumen visual del flujo completo

```
DISEÑO
  │
  ▼
Identificar bloques visuales
  │
  ▼
Planear estructura de archivos
  │
  ▼
Definir tokens CSS (:root variables)
  │
  ▼
Crear componentes hoja (los más simples, sin hijos)
  │
  ▼
Crear componentes rama (contienen placeholders de hijos)
  │
  ▼
Crear componente raíz
  │
  ▼
Ensamblar en main.js (orden: raíz → ramas → hojas)
  │
  ▼
Pulir CSS y revisar responsive + interacciones
```

---

## Cuándo extraer datos a un archivo separado

Si un componente usa una lista de items (como los links sociales), separa los datos del template:

```js
// data/links.js
export const links = [
    { label: 'GitHub',   href: '#', icon: `...svg...` },
    { label: 'LinkedIn', href: '#', icon: `...svg...` },
]
```

```js
// components/social-links.js
import { links } from '../data/links.js'

export const socialLinks = () => { ... }
```

Así el componente solo sabe **cómo** renderizar, no **qué** datos mostrar.
