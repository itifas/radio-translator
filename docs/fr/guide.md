[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | **Français** | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Guide

[Radio Translator](README.md)

## Installer

Il vous faut Windows 10 ou 11, un microphone, environ 4 Go d'espace disque libre pendant le premier téléchargement et, de préférence, 8 Go de mémoire.

Choisissez votre langue et votre radio. Pour une radio portable ou mobile qui n'est pas dans la liste, choisissez **FM, portative ou mobile** ; pour une station ondes courtes, **HF avec SSB**.

Le premier téléchargement apporte toutes les langues d'un coup. Si la connexion est coupée, appuyez de nouveau sur le bouton : il reprend là où il s'est arrêté.

## Écouter

1. Placez la radio près du microphone et montez le son.
2. Appuyez sur **Écouter**. Si Windows demande l'accès au microphone, acceptez.
3. Quand la personne cesse de parler, les paroles apparaissent, avec la traduction en grandes lettres. Le Morse apparaît sous forme de lettres.

Pas de radio sous la main ? Faites jouer un enregistrement de voix ou de Morse par votre téléphone, à côté de l'ordinateur.

## Brancher votre radio

- **Microphone :** rien à acheter. Gardez le haut-parleur à une ou deux largeurs de main, fort mais sans distorsion.
- **Câble audio :** de la sortie haut-parleur ou casque de la radio à l'entrée ligne d'une carte son. Baissez complètement le volume avant de brancher, puis montez-le lentement. Choisissez la carte sous **Son depuis**.
- **USB :** une radio avec son propre audio USB, ou une interface comme Digirig ou SignaLink.
- **Câble de programmation :** il ne transporte pas de son, l'application ne peut donc pas écouter par lui.

## Indicatifs et carnet de trafic

Chaque ligne commence par l’indicatif de la station, ou par **Station 1** tant que l’application ne l’a pas entendu. Dès que la station le donne, ses lignes précédentes changent aussi. Un point d’interrogation signifie que l’application n’est pas sûre. Appuyez sur un indicatif pour le corriger.

Le **Carnet de trafic** rassemble tout seul les stations, avec l’heure et la fréquence, et les garde jusqu’à ce que vous les supprimiez. **Enregistrer le carnet** crée un fichier pour Excel.

## Vue avancée

![Vue avancée](images/advanced.webp)

- **Son depuis**: le microphone ou la carte son à écouter
- **Type de radio**: adapte le squelch automatique à la FM ou à la SSB
- **Sensibilité**: plus haut, il capte les voix plus faibles, mais aussi plus de bruit
- **Filtre de voix**: enlève le ronflement et le souffle autour de la voix
- **Langue parlée**: automatique, ou la langue attendue. Choisissez le grec si vous n'entendrez que du grec
- **Fréquence (MHz)**: écrite à côté de chaque nouvelle ligne
- **Traduire un enregistrement**: ouvre un fichier son, par exemple WAV ou MP3
- **Enregistrer le texte**: enregistre toutes les lignes dans un fichier texte
- **Effacer les lignes**: vide l'écran

## Problèmes

- **Le microphone ne fonctionne pas :** dans les paramètres de Windows, sous confidentialité, autorisez les applications de bureau à utiliser le microphone.
- **Aucun texte n'apparaît :** attendez une pause, puis augmentez **Sensibilité**. Le bruit seul ne donne pas de texte.
- **Le texte est faux :** rapprochez la radio ou utilisez un câble. Vérifiez à l'oreille les noms, les indicatifs et les nombres.
- **C'est lent :** la première ligne prend plus de temps, et le grec demande plus de calcul. Fermez les autres programmes.
- **Le téléchargement s'est arrêté :** vérifiez internet et l'espace disque libre, puis appuyez de nouveau sur le bouton.

## Vie privée et internet

Le son, le texte et les traductions restent sur votre ordinateur. L'application bloque sa propre connexion internet et ne l'ouvre que pour télécharger les langues et, quand vous appuyez sur **Chercher une mise à jour** dans **Réglages**, pour chercher une version plus récente.

L'application n'enregistre jamais le son. Elle n'enregistre le texte que si vous appuyez sur **Enregistrer le texte**. Seul le carnet de trafic est conservé automatiquement, sur cet ordinateur, jusqu’à ce que vous le supprimiez.

Pour tout supprimer, désinstallez l'application et effacez le dossier `%APPDATA%\Radio Translator`.
