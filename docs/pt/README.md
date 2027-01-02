[Български](../bg/README.md) | [Čeština](../cs/README.md) | [Dansk](../da/README.md) | [Deutsch](../de/README.md) | [Eesti](../et/README.md) | [Ελληνικά](../el/README.md) | [English](../../README.md) | [Español](../es/README.md) | [Français](../fr/README.md) | [Hrvatski](../hr/README.md) | [Italiano](../it/README.md) | [Latviešu](../lv/README.md) | [Lietuvių](../lt/README.md) | [Magyar](../hu/README.md) | [Nederlands](../nl/README.md) | [Polski](../pl/README.md) | **Português** | [Română](../ro/README.md) | [Русский](../ru/README.md) | [Slovenčina](../sk/README.md) | [Slovenščina](../sl/README.md) | [Suomi](../fi/README.md) | [Svenska](../sv/README.md) | [Українська](../uk/README.md)

# Radio Translator

Coloque o rádio ao lado do computador e leia o que ele diz, na sua língua.

Entende 25 línguas faladas e código Morse. Tudo funciona no seu computador: sem conta, sem nuvem, e o som nunca sai dele.

![O seu ecrã](images/simple.webp)

> [!NOTE]
> Esta é uma versão inicial para Windows 10 e 11. Conte com erros e [diga-nos o que encontrar](https://github.com/itifas/radio-translator/issues).
>
> Ninguém que fale esta língua verificou ainda esta tradução. O [texto em inglês](../../README.md) é a referência, e as correções são [bem-vindas](https://github.com/itifas/radio-translator/issues).

## Comece em quatro passos

1. **Transfira** o `Radio-Translator-Setup` em [Releases](https://github.com/itifas/radio-translator/releases) e abra-o. O Windows pode avisar, porque a aplicação ainda não está assinada: escolha **Mais informações** e depois **Executar mesmo assim**.
2. **Escolha** a língua em que quer ler e o seu rádio. Se não estiver na lista, escreva o nome.
3. **Espere** pela primeira transferência, cerca de 1,5 GB. Só acontece uma vez.
4. Carregue em **Ouvir** e aumente o volume do rádio.

O [guia](guide.md) explica cada ecrã.

## Indicativos e livro de registo

Cada linha começa com o indicativo da estação, ou com **Estação 1** enquanto a aplicação não o ouviu. Quando a estação o diz, mudam também as suas linhas anteriores.

O **Livro de registo** junta as estações sozinho, com hora e frequência, e guarda-as até as apagar. **Guardar livro** cria um ficheiro para Excel.

## Como funciona

![Como funciona: O seu rádio → Microfone / Placa de som → Encontrar a transmissão → Morse ou voz? → Ler as letras / Escrever as palavras, Traduzir para a sua língua → O seu ecrã](images/how-it-works.svg)

Cada passo acontece no seu computador. A aplicação só recebe: nunca pode fazer o seu rádio transmitir.

## Limites conhecidos

- Ainda não foi testada com um rádio real, só com o altifalante de um telemóvel, gravações e vozes sintéticas.
- O inglês e o russo funcionaram bem nesses testes. A maioria das outras línguas foi pouco ou nada testada.
- O grego usa um segundo modelo, mais lento. Ainda comete erros.
- Uma tradução pode até dizer o contrário do que foi dito. As palavras originais aparecem sempre.

## Ouça com responsabilidade

Use-a para radioamadorismo e emissões públicas. Em muitos países é ilegal ouvir, gravar ou partilhar comunicações privadas de outras pessoas. Verifique as regras do seu país e nunca confie em texto automático numa emergência.

Os planos, os créditos, a licença e as notas para programadores estão no [README em inglês](../../README.md).
