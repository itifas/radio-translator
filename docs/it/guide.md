[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | **Italiano** | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Guida

[Radio Translator](README.md)

## Installare

Ti servono Windows 10 o 11, un microfono, circa 4 GB liberi sul disco durante il primo download e, meglio, 8 GB di memoria.

Scegli la lingua e la radio. Per una radio portatile o da auto che non è nell'elenco scegli **FM, portatile o veicolare**, per una stazione a onde corte **HF con SSB**.

Il primo download porta tutte le lingue insieme. Se la connessione cade, premi di nuovo il pulsante: riprende da dove si era fermato.

## Ascoltare

1. Metti la radio vicino al microfono e alza il volume.
2. Premi **Ascolta**. Se Windows chiede il microfono, consentilo.
3. Quando qualcuno smette di parlare, appaiono le parole e la traduzione in lettere grandi. Il Morse appare come lettere.

Non hai una radio a portata di mano? Riproduci dal telefono una registrazione di voce o di Morse, accanto al computer.

## Collega la tua radio

- **Microfono:** niente da comprare. Tieni l'altoparlante a uno o due palmi, forte ma senza distorsione.
- **Cavo audio:** dall'uscita altoparlante o cuffie della radio all'ingresso di linea di una scheda audio. Abbassa del tutto il volume prima di collegarlo, poi alzalo lentamente. Scegli la scheda in **Audio da**.
- **USB:** una radio con audio USB proprio, o un'interfaccia come Digirig o SignaLink.
- **Cavo di programmazione:** non trasporta audio, quindi l'app non può ascoltare da lì.

## Nominativi e logbook

Ogni riga inizia con il nominativo della stazione, o con **Stazione 1** finché l’app non lo ha sentito. Quando la stazione lo dice, cambiano anche le sue righe precedenti. Un punto interrogativo significa che l’app non è sicura. Premi un nominativo per correggerlo.

Il **Logbook** raccoglie da solo le stazioni, con ora e frequenza, e le conserva finché non le elimini. **Salva logbook** crea un file per Excel.

## Vista avanzata

![Vista avanzata](images/advanced.webp)

- **Audio da**: il microfono o la scheda audio da ascoltare
- **Tipo di radio**: adatta lo squelch automatico a FM o SSB
- **Sensibilità**: più alto cattura voci più deboli, e anche più rumore
- **Filtro voce**: toglie ronzio e fruscio fuori dalla voce
- **Lingua parlata**: automatica, o la lingua che ti aspetti. Scegli greco se sentirai solo greco
- **Frequenza (MHz)**: scritta accanto a ogni nuova riga
- **Traduci una registrazione**: apre un file audio, per esempio WAV o MP3
- **Salva testo**: salva tutte le righe in un file di testo
- **Cancella righe**: svuota lo schermo

## Problemi

- **Il microfono non funziona:** nelle impostazioni di Windows, sotto privacy, consenti alle app desktop di usare il microfono.
- **Non appare testo:** aspetta una pausa, poi aumenta **Sensibilità**. Il solo rumore non dà testo.
- **Il testo è sbagliato:** avvicina la radio o usa un cavo. Controlla a orecchio nomi, nominativi e numeri.
- **È lenta:** la prima riga richiede più tempo, e il greco più lavoro. Chiudi gli altri programmi.
- **Il download si è fermato:** controlla internet e lo spazio libero, poi premi di nuovo il pulsante.

## Privacy e internet

Audio, testo e traduzioni restano sul tuo computer. L'app blocca la propria connessione a internet e la apre solo per scaricare le lingue e, quando premi **Cerca aggiornamenti** in **Impostazioni**, per cercare una versione più recente.

L'app non salva mai l'audio. Salva il testo solo quando premi **Salva testo**. Solo il logbook viene conservato da solo, su questo computer, finché non lo elimini.

Per togliere tutto, disinstalla l'app ed elimina la cartella `%APPDATA%\Radio Translator`.
