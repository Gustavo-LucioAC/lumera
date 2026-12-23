# Lumera — Ilhas Partidas

Jogo de cartas em pixel art para um jogador. Monte um deck com quatro elementos e enfrente os guardiões das Ilhas Partidas. A campanha, os duelos livres e o draft usam o mesmo conjunto de 64 cartas.

**[Baixe o jogo completo](https://github.com/Gustavo-LucioAC/lumera/raw/refs/heads/main/index.html)** e abra o arquivo localmente em um navegador moderno. Se o navegador mostrar o código, use **Salvar como** para baixar o arquivo HTML. As artes, os efeitos sonoros e o código ficam no próprio arquivo. O navegador guarda a coleção, a moeda, os decks, o modo e as regiões vencidas no armazenamento local. Mover ou renomear o HTML, mudar de navegador, navegar em modo privado ou limpar os dados pode interromper a continuidade do progresso. Uma batalha em curso termina ao fechar a página.

![Mapa das quatro regiões de Lumera](map.png)

## Primeira batalha

1. Em Campanha, comece na Forja Rubra com Maré Azul. Clique no nome do deck para escolher o modo ou mudar de baralho.
2. Mantenha cartas de custo 1 e 2. Marque as demais para trocá-las e confirme.
3. Selecione uma carta e escolha um espaço azul. Use a frente para bloquear o líder. Guarde a linha de trás para unidades com Alcance. Para usar terrenos ou feitiços sem alvo individual, confirme em Jogar.
4. Clique em uma unidade pronta para destacar os alvos. Dourado indica um ataque possível. Se a frente inimiga estiver livre, clique no retrato rival para atingir o líder.
5. Para trocar uma carta da mão, selecione-a e use Ciclar. Fim do turno entrega a vez à máquina. Abra o livro para rever as regras.

## Decisões do protótipo

Cada jogador tem três espaços na frente, três atrás e um terreno próprio. Os adversários da campanha começam com o terreno da região retirado do deck. Os adversários dos duelos livres começam sem terreno. Não há dano de retaliação. A troca de linha é gratuita para uma unidade por turno e preserva seu estado de ataque.

O primeiro jogador começa com 2 de energia e pula a compra inicial. O segundo recebe 1 de energia adicional nas rodadas 1 e 2. Ambos compram 1 carta nos demais turnos. Ao esgotar o deck, cada nova compra custa 1 PV a mais que a anterior, a partir de 1 PV. O limite de energia é 6 no Blitz e 10 no Padrão.

| Elemento | Causa crítico contra | Marca | Terreno do chefe | Alternativa |
| --- | --- | --- | --- | --- |
| Água | Fogo | Umidade | Fontes de Lira | Recife |
| Fogo | Terra | Brasa | Forja Rubra | Rio de Magma |
| Terra | Vento | Raiz | Bosque Antigo | Gruta Verde |
| Vento | Água | Brisa | Torre do Céu | Palácio do Ar |

Terrenos dos chefes dão +1 de ataque às unidades aliadas do elemento. Os alternativos reduzem em 1 o custo da primeira unidade compatível por turno. A substituição descarta o anterior. Em Coleção, cada modo tem um deck personalizado com mínimo de 20 ou 30 cartas e até três cópias de cada. Os quatro decks prontos usam duas ou três cópias de cada uma das oito unidades do elemento, do feitiço que aplica marca e do terreno da região.

## Sete termos de jogo

- **Crítico** soma 2 ao dano contra uma unidade com fraqueza ao elemento da fonte.
- **Alcance** permite atacar de qualquer linha e atingir unidades da retaguarda.
- **Ímpeto** permite atacar no turno de entrada.
- **Marca** deixa o elemento da fonte no alvo que sobreviveu ao dano.
- **Reação** consome a marca quando o dano vem de outro elemento e soma 2 ao dano. Pode acumular com crítico. Um golpe que ativa uma reação não deixa uma nova marca.
- **Híbrida** exige um de seus dois elementos em uma unidade ou terreno aliado. Conta como ambos. Uma fonte híbrida não reage a uma marca de seus próprios elementos. Neutros não ativam reações.
- **Ciclagem** troca uma carta da mão por uma compra uma vez por turno, enquanto houver cartas no deck.

## Campanha e economia

Kael, Neris, Orun e Lyra guardam as chaves das ilhas. Cada vitória rende 60 moedas e o objetivo secundário acrescenta 30. É possível repetir regiões. Os duelos livres e o draft rendem 30 por vitória. O draft oferece dez escolhas de três cartas. Cada carta escolhida entra em duas ou três cópias em um deck temporário.

O jogador começa com 150 moedas. Cada pacote custa 100 e contém 5 cartas, incluindo pelo menos uma rara ou épica. As quatro ofertas elementais dão cartas do respectivo elemento. Confluência inclui terrenos, neutras e híbridas. O sorteio prioriza cartas com menos de três cópias e devolve 10 moedas por excedente. Não existe compra com dinheiro real.

## Desenvolvimento

Para reconstruir, mantenha os arquivos desta pasta juntos. Use Node.js e a dependência sharp 0.35.6. Execute `npm install` e `npm run build` na raiz do projeto para gerar `index.html`. Use `npm test` para verificar a compilação e `npm run simulate` para repetir as 6.400 partidas. Para jogar o HTML pronto não é preciso instalar nada.

- `engine.js` contém o catálogo, as regras e o bot. O ID da planilha é o índice da carta mais 1, com prefixo L.
- `ui.js`, `battle.js`, `draft.js` e `icons.js` implementam as telas e os ícones. As folhas de estilo são `style.css` e `more.css`.
- `map.png` e `cards.png` são os originais gerados com a ferramenta integrada. O empacotador recorta a matriz em 64 ilustrações de 128 × 128. Os prompts completos estão em `Arte.txt`.
- `node test.cjs` executa testes de lógica e comandos da interface com um DOM simulado. Execute depois da compilação. Não mede layout, áudio nem gestos reais.
- `node simulate.cjs` usa apenas Node.js, grava `results.json` e exibe os resultados no terminal. O arquivo JSON contém as colunas da aba Resultados, na mesma ordem, sem cabeçalho. A [planilha de balanceamento](Balanceamento.xlsx) representa uma execução fixa.

## Leitura dos testes e próximos passos

Foram simuladas 6.400 partidas com alternância de iniciativa. Para cada formato e tipo do deck A, o controle sem crítico repete as sementes do teste com +2. O deck B é puro. Os mistos usam dois elementos adjacentes na ordem Fogo, Água, Terra e Vento. No Padrão, recebem também uma cópia das cinco primeiras unidades de cada um. Os dois lados usam a mesma estratégia automática. As partidas da campanha não entram na planilha.

No Padrão com crítico, o misto venceu 40,25% contra os puros. Os testes não abrangem todas as construções com cartas de pacotes. Antes de acrescentar novos elementos, teste decks com cartas híbridas e compare a frequência de reações e de mãos travadas com estes resultados.

No playtest externo, registre modo, combinação de decks, duração real, rodada final, turnos sem carta jogável, críticos, reações e resultado. Observe se o jogador identifica a linha protegida e reconhece o ataque ao líder sem ajuda. Compare a duração com as metas de 5 a 8 e 12 a 20 minutos. Registre também quantas vitórias foram necessárias para completar o primeiro deck pessoal. Esse teste humano e a expansão de elementos permanecem pendentes.


