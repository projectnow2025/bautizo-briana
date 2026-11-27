/* ==========================================================
   DATOS DE LA INVITACIÓN — edita solo este archivo
   Todo lo que ves en la invitación sale de aquí.
   ========================================================== */
window.INVITACION = {
  titulo: "Mi Bautizo",
  nombre: "Briana",

  // Fecha y hora de la ceremonia (hora de Perú, UTC-5). La usa la cuenta regresiva.
  fechaISO: "2026-12-05T13:00:00-05:00",
  fechaTexto: "Sábado 5 de diciembre de 2026",
  fechaCorta: "05 · 12 · 2026",
  horaTexto: "1:00 p. m.",

  // Fotos: guarda tus fotos en la carpeta assets/fotos con estos nombres.
  // Si una foto no existe, se muestra un marco elegante en su lugar.
  fotoPortada: "assets/fotos/portada.jpg", // Briana con su hermanito
  fotoFinal: "assets/fotos/final.jpg",
  galeria: [
    { src: "assets/fotos/foto-1.jpg", alt: "Briana con un ramo de girasoles" },
    { src: "assets/fotos/foto-2.jpg", alt: "Briana bailando marinera" },
    { src: "assets/fotos/foto-3.jpg", alt: "Briana en el Centro de Lima" },
    { src: "assets/fotos/foto-4.jpg", alt: "Briana en la juguetería" },
    { src: "assets/fotos/foto-5.jpg", alt: "Briana sonriendo" }
  ],

  // Momentos que Briana guarda en su corazón (aparecen después de la galería).
  // foto: guarda la imagen en assets/fotos con ese nombre; si no existe, se ve un marco.
  momentosEspeciales: [],

  // Mensaje de Briana (cada línea es un párrafo)
  mensaje: [
    "¡Hola, soy Briana!",
    "Junto a mis papitos he decidido recibir el hermoso sacramento del bautismo por la Iglesia católica.",
    "Me llena de alegría compartir contigo este momento tan especial. Por eso quiero invitarte a acompañarme en este día tan importante para mi familia."
  ],

  padres: [
    { rol: "Mi papito", nombre: "Bruno Ramirez" },
    { rol: "Mi mamita", nombre: "Ilda Atencia" }
  ],
  // Hermanito: si quieres mostrar su nombre, escríbelo en nombre: "..."
  hermanos: [
    { rol: "Mi hermanito", nombre: "Aizen Ramirez Atencia", detalle: "" }
  ],
  // Si no quieres mostrar a los padrinos, deja la lista vacía: padrinos: []
  padrinos: [
    { rol: "Mi padrino", nombre: "Luis Lazaro" },
    { rol: "Mi madrina", nombre: "Nazareth Cruz" }
  ],

  ceremonia: {
    lugar: "Parroquia San Francisco Javier",
    zona: "Ca. Parque El Rosedal S/N, Callao",
    texto: "Te espero el sábado 5 de diciembre a la 1:00 p. m. en la Parroquia San Francisco Javier. Te pedimos puntualidad, porque a esa hora iniciaremos la misa y la ceremonia de mi bautizo."
  },

  celebracion: {
    titulo: "Almuerzo familiar",
    lugar: "Nuestro hogar",
    direccion: "", // por seguridad no se muestra la dirección de la casa
    nota: "A pocos metros de la parroquia",
    texto: [
      "Después de la ceremonia quiero seguir celebrando contigo. Mis papitos te invitan a compartir un almuerzo ameno en nuestro hogar, que está a pocos pasos de la parroquia.",
      "¡Te espero para tomarnos muchas fotitos para el recuerdo, conversar y pasar un momento muy agradable!"
    ]
  },

  // ENLACE DE GOOGLE MAPS de la parroquia (la casa no se publica por seguridad).
  // Abre el lugar en Google Maps > Compartir > Copiar enlace, y pégalo entre las comillas.
  // Mientras esté vacío, el botón aparece como "Ubicación por confirmar".
  mapas: {
    parroquia: {
      titulo: "La ceremonia",
      lugar: "Parroquia San Francisco Javier",
      direccion: "Ca. Parque El Rosedal S/N, Callao",
      url: "https://www.google.com/maps/search/?api=1&query=XVPX%2B566%2C+Ca.+Parque+El+Rosedal+S%2FN%2C+Callao+07036"
    }
  },

  // Música opcional: nunca suena sola. Guarda un .mp3 en assets/musica con este nombre.
  // Si el archivo no existe, el botón de música no aparece.
  musica: "assets/musica/cancion.mp3",

  // Nota discreta al final (vacía = no se muestra)
  posdata: "Al día siguiente, domingo 6 al mediodía, haré mi Primera Comunión en la misma parroquia. Si gustas y puedes, también me encantará que me acompañes.",

  mensajeFinal: "Tu compañía hará que este día sea aún más especial. ¡Te espero para tomarnos muchas fotitos y guardar recuerdos inolvidables!"
};
