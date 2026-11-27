# Invitación del bautizo de Briana

## El enlace para invitar

**https://projectnow2025.github.io/bautizo-briana/**

Ese es el que se manda por WhatsApp. Se abre desde cualquier celular, sin cuenta
y sin contraseña. Lleva una marca «noindex», así que no aparece en Google: solo entra
quien tenga el enlace.

- **Bautizo:** sábado 5 de diciembre de 2026, 1:00 p. m., Parroquia San Francisco Javier (Callao).
- **Primera Comunión:** domingo 6 al mediodía, en la misma parroquia (sale como nota al final).

La web es una sola página: el sobre que se abre al tocarlo, la cuenta regresiva,
la familia, la galería de fotos, la ceremonia, la celebración y el mapa.

## Enlaces con el nombre de cada invitada

**https://projectnow2025.github.io/bautizo-briana/generador.html**

Escribes el nombre de la familia y cuántos pases le reservas, y te da un enlace
propio con un botón para enviarlo por WhatsApp. Al abrirlo, la invitación saluda
con su nombre en el sobre. Esa página no sale en buscadores y la lista de enlaces
que creas se guarda solo en el equipo donde la usas.

## Cambiar algo

Todo el contenido está en un solo archivo: `js/config.js` — nombres, fechas,
textos, el enlace del mapa y la lista de fotos. No hace falta tocar nada más.

- **Fotos:** van en `assets/fotos`. Si falta una, sale un marco elegante en su lugar.
- **Música:** `assets/musica/cancion.mp3`. Empieza sola en cuanto tocan el sobre, y
  el botón de la esquina sirve para silenciarla. No puede sonar antes de ese toque:
  los navegadores del celular solo dejan sonar el audio que nace de un toque de la
  persona, y si una página lo intenta al cargar, la silencian sin avisar.
- **La dirección de la casa no se publica**, a propósito: la celebración solo dice
  «a pocos metros de la parroquia». Si la quieres poner, es el campo `direccion`
  dentro de `celebracion`.

Después de editar, esto sube el cambio y la web se actualiza sola en un minuto:

```powershell
git add -A; if ($?) { git commit -m "Cambios en la invitacion" }; if ($?) { git push }
```

## Dónde está publicada y por qué

Está en GitHub Pages, no en Vercel. El 26 de noviembre de 2026 Vercel estaba
rechazando todos los despliegues del equipo `project-now` con
«Payment required · DEPLOYMENT_DISABLED», un bloqueo de la cuenta por límites de
uso. Ese mismo bloqueo tenía caídos `moda-santa-rosa` y `brm-panel`, y hay que
atenderlo entrando a vercel.com.

El repositorio es `projectnow2025/bautizo-briana` y es **público**, porque GitHub
Pages gratuito solo publica repositorios públicos. La web igual no sale en
buscadores, pero el repositorio sí se puede ver desde tu perfil de GitHub.

Si más adelante la quieres mover a Vercel, en esta carpeta:

```powershell
vercel link --yes --project bautizo-briana
```

```powershell
vercel deploy --prod --yes
```

Y hay que cambiar en `index.html` las dos líneas `og:image` y `og:url` por la
dirección nueva: son las que hacen que WhatsApp muestre la fotito y el texto
bonito al pegar el enlace.

## Nota

Este proyecto no comparte nada con la tienda Moda Santa Rosa ni con el simulador:
es su propia carpeta y su propio repositorio, sin base de datos y sin instalación.
