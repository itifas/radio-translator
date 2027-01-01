[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | **Suomi** | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Opas

[Radio Translator](README.md)

## Asennus

Tarvitset Windows 10:n tai 11:n, mikrofonin, noin 4 Gt vapaata levytilaa ensimmäisen latauksen ajaksi ja mieluiten 8 Gt muistia.

Valitse kieli ja radio. Jos käsi- tai autoradiosi ei ole luettelossa, valitse **FM handheld or mobile**, ja lyhytaaltoasemalle **HF with SSB**.

Ensimmäinen lataus tuo kaikki kielet kerralla. Jos yhteys katkeaa, paina painiketta uudelleen: lataus jatkuu siitä, mihin se jäi.

## Kuuntelu

1. Aseta radio lähelle mikrofonia ja lisää äänenvoimakkuutta.
2. Paina **Listen**. Jos Windows kysyy mikrofonista, salli se.
3. Kun puhuja lopettaa, sanat tulevat näkyviin ja käännös suurin kirjaimin. Morse näkyy kirjaimina.

Eikö radiota ole käsillä? Toista puhelimella puhe- tai morseäänite tietokoneen vieressä.

## Radion liittäminen

- **Mikrofoni:** mitään ei tarvitse ostaa. Pidä kaiutin yhden tai kahden kämmenen leveyden päässä, kovalla mutta ilman säröä.
- **Äänijohto:** radion kaiutin- tai kuulokelähdöstä äänikortin linjatuloon. Käännä äänenvoimakkuus aivan pienelle ennen liittämistä ja nosta sitä sitten hitaasti. Valitse kortti kohdasta **Sound from**.
- **USB:** radio, jossa on oma USB-ääni, tai liitäntälaite, kuten Digirig tai SignaLink.
- **Ohjelmointijohto:** se ei siirrä ääntä, joten sovellus ei voi kuunnella sen kautta.

## Laajennettu näkymä

![Laajennettu näkymä](images/advanced.webp)

Itse sovellus on englanniksi ja kreikaksi, joten alla olevat nimet ovat englanniksi.

- **Sound from**: mikrofoni tai äänikortti, jota kuunnellaan
- **Radio type**: säätää automaattisen kohinasalvan FM:lle tai SSB:lle
- **Sensitivity**: suurempi arvo poimii heikomman puheen, mutta myös enemmän kohinaa
- **Voice filter**: poistaa huminan ja kohinan äänen ulkopuolelta
- **Spoken language**: automaattinen tai kieli, jota odotat. Valitse kreikka, jos kuulet vain kreikkaa
- **Frequency (MHz)**: kirjoitetaan jokaisen uuden rivin viereen
- **Translate a recording**: avaa äänitiedoston, esimerkiksi WAV tai MP3
- **Save log**: tallentaa kaikki rivit tekstitiedostoon
- **Clear lines**: tyhjentää näytön

## Ongelmat

- **Mikrofoni ei toimi:** salli Windowsin asetusten tietosuojakohdassa työpöytäsovellusten käyttää mikrofonia.
- **Tekstiä ei tule:** odota taukoa ja nosta sitten arvoa **Sensitivity**. Pelkkä kohina ei tuota tekstiä.
- **Teksti on väärin:** siirrä radio lähemmäs tai käytä johtoa. Tarkista nimet, kutsumerkit ja numerot kuuntelemalla.
- **Se on hidas:** ensimmäinen rivi kestää kauemmin, ja kreikka vaatii enemmän laskentaa. Sulje muita ohjelmia.
- **Lataus pysähtyi:** tarkista internetyhteys ja vapaa levytila ja paina painiketta uudelleen.

## Yksityisyys ja internet

Ääni, teksti ja käännökset pysyvät tietokoneellasi. Sovellus estää oman internetyhteytensä ja avaa sen vain kielten lataamista varten sekä, kun painat **Check for updates** kohdassa **Settings**, uudemman version etsimistä varten.

Sovellus ei koskaan tallenna ääntä. Se tallentaa tekstiä vain, kun painat **Save log**.

Jos haluat poistaa kaiken, poista sovelluksen asennus ja kansio `%APPDATA%\Radio Translator`.
