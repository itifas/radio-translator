[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | [Português](../pt/README.md) | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | **Suomi** | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Aseta radio tietokoneen viereen ja lue omalla kielelläsi, mitä se sanoo.

Sovellus ymmärtää 25 puhuttua kieltä ja morseaakkosia. Kaikki toimii omalla tietokoneellasi: ei tiliä, ei pilveä, eikä ääni lähde siitä koskaan.

![Näyttösi](images/simple.webp)

> [!NOTE]
> Tämä on varhainen versio Windows 10:lle ja 11:lle. Varaudu virheisiin ja [kerro, mitä löydät](https://github.com/itifas/radio-translator/issues).
>
> Kukaan tätä kieltä puhuva ei ole vielä tarkistanut käännöstä. [Englanninkielinen teksti](../../README.md) on ensisijainen, ja korjaukset ovat [tervetulleita](https://github.com/itifas/radio-translator/issues).

## Aloita neljässä vaiheessa

1. **Lataa** `Radio-Translator-Setup` [Releases-sivulta](https://github.com/itifas/radio-translator/releases) ja avaa se. Windows voi varoittaa, koska sovellusta ei ole vielä allekirjoitettu: valitse **Lisätietoja** ja sitten **Suorita joka tapauksessa**.
2. **Valitse** kieli, jolla haluat lukea, ja radiosi. Jos sitä ei ole luettelossa, kirjoita sen nimi.
3. **Odota** ensimmäistä latausta, noin 1,5 Gt. Se tehdään vain kerran.
4. Paina **Kuuntele** ja lisää radion äänenvoimakkuutta.

[Opas](guide.md) selittää jokaisen näytön.

## Kutsut ja lokikirja

Jokainen rivi alkaa aseman kutsulla, tai tekstillä **Asema 1**, kunnes sovellus on kuullut kutsun. Kun asema sanoo sen, myös sen aiemmat rivit muuttuvat.

**Lokikirja** kerää asemat itse, ajan ja taajuuden kanssa, ja säilyttää ne, kunnes poistat ne. **Tallenna lokikirja** luo tiedoston Exceliä varten.

## Näin se toimii

![Näin se toimii: Radiosi → Mikrofoni / Äänikortti → Lähetyksen löytäminen → Morse vai puhe? → Kirjainten lukeminen / Sanojen kirjoittaminen, Kääntäminen kielellesi → Näyttösi](images/how-it-works.svg)

Jokainen vaihe tapahtuu tietokoneellasi. Sovellus vain vastaanottaa: se ei voi koskaan saada radiotasi lähettämään.

## Tunnetut rajoitukset

- Sitä ei ole vielä testattu oikealla radiolla, vain puhelimen kaiuttimella, äänitteillä ja tietokoneäänillä.
- Englanti ja venäjä toimivat näissä testeissä hyvin. Useimpia muita kieliä on testattu vähän tai ei lainkaan.
- Kreikka käyttää toista, hitaampaa mallia. Se tekee yhä virheitä.
- Käännös voi jopa sanoa päinvastaista kuin mitä sanottiin. Alkuperäiset sanat näytetään aina.

## Kuuntele vastuullisesti

Käytä sovellusta radioamatööritoimintaan ja julkisiin lähetyksiin. Monissa maissa on laitonta kuunnella, tallentaa tai jakaa muiden yksityistä viestintää. Tarkista oman maasi säännöt, äläkä koskaan luota automaattiseen tekstiin hätätilanteessa.

Suunnitelmat, lähteet, lisenssi ja ohjeet kehittäjille ovat [englanninkielisessä README-tiedostossa](../../README.md).
