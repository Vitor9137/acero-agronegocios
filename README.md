# Acero Agronegócios: landing page

Site estático (HTML + CSS + JS) de uma página só, montado a partir do briefing "Programação Completa Site Acero" (8/12/2026).
Usa a mesma base visual e as mesmas animações do site do Ed Faria: GSAP + ScrollTrigger, já incluídos em `assets/js/vendor`.

Para ver, abra `index.html` no navegador. Para pular a animação de abertura, use `index.html?nointro`.

## Estrutura
Tudo fica em `index.html`, nesta ordem:

Cabeçalho → Capa (foto + chamada) → Sobre a Acero (manifesto, Somos a Acero, Acero em números, Nossa história, Palavra da diretoria, Diretrizes) → Soluções → Unidades → Eventos, projetos e pessoas (fotos) → Instagram → Trabalhe Conosco → Parceiros → Rodapé.

- **Menu**: âncoras para Sobre a Acero, Soluções, Unidades, Instagram e Trabalhe Conosco.
  - O item da seção visível fica marcado.
  - O botão "Fale com um consultor" leva ao seletor de unidades, assim como o atalho flutuante e o botão do rodapé.
  - No celular, o menu é recolhível e o botão continua visível no topo.
- **Páginas antigas**: `quem-somos.html`, `solucoes.html`, `unidades.html`, `conteudos.html` e `contato.html` só redirecionam para a seção correspondente da landing.
- **Link direto para uma unidade**: `index.html#unidade-jaiba` (também `bambui`, `barbacena`, `bom-despacho`, `carmopolis`, `coimbra`, `ceasa`, `curvelo` e `lagoa-dourada`).
- **Removidos**, conforme o briefing: cases, "Últimos vídeos" e a lista de artigos. A área de conteúdos virou o bloco do Instagram.

## Visual
- **Cores (1ª rodada de alterações da cliente)**:
  - Verde: só o Verde Acero `#84BD00`.
  - Nada de preto: títulos e textos usam o grafite `#49494D`.
  - Fundos claros: branco ou o cinza-claro da marca `#E7E9EC`.
  - Laranja `#E95C20` só em detalhes.
- **Sobre o verde, texto branco**: botões verdes têm texto branco. Nas faixas verdes (capa A, tarja e Unidades), o botão principal fica em grafite.
- **Regras da cliente**:
  - Nenhuma superfície translúcida ou com blur: todos os fundos usam cor sólida.
  - Botões, filtros, cards e campos têm canto de 2px (`--radius`).
- **"Estratégia" com letras vazadas**: a tarja verde fica logo no início do Sobre ("O campo exige mais do que produtos. Exige estratégia."). O texto é branco e só "estratégia" vem em grafite, vazada e sem animação (classe `.hollow`). Na 2ª rodada a faixa ganhou linhas de lavoura convergindo para o horizonte, no lado direito (`.manifesto__field`). Elas usam um verde um pouco mais escuro (sólido) e uma linha branca de destaque, e se desenham quando a faixa entra na tela. As linhas do texto também ganharam mais espaço, para o acento de "estratégia" não encostar em "produtos".
- **Fonte**: Gilroy, que é paga. Por enquanto o site usa a Outfit, de desenho parecido. Veja a nota no topo de `style.css`.

## Fotos
Na 2ª rodada, a cliente enviou as fotos e elas entraram no lugar dos marcadores. Todas foram convertidas para WebP no tamanho em que aparecem.

| Onde | Arquivos |
|---|---|
| Capa | `assets/img/capa/` (foto da equipe, ampliada com IA) |
| Palavra da diretoria | `assets/img/diretoria/`: foto da diretoria abrindo a seção, numa faixa de ponta a ponta (sem legenda, nomes ou cargos) e retrato do Edson (4:5) |
| Soluções (8 cards) | `assets/img/solucoes/`: ilustrações brancas sobre verde, enviadas pela cliente (3:2) |
| Unidades (9 cards) | `assets/img/unidades/`: fachadas (versões "EDITADA 3X2" enviadas) |
| Eventos, projetos e pessoas | `assets/img/fotos/<tema>/` |
| Sobre a Acero | `assets/img/sobre/sobre-equipe.webp`: dia de campo com a tenda da Acero (a mesma foto está na galeria; provisória até chegar uma exclusiva) |
| Instagram (6 blocos) | `assets/img/instagram/`: fotos recortadas em quadrado. Os links ainda levam ao perfil. |

## Unidades
- **Onde estão os dados**: os cards, os botões do seletor e as miniaturas foram gerados a partir dos dados da página oficial de Unidades. Ficam entre `<!--UNITS:START-->` e `<!--UNITS:END-->` em `index.html`.
- **Como editar**: para mudar um endereço ou telefone, edite direto nesse trecho.
- **"Falar com a unidade"**: abre o WhatsApp do primeiro celular da loja, com uma mensagem que já cita a cidade. O outro número aparece como telefone.

