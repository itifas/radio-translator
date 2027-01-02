[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | [Português](../pt/guide.md) | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | **Suomi** | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Opas

[Radio Translator](README.md)

## Asennus

Tarvitset Windows 10:n tai 11:n, mikrofonin, noin 4 Gt vapaata levytilaa ensimmäisen latauksen ajaksi ja mieluiten 8 Gt muistia.

Valitse kieli ja radio. Jos käsi- tai autoradiosi ei ole luettelossa, valitse **FM, käsi- tai autoradio**, ja lyhytaaltoasemalle **HF ja SSB**.

Ensimmäinen lataus tuo kaikki kielet kerralla. Jos yhteys katkeaa, paina painiketta uudelleen: lataus jatkuu siitä, mihin se jäi.

## Kuuntelu

1. Aseta radio lähelle mikrofonia ja lisää äänenvoimakkuutta.
2. Paina **Kuuntele**. Jos Windows kysyy mikrofonista, salli se.
3. Kun puhuja lopettaa, sanat tulevat näkyviin ja käännös suurin kirjaimin. Morse näkyy kirjaimina.

Eikö radiota ole käsillä? Toista puhelimella puhe- tai morseäänite tietokoneen vieressä.

## Radion liittäminen

- **Mikrofoni:** mitään ei tarvitse ostaa. Pidä kaiutin yhden tai kahden kämmenen leveyden päässä, kovalla mutta ilman säröä.
- **Äänijohto:** radion kaiutin- tai kuulokelähdöstä äänikortin linjatuloon. Käännä äänenvoimakkuus aivan pienelle ennen liittämistä ja nosta sitä sitten hitaasti. Valitse kortti kohdasta **Äänilähde**.
- **USB:** radio, jossa on oma USB-ääni, tai liitäntälaite, kuten Digirig tai SignaLink.
- **Ohjelmointijohto:** se ei siirrä ääntä, joten sovellus ei voi kuunnella sen kautta.

## Kutsut ja lokikirja

Jokainen rivi alkaa aseman kutsulla, tai tekstillä **Asema 1**, kunnes sovellus on kuullut kutsun. Kun asema sanoo sen, myös sen aiemmat rivit muuttuvat. Kysymysmerkki tarkoittaa, että sovellus ei ole varma. Korjaa kutsu painamalla sitä.

**Lokikirja** kerää asemat itse, ajan ja taajuuden kanssa, ja säilyttää ne, kunnes poistat ne. **Tallenna lokikirja** luo tiedoston Exceliä varten.

## Laajennettu näkymä

![Laajennettu näkymä](images/advanced.webp)

- **Äänilähde**: mikrofoni tai äänikortti, jota kuunnellaan
- **Radion tyyppi**: säätää automaattisen kohinasalvan FM:lle tai SSB:lle
- **Herkkyys**: suurempi arvo poimii heikomman puheen, mutta myös enemmän kohinaa
- **Puhesuodatin**: poistaa huminan ja kohinan äänen ulkopuolelta
- **Puhuttu kieli**: automaattinen tai kieli, jota odotat. Valitse kreikka, jos kuulet vain kreikkaa
- **Taajuus (MHz)**: kirjoitetaan jokaisen uuden rivin viereen
- **Käännä äänite**: avaa äänitiedoston, esimerkiksi WAV tai MP3
- **Tallenna teksti**: tallentaa kaikki rivit tekstitiedostoon
- **Tyhjennä rivit**: tyhjentää näytön

## Ongelmat

- **Mikrofoni ei toimi:** salli Windowsin asetusten tietosuojakohdassa työpöytäsovellusten käyttää mikrofonia.
- **Tekstiä ei tule:** odota taukoa ja nosta sitten arvoa **Herkkyys**. Pelkkä kohina ei tuota tekstiä.
- **Teksti on väärin:** siirrä radio lähemmäs tai käytä johtoa. Tarkista nimet, kutsumerkit ja numerot kuuntelemalla.
- **Se on hidas:** ensimmäinen rivi kestää kauemmin, ja kreikka vaatii enemmän laskentaa. Sulje muita ohjelmia.
- **Lataus pysähtyi:** tarkista internetyhteys ja vapaa levytila ja paina painiketta uudelleen.

## Yksityisyys ja internet

Ääni, teksti ja käännökset pysyvät tietokoneellasi. Sovellus estää oman internetyhteytensä ja avaa sen vain kielten lataamista varten sekä, kun painat **Etsi päivityksiä** kohdassa **Asetukset**, uudemman version etsimistä varten.

Sovellus ei koskaan tallenna ääntä. Se tallentaa tekstiä vain, kun painat **Tallenna teksti**. Vain lokikirja tallentuu itsestään, tälle tietokoneelle, kunnes poistat sen.

Jos haluat poistaa kaiken, poista sovelluksen asennus ja kansio `%APPDATA%\Radio Translator`.
