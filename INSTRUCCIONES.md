# Guía de recorrido · Operador IA Intensivo — Cómo publicarla

> ⚠️ **Al repositorio de GitHub subí solo `index.html`.**
> `Code.gs` y este archivo tienen los códigos de los estudiantes: guardalos en tu compu o en tu Drive, no en GitHub.

## Códigos de estudiantes

| Código | Estudiante (completá vos, fuera de GitHub) |
|---|---|
| INT-HNFQ | |
| INT-J34V | |
| INT-M66G | |
| INT-GHEX | |
| INT-RZXT | |
| INT-DD33 | |

Para sumar un código más adelante, agregalo en la pestaña **Codigos** de la planilla.

---

## Paso 1 · Crear la planilla y el script (10 min)

1. En Google Drive, creá una planilla nueva. Nombre sugerido: **Progreso Operador IA – Intensivo**.
2. En la planilla: **Extensiones → Apps Script**.
3. Borrá lo que aparece en el editor y pegá todo el contenido de `Code.gs`. Guardá (ícono de disquete).
4. Arriba, en el menú de funciones, elegí **configurar** y tocá **Ejecutar**.
   - Google te va a pedir permisos: elegí tu cuenta → *Configuración avanzada* → *Ir a (nombre del proyecto)* → *Permitir*. Es normal: el script es tuyo.
   - Al terminar, la planilla tiene las pestañas **Codigos** y **Progreso**.
5. Tocá **Implementar → Nueva implementación**.
   - Tipo: **Aplicación web**.
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier usuario**. (Así los estudiantes no necesitan cuenta; igual solo funcionan los códigos de la planilla.)
   - **Implementar** y copiá la **URL de la aplicación web** (termina en `/exec`).

## Paso 2 · Conectar la página

Abrí `index.html` con un editor de texto (o directamente en GitHub con el lápiz ✏️) y completá arriba del todo, en CONFIGURACIÓN:

```js
const SCRIPT_URL   = "https://script.google.com/macros/s/....../exec";
const CALENDAR_URL = "";   // lo completamos cuando tengamos el calendario
```

Mientras `SCRIPT_URL` esté vacío, la página funciona en **modo prueba** (acepta cualquier código y guarda solo en ese dispositivo). Sirve para mirarla antes de publicar.

## Paso 3 · Publicar en GitHub Pages

1. En GitHub, creá un repositorio nuevo (público), por ejemplo `guia-operador-ia`.
2. **Add file → Upload files** → subí `index.html` → **Commit changes**.
3. **Settings → Pages** → en *Branch* elegí `main` y carpeta `/ (root)` → **Save**.
4. En uno o dos minutos aparece la dirección: `https://TU-USUARIO.github.io/guia-operador-ia/`. Ese es el enlace para los estudiantes.

## Ver el avance

En la pestaña **Progreso** vas a ver una fila por estudiante: última actualización, % de avance, pasos hechos y el estado de cada clase (por ejemplo `4/6` o `✓ 6/6`). La última columna guarda los datos completos (incluidas las notas): no la edites.

## Si cambiás el script más adelante

**Implementar → Administrar implementaciones → ✏️ → Versión: Nueva versión → Implementar.** Así la URL sigue siendo la misma y no hay que tocar la página.

## Pendiente

- Enlace de la clase **6.3 (Make como esqueleto funcional del sistema)**: en `index.html`, buscá `vod:"",   // ENLACE PENDIENTE` y pegá entre las comillas lo que va después de `vodId=`.
- Calendario de avisos semanales (cuando tengamos el cronograma).