## Decisões da 1ª rodada
- **Capa** (2ª rodada): mesma composição da capa do site do Ed Faria. A foto da equipe fica em largura total (`assets/img/capa/`), com título, subtítulo e botões em branco por cima. A foto ocupa a capa inteira e escurece em degradê grafite só embaixo e no canto inferior esquerdo, onde fica o texto. No celular, a foto fica no alto e o texto embaixo. Uma seta no centro, embaixo, leva ao Sobre (`#sobre`). O título fica em caixa alta, em duas linhas, com grifo verde em "produtor rural". Acima dele vem a linha de apoio "Acero Agronegócios · Minas Gerais", com o quadradinho laranja. A foto tem tom grafite e um zoom lento (desligado para quem prefere menos movimento). A foto enviada tem só 1077x587 px, então é preciso pedir o arquivo original para ganhar nitidez em telas grandes.
- **Eventos, projetos e pessoas** (2ª rodada): galeria de fotos no modelo da do site do Ed Faria. Tem filtros por tema (Acero na Escola, Campo em Pauta, Dia de Campo, Feiras e Pessoas), fotos em colunas e foto ampliada ao clicar, com setas, teclado e arrastar no celular. As fotos ficam em `assets/img/fotos/<tema>/`: `NN.webp` (até 1600 px) e `NN-720.webp` (miniatura). Para incluir uma foto, copie um `<figure>` da seção `#fotos` e ajuste o `data-cat`. O botão "Acero na Escola" está oculto (`hidden`) até chegarem as fotos desse tema.
- **Parceiros**: só o carrossel de logos, perto do rodapé. Os banners de produto que ficavam abaixo da capa saíram em 15/12/2026. Para voltar, reverta o commit "Remove os banners de produto dos parceiros".
- **Instagram**: fundo cinza-claro.

## 3ª rodada (15/12/2026)
- **Faixa verde do manifesto**: ficou bem mais baixa, com a frase em duas linhas no computador.
- **Ficha de emprego**: o formulário de Trabalhe Conosco agora traz todos os campos do PDF "Formulário de solicitação de emprego", na mesma ordem. Saíram o download da ficha, o anexo em PDF e o espaço da foto da equipe.
  - "Qual curso?" só aparece para ensino superior ou pós. "Qual horário?" só aparece para quem estuda.
  - Os nomes dos campos (`name`) são os mesmos usados pelo script de envio. Se mudar um, mude no outro.

## Pendências (validar com a Acero antes de publicar)
1. **Acero em números**: 2002, 9 lojas, +300 municípios e ~100 veículos vêm do site atual. O selo "Números a confirmar" (`.pending`) deve sair depois da confirmação.
2. **Unidades**:
   - Confirmar os dias da semana e os feriados de cada loja.
   - Confirmar quais números recebem WhatsApp.
   - Confirmar a localização de cada loja no Maps.
   - Hoje o "Como chegar" busca o endereço no Google Maps.
3. **Trabalhe Conosco**:
   - **Envio por e-mail**: falta o endereço que vai receber as candidaturas. Depois de ligar o envio, preencha `TRABALHE_ENDPOINT` em `assets/js/main.js`. Até lá, o formulário valida os campos e avisa que nada foi enviado.
   - **Campos obrigatórios**: confirmar com o RH. Hoje são cargo, nome, nascimento, celular, e-mail, cidade, estado, formação, banco de talentos e Política de Privacidade. CPF, RG e CNH são opcionais.
   - **Assinatura**: a ficha em papel pede assinatura. No site ela não existe; confirmar se o RH precisa.
4. **Instagram**: os 6 blocos já têm as fotos enviadas pela cliente, mas ainda levam ao perfil, não ao post de cada evento. Depois que a Acero liberar o acesso, eles devem ser trocados pelo feed (até 6 posts recentes, cada um abrindo o post original). O botão "Acompanhe no Instagram" fica como alternativa.
5. **Palavra da diretoria**:
   - Outros diretores entram só com aprovação, com nome e cargo validados.
6. **Depoimentos**: o bloco já está pronto, mas oculto (`hidden`). Ele fica depois de Soluções e reúne Ladislau, Charles e Alexandre. Só publicar se a Acero confirmar e liberar os relatos.
7. **Soluções**: confirmar com o comercial a disponibilidade de cada solução por unidade.
8. **Parceiros**: conferir a lista e a ordem de exibição. O briefing previa uma grade estática, mas ficou o carrossel, por decisão nossa.
9. **Políticas** de privacidade e de cookies: os links ainda apontam para o site atual. Preservar esses endereços na migração.
10. **Marca**: confirmar com o manual vigente a paleta final, a tipografia (licença da Gilroy) e o favicon.
