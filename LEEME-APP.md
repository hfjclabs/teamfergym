# GymOS · App instalable (PWA)

Esto convierte la app web de Apps Script en una **aplicación instalable** en
Android y en iPhone: con su icono propio en la pantalla de inicio, a pantalla
completa y sin la barra del navegador.

Son archivos sueltos que se suben a un hosting gratis (GitHub Pages). No hay
que compilar nada ni pasar por Google Play ni por la App Store.

---

## 1 · Qué hace cada archivo

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La carcasa: pantalla de carga, selector de gimnasio, guía de instalación y el marco donde vive el gimnasio. |
| `config.js` | **El único que vas a tocar.** Ahí van los gimnasios y sus direcciones. |
| `manifest.json` | Le dice al celular cómo se llama la app, de qué color es y qué icono usar. |
| `sw.js` | Hace que sea instalable y que abra al instante aunque haya mala señal. |
| `icons/` | Iconos de Android, de iPhone y pantallas de arranque. |

---

## 2 · Subirlo a GitHub (la primera vez ya está hecho)

1. Entra a tu repositorio: <https://github.com/fauricio24/gymos>
2. **Add file → Upload files**.
3. Arrastra **todos** los archivos y la carpeta `icons` completa.
4. Abajo, en *Commit changes*, escribe `Actualiza la app` y dale **Commit changes**.
5. Espera 1 o 2 minutos y entra a <https://fauricio24.github.io/gymos/>

> Si ya existían archivos con el mismo nombre, GitHub los reemplaza solo.
> No hay que borrar nada antes.

---

## 3 · Cómo se instala en el celular

**Android (Chrome)**
A los pocos segundos sale una barrita abajo que dice *Instálala en tu celular*.
Se toca **Instalar** y listo. Si no sale: menú de los tres puntos →
*Instalar aplicación* o *Añadir a pantalla de inicio*.

**iPhone / iPad (tiene que ser Safari)**
La app muestra sola los pasos. Son estos:

1. Tocar el botón **Compartir** (el cuadrito con la flecha hacia arriba) en la barra de abajo.
2. Bajar y tocar **Añadir a pantalla de inicio**.
3. Tocar **Añadir**.

> En iPhone **no funciona desde Chrome**: Apple solo deja instalar desde Safari.
> Si un socio lo intenta desde Chrome, la app se lo advierte.

---

## 4 · Agregar el segundo gimnasio

Abre `config.js`. Cada gimnasio es un bloque así:

```js
{
  id: 'maxpower',          // una palabra, sin tildes ni espacios
  nombre: 'MaxPower',      // lo que ve el socio
  ciudad: 'Cúcuta',        // puede ir vacío
  color: '#f97316',        // el color de esa marca
  url: 'https://script.google.com/macros/s/....../exec',
},
```

Copia el bloque, pégalo debajo y cámbiale `id`, `nombre` y `url`.

- Si en la lista hay **un solo** gimnasio con una `url` de verdad, la app entra
  directo y nunca pregunta nada.
- Si hay **dos o más**, la primera vez el socio escoge el suyo y queda guardado.

El bloque que dice `url: 'PENDIENTE'` la app lo ignora: está ahí de ejemplo
para que sepas dónde pegar el segundo cuando lo tengas.

### Para cambiar de gimnasio después

Tres formas, todas sirven:

- **Android**: dejar el dedo sobre el icono de la app → *Cambiar de gimnasio*.
- **En cualquier celular**: dos toques seguidos en el borde de arriba de la
  pantalla (donde está el reloj) abre un menú con *Cambiar de gimnasio*.
- **Por enlace**: `https://fauricio24.github.io/gymos/?cambiar=1`

Y si quieres repartir un enlace que entre directo a uno solo:
`https://fauricio24.github.io/gymos/?g=maxpower`

---

## 5 · MUY IMPORTANTE: no dejes que cambie la dirección

Cada vez que en Apps Script le das **Implementar → Nueva implementación**,
Google crea una dirección `/exec` **distinta**, y a todos los que ya
instalaron la app se les queda apuntando a la vieja.

Para que eso no pase, cuando hagas cambios al código usa siempre:

> **Implementar → Administrar implementaciones → el lápiz ✏️ →
> Versión: Nueva versión → Implementar**

Así se actualiza el código pero **la dirección sigue siendo la misma** y no
hay que tocar `config.js` ni avisarle a nadie.

Si de todas formas se te crea una dirección nueva: pégala en `config.js`,
vuelve a subir ese archivo a GitHub y listo.

---

## 6 · Qué más trae la carcasa

- **Pantalla siempre encendida** mientras el socio hace una rutina con cronómetro.
- **Avisos en la barra de notificaciones** del celular cuando termina una serie.
- **Vibración** al terminar el descanso.
- **El color de la app** cambia solo con el clima y la hora, igual que adentro.
- **Franjas de seguridad**: en iPhone con notch el contenido nunca queda
  tapado por el reloj ni por la rayita de abajo.
- **Atajos**: dejando el dedo sobre el icono salen *Mi QR* y *Mis rutinas*
  (esto solo en Android; iPhone todavía no lo soporta).

---

## 7 · Si algo no funciona

| Qué pasa | Qué revisar |
|---|---|
| Sale "El gimnasio no responde" | La `url` de `config.js` está mal o la implementación de Apps Script se borró. |
| Sale la pantalla de Google pidiendo permiso | En Apps Script, la implementación debe estar como *Quién tiene acceso: Cualquier usuario*. |
| En iPhone no aparece *Añadir a pantalla de inicio* | Está abriendo desde Chrome. Tiene que ser Safari. |
| Instaló la app pero se ve la versión vieja | Cerrar la app, volverla a abrir y esperar unos segundos: el service worker se actualiza solo. |
| El socio tiene que escribir el PIN cada vez (iPhone) | Es la protección antirrastreo de Safari. Se puede arreglar, pero toca un cambio en el código de Apps Script: avísame. |
