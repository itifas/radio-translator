[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | **Français** | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Posez votre radio à côté de l'ordinateur et lisez ce qu'elle dit, dans votre langue.

L'application comprend 25 langues parlées et le code Morse. Tout fonctionne sur votre ordinateur : pas de compte, pas de cloud, et le son n'en sort jamais.

![Votre écran](images/simple.webp)

> [!NOTE]
> Ceci est une première version pour Windows 10 et 11. Attendez-vous à des erreurs et [signalez ce que vous trouvez](https://github.com/itifas/radio-translator/issues).
>
> Cette traduction n'a pas encore été vérifiée par une personne qui parle la langue. Le [texte anglais](../../README.md) fait référence, et les corrections sont [bienvenues](https://github.com/itifas/radio-translator/issues).

## Commencer en quatre étapes

1. **Téléchargez** `Radio-Translator-Setup` depuis [Releases](https://github.com/itifas/radio-translator/releases) et ouvrez-le. Windows peut afficher un avertissement, car l'application n'est pas encore signée : choisissez **Informations complémentaires**, puis **Exécuter quand même**.
2. **Choisissez** la langue dans laquelle vous voulez lire, et votre radio. Si elle n'est pas dans la liste, tapez son nom.
3. **Attendez** le premier téléchargement, environ 1,5 Go. Il n'a lieu qu'une fois.
4. Appuyez sur **Écouter** et montez le son de la radio.

Le [guide](guide.md) explique chaque écran.

## Indicatifs et carnet de trafic

Chaque ligne commence par l’indicatif de la station, ou par **Station 1** tant que l’application ne l’a pas entendu. Dès que la station le donne, ses lignes précédentes changent aussi.

Le **Carnet de trafic** rassemble tout seul les stations, avec l’heure et la fréquence, et les garde jusqu’à ce que vous les supprimiez. **Enregistrer le carnet** crée un fichier pour Excel.

## Comment ça marche

![Comment ça marche: Votre radio → Microphone / Carte son → Repérer l'émission → Morse ou voix ? → Lire les lettres / Écrire les paroles, Traduire dans votre langue → Votre écran](images/how-it-works.svg)

Chaque étape se passe sur votre ordinateur. L'application ne fait que recevoir : elle ne peut jamais faire émettre votre radio.

## Limites connues

- Elle n'a pas encore été testée avec une vraie radio, seulement avec le haut-parleur d'un téléphone, des enregistrements et des voix de synthèse.
- L'anglais et le russe ont bien fonctionné dans ces tests. La plupart des autres langues ont été peu ou pas testées.
- Le grec utilise un second modèle, plus lent. Il fait encore des erreurs.
- Une traduction peut même dire le contraire de ce qui a été dit. Les paroles d'origine sont toujours affichées.

## Écoutez de façon responsable

Utilisez-la pour le radioamateurisme et les émissions publiques. Dans de nombreux pays, il est illégal d'écouter, d'enregistrer ou de partager les communications privées d'autrui. Vérifiez les règles de votre pays et ne vous fiez jamais à un texte automatique en cas d'urgence.

Les projets, les crédits, la licence et les notes pour développeurs se trouvent dans le [README anglais](../../README.md).
