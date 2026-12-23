/*═══════════════════════════════════════════════════════════════════════════
  GymOS · App móvil — CONFIGURACIÓN
  Este es el único archivo que necesitas tocar.
  ══════════════════════════════════════════════════════════════════════════*/

var GYMOS_CONFIG = {

  /* Nombre que se ve mientras el socio no ha escogido gimnasio */
  marca: 'GymOS',

  /* Colores por defecto */
  color: '#f97316',
  fondo: '#0a0c11',

  /* ── Los gimnasios ──────────────────────────────────────────────────────
     id      : una palabra corta, sin tildes ni espacios (va en el enlace)
     nombre  : como se ve en el botón
     ciudad  : texto chiquito debajo del nombre (puede quedar vacío)
     color   : color de la marca de ese gimnasio
     url     : la dirección de la app web de Apps Script, termina en /exec

     Para agregar el segundo gimnasio: copia uno de los bloques de abajo,
     pégalo antes del corchete que cierra, y cámbiale id, nombre y url.
     Si solo hay un gimnasio en la lista, la app entra directo a él y nunca
     muestra la pantalla de escoger.
     ────────────────────────────────────────────────────────────────────── */
  gimnasios: [

    {
      id: 'teamfergym',
      nombre: 'TeamFerGym',
      ciudad: '',
      color: '#f97316',
      url: 'https://script.google.com/macros/s/AKfycbwGxpM-hD4tefmPAdq9hYOd68iXDP6e9jGnLvZhxxWJ70wTqmyw-Q6WlIJl7LYvV0vQ/exec',
    },

    {
      id: 'gimnasio2',
      nombre: 'Segundo gimnasio',
      ciudad: '',
      color: '#f97316',
      url: 'PENDIENTE',
    },

  ],
};
