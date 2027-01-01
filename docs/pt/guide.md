[Български](../bg/guide.md) | [Čeština](../cs/guide.md) | [Dansk](../da/guide.md) | [Deutsch](../de/guide.md) | [Eesti](../et/guide.md) | [Ελληνικά](../el/guide.md) | [English](../first-steps.md) | [Español](../es/guide.md) | [Français](../fr/guide.md) | [Hrvatski](../hr/guide.md) | [Italiano](../it/guide.md) | [Latviešu](../lv/guide.md) | [Lietuvių](../lt/guide.md) | [Magyar](../hu/guide.md) | [Nederlands](../nl/guide.md) | [Polski](../pl/guide.md) | **Português** | [Română](../ro/guide.md) | [Русский](../ru/guide.md) | [Slovenčina](../sk/guide.md) | [Slovenščina](../sl/guide.md) | [Suomi](../fi/guide.md) | [Svenska](../sv/guide.md) | [Українська](../uk/guide.md)

# Guia

[Radio Translator](README.md)

## Instalar

Precisa do Windows 10 ou 11, de um microfone, de cerca de 4 GB livres no disco durante a primeira transferência e, de preferência, de 8 GB de memória.

Escolha a sua língua e o seu rádio. Para um rádio portátil ou de carro que não esteja na lista, escolha **FM handheld or mobile**; para uma estação de onda curta, **HF with SSB**.

A primeira transferência traz todas as línguas de uma vez. Se a ligação cair, carregue outra vez no botão: continua onde parou.

## Ouvir

1. Coloque o rádio perto do microfone e aumente o volume.
2. Carregue em **Listen**. Se o Windows pedir o microfone, permita.
3. Quando alguém para de falar, aparecem as palavras e a tradução em letras grandes. O Morse aparece como letras.

Não tem um rádio à mão? Reproduza no telemóvel uma gravação de voz ou de Morse, ao lado do computador.

## Ligue o seu rádio

- **Microfone:** não é preciso comprar nada. Mantenha o altifalante a um ou dois palmos, alto mas sem distorção.
- **Cabo de áudio:** da saída de altifalante ou auscultadores do rádio para a entrada de linha de uma placa de som. Baixe totalmente o volume antes de ligar e depois suba-o devagar. Escolha a placa em **Sound from**.
- **USB:** um rádio com áudio USB próprio, ou uma interface como Digirig ou SignaLink.
- **Cabo de programação:** não transporta som, por isso a aplicação não consegue ouvir por ele.

## Vista avançada

![Vista avançada](images/advanced.webp)

A aplicação está em inglês e grego, por isso os nomes abaixo estão em inglês.

- **Sound from**: o microfone ou a placa de som a ouvir
- **Radio type**: ajusta o silenciador automático para FM ou SSB
- **Sensitivity**: mais alto apanha vozes mais fracas, e também mais ruído
- **Voice filter**: remove zumbido e chiado fora da voz
- **Spoken language**: automática, ou a língua que espera. Escolha grego se só for ouvir grego
- **Frequency (MHz)**: escrita ao lado de cada linha nova
- **Translate a recording**: abre um ficheiro de som, como WAV ou MP3
- **Save log**: guarda todas as linhas num ficheiro de texto
- **Clear lines**: limpa o ecrã

## Problemas

- **O microfone não funciona:** nas definições do Windows, em privacidade, permita que as aplicações de ambiente de trabalho usem o microfone.
- **Não aparece texto:** espere por uma pausa e depois aumente **Sensitivity**. Só ruído não dá texto.
- **O texto está errado:** aproxime o rádio ou use um cabo. Confirme de ouvido nomes, indicativos e números.
- **Está lenta:** a primeira linha demora mais, e o grego exige mais trabalho. Feche outros programas.
- **A transferência parou:** verifique a internet e o espaço livre no disco e carregue outra vez no botão.

## Privacidade e internet

O som, o texto e as traduções ficam no seu computador. A aplicação bloqueia a sua própria ligação à internet e só a abre para transferir as línguas e, quando carrega em **Check for updates** em **Settings**, para procurar uma versão mais recente.

A aplicação nunca guarda som. Só guarda texto quando carrega em **Save log**.

Para remover tudo, desinstale a aplicação e apague a pasta `%APPDATA%\Radio Translator`.
