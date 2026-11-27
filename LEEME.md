# Invitación del bautizo de Briana

Web de una sola página: el sobre que se abre, la cuenta regresiva, la familia,
la galería de fotos, la ceremonia, la celebración y el mapa de la parroquia.

- **Bautizo:** sábado 5 de diciembre de 2026, 1:00 p. m., Parroquia San Francisco Javier (Callao).
- **Primera Comunión:** domingo 6 al mediodía, en la misma parroquia (sale como nota al final).

## Enlace que ya funciona para invitar

https://claude.ai/artifact/JKPfwLrX7zHqCfP3TxGdWi

Cualquiera que tenga ese enlace la puede abrir desde el celular, sin cuenta ni
contraseña. Sirve para enviarla por WhatsApp hoy mismo.

## Para publicarla en Vercel

Ahora mismo Vercel rechaza los despliegues del equipo `project-now`: responde
«Payment required · DEPLOYMENT_DISABLED». Es un bloqueo de la cuenta, no de esta
web, y por eso también están caídos `moda-santa-rosa` y `brm-panel`. Se arregla
entrando a vercel.com con tu cuenta y atendiendo el aviso que sale ahí.

Cuando la cuenta vuelva a funcionar, esto la publica (dos comandos, en esta carpeta):

```powershell
vercel link --yes --project bautizo-briana
```

```powershell
vercel deploy --prod --yes
```

Queda en `https://bautizo-briana.vercel.app`. Si Vercel le pone otro nombre
porque ese ya existe, hay que cambiar las dos líneas `og:image` y `og:url` de
`index.html` por la dirección real: son las que hacen que WhatsApp muestre la
fotito y el texto bonito al pegar el enlace.

## Cambiar los datos

Todo el contenido está en un solo archivo: `js/config.js`. Ahí se editan nombres,
fechas, textos, el enlace del mapa y la lista de fotos. No hace falta tocar nada más.

- **Fotos:** van en `assets/fotos`. Si falta una, en su lugar sale un marco elegante.
- **Música:** `assets/musica/cancion.mp3`. Nunca suena sola; aparece un botón para activarla.
- **La dirección de la casa no se publica**, a propósito. En la celebración solo dice
  «a pocos metros de la parroquia». Si la quieres poner, es el campo `direccion`
  dentro de `celebracion`.

## Enlaces con el nombre de cada invitada

`generador.html` (en el sitio publicado, `/generador.html`) crea un enlace por
familia. Al abrirlo, la invitación saluda con su nombre en el sobre y muestra
cuántos pases le reservaron. Esa página no sale en Google y los enlaces que creas
se guardan solo en el equipo donde la usas.

## Nota

Este proyecto no comparte nada con la tienda Moda Santa Rosa ni con el
simulador: es su propia carpeta, sin base de datos y sin instalación.
