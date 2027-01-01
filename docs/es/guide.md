[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | **Español** | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Guía

[Radio Translator](README.md)

## Instalar

Necesitas Windows 10 u 11, un micrófono, unos 4 GB de espacio libre en el disco durante la primera descarga y, mejor, 8 GB de memoria.

Elige tu idioma y tu radio. Para una radio portátil o de coche que no esté en la lista, elige **FM handheld or mobile**; para una estación de onda corta, **HF with SSB**.

La primera descarga trae todos los idiomas a la vez. Si se corta la conexión, pulsa otra vez el botón: continúa donde se quedó.

## Escuchar

1. Pon la radio cerca del micrófono y sube el volumen.
2. Pulsa **Listen**. Si Windows pide permiso para el micrófono, acéptalo.
3. Cuando alguien deja de hablar, aparecen las palabras y la traducción en letras grandes. El Morse aparece como letras.

¿No tienes una radio a mano? Reproduce en el teléfono una grabación de voz o de Morse, junto al ordenador.

## Conecta tu radio

- **Micrófono:** no hay que comprar nada. Mantén el altavoz a uno o dos palmos, alto pero sin distorsión.
- **Cable de audio:** de la salida de altavoz o auriculares de la radio a la entrada de línea de una tarjeta de sonido. Baja del todo el volumen antes de conectarlo y súbelo después poco a poco. Elige la tarjeta en **Sound from**.
- **USB:** una radio con audio USB propio, o una interfaz como Digirig o SignaLink.
- **Cable de programación:** no lleva sonido, así que la aplicación no puede escuchar por él.

## Vista avanzada

![Vista avanzada](images/advanced.webp)

La aplicación está en inglés y griego, por eso los nombres de abajo están en inglés.

- **Sound from**: el micrófono o la tarjeta de sonido que se escucha
- **Radio type**: ajusta el silenciador automático para FM o SSB
- **Sensitivity**: más alto capta voces más débiles, y también más ruido
- **Voice filter**: quita el zumbido y el siseo fuera de la voz
- **Spoken language**: automático, o el idioma que esperas. Elige griego si solo vas a oír griego
- **Frequency (MHz)**: se escribe junto a cada línea nueva
- **Translate a recording**: abre un archivo de sonido, como WAV o MP3
- **Save log**: guarda todas las líneas en un archivo de texto
- **Clear lines**: vacía la pantalla

## Problemas

- **El micrófono no funciona:** en la configuración de Windows, en privacidad, permite que las aplicaciones de escritorio usen el micrófono.
- **No aparece texto:** espera a que haya una pausa y luego sube **Sensitivity**. El ruido solo no da texto.
- **El texto está mal:** acerca la radio o usa un cable. Comprueba de oído los nombres, los indicativos y los números.
- **Va lento:** la primera línea tarda más, y el griego necesita más trabajo. Cierra otros programas.
- **La descarga se detuvo:** revisa internet y el espacio libre en el disco, y pulsa otra vez el botón.

## Privacidad e internet

El sonido, el texto y las traducciones se quedan en tu ordenador. La aplicación bloquea su propia conexión a internet y solo la abre para descargar los idiomas y, cuando pulsas **Check for updates** en **Settings**, para buscar una versión más nueva.

La aplicación nunca guarda sonido. Solo guarda texto cuando pulsas **Save log**.

Para quitarlo todo, desinstala la aplicación y borra la carpeta `%APPDATA%\Radio Translator`.
