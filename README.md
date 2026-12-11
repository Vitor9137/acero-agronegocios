# Acero Agronegócios: landing page

Site estático (HTML + CSS + JS) de uma página só, montado a partir do briefing "Programação Completa Site Acero" (8/12/2026).
Usa a mesma base visual e as mesmas animações do site do Ed Faria: GSAP + ScrollTrigger, já incluídos em `assets/js/vendor`.

Para ver, abra `index.html` no navegador. Para pular a animação de abertura, use `index.html?nointro`.

## Estrutura
Tudo fica em `index.html`, nesta ordem:

Cabeçalho → Capa → Sobre a Acero (manifesto, Somos a Acero, Acero em números, Nossa história, Palavra da diretoria, Diretrizes) → Soluções → Unidades → Instagram → Trabalhe Conosco → Parceiros → Rodapé.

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
- **"Estratégia" com letras vazadas**: a tarja verde fica logo no início do Sobre ("O campo exige mais do que produtos. Exige estratégia."). O texto é branco e só "estratégia" vem em grafite, vazada e sem animação (classe `.hollow`).
- **Fonte**: Gilroy, que é paga. Por enquanto o site usa a Outfit, de desenho parecido. Veja a nota no topo de `style.css`.

## Fotos e marcadores de imagem futura
Por enquanto o site não tem nenhuma foto, por decisão da cliente. As únicas imagens são os logos da Acero e dos parceiros.

Os pontos onde as imagens vão entrar estão marcados com `<div class="img-slot">`. Cada marcador é um bloco sólido com borda tracejada e ícone de câmera. Ele mostra o que vai na imagem, o nome sugerido do arquivo e a proporção. No HTML, cada um tem o comentário `IMAGEM FUTURA`.

| Onde | Arquivo sugerido | Proporção |
|---|---|---|
| Capa | capa-desktop.jpg (+ capa-mobile.jpg no celular) | 4:3 |
| Sobre a Acero | sobre-equipe.jpg | 4:3 |
| Palavra da diretoria | edson-rabelo.jpg | 4:5 |
| Soluções (8 cards) | solucao-sementes.jpg, solucao-defensivos.jpg etc. | 3:2 |
| Unidades (9 cards) | fachada-bambui.jpg, fachada-carmopolis.jpg etc. | 3:2 |
| Trabalhe Conosco | trabalhe-equipe.jpg | 4:3 |

Para colocar a foto, troque o `<div class="img-slot ...">…</div>` por um `<img>` com `alt` descritivo. Use `width: 100%`, a mesma proporção (`aspect-ratio`) e `object-fit: cover`.

Os 6 blocos do Instagram também são provisórios (ícone + legenda) e levam ao perfil.

## Unidades
- **Onde estão os dados**: os cards, os botões do seletor e as miniaturas foram gerados a partir dos dados da página oficial de Unidades. Ficam entre `<!--UNITS:START-->` e `<!--UNITS:END-->` em `index.html`.
- **Como editar**: para mudar um endereço ou telefone, edite direto nesse trecho.
- **"Falar com a unidade"**: abre o WhatsApp do primeiro celular da loja, com uma mensagem que já cita a cidade. O outro número aparece como telefone.

## Versões em teste (1ª rodada)
A cliente pediu para comparar duas versões da capa e duas do Instagram. As duas versões estão no HTML. O painel "Versões em teste", no canto inferior esquerdo, troca entre elas. Também dá para abrir direto pelo link:
- Capa A, fundo verde: `?capa=verde`
- Capa B, banners em carrossel: `?capa=banner`
- Instagram em grafite: `?instagram=grafite`
- Instagram em cinza: `?instagram=cinza`

**Capa B**:
- Os 8 banners ficam em `assets/img/banners/`, em .webp com 1920 e 960 px.
- No celular a arte 1920x860 fica pequena. O ideal é a cliente mandar uma versão vertical de cada banner.

**Depois da aprovação**:
- Apague a versão descartada e o painel `#review`.
- Apague o script de versões no `<head>`.
- Em `style.css`, apague as regras `html[data-capa]` / `html[data-ig]`.

## Pendências (validar com a Acero antes de publicar)
1. **Acero em números**: 2002, 9 lojas, +300 municípios e ~100 veículos vêm do site atual. O selo "Números a confirmar" (`.pending`) deve sair depois da confirmação.
2. **Unidades**:
   - Confirmar os dias da semana e os feriados de cada loja.
   - Confirmar quais números recebem WhatsApp.
   - Confirmar a localização de cada loja no Maps.
   - Hoje o "Como chegar" busca o endereço no Google Maps.
3. **Trabalhe Conosco**:
   - **Destino das candidaturas**: falta definir com o RH. Preencha `TRABALHE_ENDPOINT` em `assets/js/main.js`. Até lá, o formulário valida os campos e o PDF e mostra a mensagem de sucesso, mas não envia nada.
   - **Ficha de emprego**: o botão "Baixar ficha de emprego" aponta para o PDF publicado no site atual.
4. **Instagram**: os 6 blocos são provisórios (ícone + legenda) e levam ao perfil. Depois que a Acero liberar o acesso, eles devem ser trocados pelo feed (até 6 posts recentes, cada um abrindo o post original). O botão "Acompanhe no Instagram" fica como alternativa.
5. **Palavra da diretoria**:
   - Outros diretores entram só com aprovação, com nome e cargo validados.
6. **Depoimentos**: o bloco já está pronto, mas oculto (`hidden`). Ele fica depois de Soluções e reúne Ladislau, Charles e Alexandre. Só publicar se a Acero confirmar e liberar os relatos.
7. **Soluções**: confirmar com o comercial a disponibilidade de cada solução por unidade.
8. **Parceiros**: conferir a lista e a ordem de exibição. O briefing previa uma grade estática, mas ficou o carrossel, por decisão nossa.
9. **Políticas** de privacidade e de cookies: os links ainda apontam para o site atual. Preservar esses endereços na migração.
10. **Marca**: confirmar com o manual vigente a paleta final, a tipografia (licença da Gilroy) e o favicon.

## Versão anterior
A pasta `versao-anterior/` guarda o site como estava antes da 1ª rodada de alterações (commit `392ae43`), para comparação. Ela tem `noindex` para não aparecer no Google. O site principal, na raiz, é o que recebe as alterações da cliente.
