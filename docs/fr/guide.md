[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | **Français** | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Guide

[Radio Translator](README.md)

## Installer

Il vous faut Windows 10 ou 11, un microphone, environ 4 Go d'espace disque libre pendant le premier téléchargement et, de préférence, 8 Go de mémoire.

Choisissez votre langue et votre radio. Pour une radio portable ou mobile qui n'est pas dans la liste, choisissez **FM handheld or mobile** ; pour une station ondes courtes, **HF with SSB**.

Le premier téléchargement apporte toutes les langues d'un coup. Si la connexion est coupée, appuyez de nouveau sur le bouton : il reprend là où il s'est arrêté.

## Écouter

1. Placez la radio près du microphone et montez le son.
2. Appuyez sur **Listen**. Si Windows demande l'accès au microphone, acceptez.
3. Quand la personne cesse de parler, les paroles apparaissent, avec la traduction en grandes lettres. Le Morse apparaît sous forme de lettres.

Pas de radio sous la main ? Faites jouer un enregistrement de voix ou de Morse par votre téléphone, à côté de l'ordinateur.

## Brancher votre radio

- **Microphone :** rien à acheter. Gardez le haut-parleur à une ou deux largeurs de main, fort mais sans distorsion.
- **Câble audio :** de la sortie haut-parleur ou casque de la radio à l'entrée ligne d'une carte son. Baissez complètement le volume avant de brancher, puis montez-le lentement. Choisissez la carte sous **Sound from**.
- **USB :** une radio avec son propre audio USB, ou une interface comme Digirig ou SignaLink.
- **Câble de programmation :** il ne transporte pas de son, l'application ne peut donc pas écouter par lui.

## Vue avancée

![Vue avancée](images/advanced.webp)

L'application elle-même est en anglais et en grec, c'est pourquoi les noms ci-dessous sont en anglais.

- **Sound from**: le microphone ou la carte son à écouter
- **Radio type**: adapte le squelch automatique à la FM ou à la SSB
- **Sensitivity**: plus haut, il capte les voix plus faibles, mais aussi plus de bruit
- **Voice filter**: enlève le ronflement et le souffle autour de la voix
- **Spoken language**: automatique, ou la langue attendue. Choisissez le grec si vous n'entendrez que du grec
- **Frequency (MHz)**: écrite à côté de chaque nouvelle ligne
- **Translate a recording**: ouvre un fichier son, par exemple WAV ou MP3
- **Save log**: enregistre toutes les lignes dans un fichier texte
- **Clear lines**: vide l'écran

## Problèmes

- **Le microphone ne fonctionne pas :** dans les paramètres de Windows, sous confidentialité, autorisez les applications de bureau à utiliser le microphone.
- **Aucun texte n'apparaît :** attendez une pause, puis augmentez **Sensitivity**. Le bruit seul ne donne pas de texte.
- **Le texte est faux :** rapprochez la radio ou utilisez un câble. Vérifiez à l'oreille les noms, les indicatifs et les nombres.
- **C'est lent :** la première ligne prend plus de temps, et le grec demande plus de calcul. Fermez les autres programmes.
- **Le téléchargement s'est arrêté :** vérifiez internet et l'espace disque libre, puis appuyez de nouveau sur le bouton.

## Vie privée et internet

Le son, le texte et les traductions restent sur votre ordinateur. L'application bloque sa propre connexion internet et ne l'ouvre que pour télécharger les langues et, quand vous appuyez sur **Check for updates** dans **Settings**, pour chercher une version plus récente.

L'application n'enregistre jamais le son. Elle n'enregistre le texte que si vous appuyez sur **Save log**.

Pour tout supprimer, désinstallez l'application et effacez le dossier `%APPDATA%\Radio Translator`.
