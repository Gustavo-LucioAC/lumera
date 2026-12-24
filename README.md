# Lumera — Ilhas Partidas

Jogo de cartas em pixel art para um jogador. Monte um deck com quatro elementos e enfrente os guardiões das Ilhas Partidas. A campanha, os duelos livres e o draft usam o mesmo conjunto de 64 cartas.

**[Baixar Lumera 1.0.0](https://github.com/Gustavo-LucioAC/lumera/raw/refs/heads/main/index.html)** e abrir `index.html` em um navegador moderno. Para continuar uma campanha, mantenha o mesmo navegador e o mesmo caminho do arquivo. Se houver dois perfis disponíveis, o jogo dá preferência ao da versão publicada. Na ausência dele, importa o perfil da prévia. As artes, os efeitos sonoros e o código ficam no próprio arquivo. O navegador guarda a coleção, a moeda, os decks, o modo e as regiões vencidas no armazenamento local. Mover ou renomear o HTML, mudar de navegador, navegar em modo privado ou limpar os dados pode interromper a continuidade do progresso. Uma batalha em curso termina ao fechar a página.

![Mapa das quatro regiões de Lumera](map.png)

## Passivas e Confluência

Veja a descrição de cada passiva em Coleção ou selecione uma carta e abra Detalhes no combate. Na mão inicial e no draft, abra Ver passivas das cartas. O dano exibido sobre o alvo já desconta os bloqueios. O símbolo ↻ indica renascimento e ◈ indica redução de dano.

Em **Duelo → Treinar com híbridas**, escolha uma das quatro cartas. A mão inicial inclui a híbrida, uma unidade de custo 1 e o terreno do elemento complementar. O treino usa um deck temporário sem custo ou recompensa.

Uma unidade ou um terreno de qualquer um dos dois elementos já permite invocar a híbrida. Se os dois elementos estiverem representados antes da invocação, o bônus de Confluência é ativado. Outra híbrida pode fornecer os dois elementos. O estado é fixado ao entrar. Uma carta não ativa sua própria Confluência.

- **Vapor**. Ao entrar, aplica Umidade a todas as inimigas sem marca. Seus ataques ativam reação com qualquer marca, inclusive de Água ou Fogo. **Confluência**. Ganha Ímpeto e +1 de vida.
- **Cavaleiro Rã**. Se entrar na frente, ganha Ímpeto. A cada turno, reduz em 2 o primeiro dano que receber e recupera 2 PV do seu líder, mesmo se bloquear todo o golpe. **Confluência**. Entra com +2 de vida e remove as marcas de todas as aliadas.
- **Dríade**. Tem Alcance. Cada outra unidade invocada sob sua proteção ganha +1 de vida permanente. **Confluência**. Ao entrar, concede +1 de ataque e +1 de vida permanentes a todas as outras aliadas.
- **Harpia**. Ao abater uma unidade, pode atacar de novo, uma vez por turno. **Confluência**. Ganha Alcance e causa 1 de dano ao líder rival por unidade abatida.

## Primeira batalha

1. Em Campanha, comece na Forja Rubra com Maré Azul. Clique no nome do deck para escolher o modo ou mudar de baralho.
2. Mantenha cartas de custo 1 e 2. Marque as demais para trocá-las e confirme.
3. Selecione uma carta e escolha um espaço azul. Use a frente para bloquear o líder. Guarde a linha de trás para unidades com Alcance. Para usar terrenos ou feitiços sem alvo individual, confirme em Jogar.
4. Clique em uma unidade pronta para destacar os alvos. Dourado indica um ataque possível. Se a frente inimiga estiver livre, clique no retrato rival para atingir o líder.
5. Para trocar uma carta da mão, selecione-a e use Ciclar. Fim do turno entrega a vez à máquina. Abra o livro para rever as regras.

## Regras do duelo

Cada jogador tem três espaços na frente, três atrás e um terreno próprio. Os adversários da campanha começam com o terreno da região retirado do deck. Os adversários dos duelos livres começam sem terreno. Não existe contra-ataque automático. Algumas passivas, como Metal ardente da Sentinela, podem causar dano ao líder atacante. A troca de linha é gratuita para uma unidade por turno e preserva seu estado de ataque.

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
- **Híbrida** exige um de seus dois elementos em uma unidade ou terreno aliado. Conta como ambos. Vapor pode ativar reação com uma marca de qualquer elemento. As outras híbridas não reagem às marcas dos próprios elementos. Neutros não ativam reações.
- **Ciclagem** troca uma carta da mão por uma compra uma vez por turno, enquanto houver cartas no deck.

## Campanha e economia

Kael, Neris, Orun e Lyra guardam as chaves das ilhas. Cada vitória rende 60 moedas e o objetivo secundário acrescenta 30. É possível repetir regiões. Os duelos livres e o draft rendem 30 por vitória. O draft oferece dez escolhas de três cartas. Cada carta escolhida entra em duas ou três cópias em um deck temporário.

O jogador começa com 150 moedas. Cada pacote custa 100 e contém 5 cartas, incluindo pelo menos uma rara ou épica. As quatro ofertas elementais dão cartas do respectivo elemento. Confluência inclui terrenos, neutras e híbridas. O sorteio prioriza cartas com menos de três cópias e devolve 10 moedas por excedente. Não existe compra com dinheiro real.

## Desenvolvimento

Para reconstruir, mantenha os arquivos desta pasta juntos. Use Node.js e a dependência sharp 0.35.6. Execute `npm install` e `npm run build` na raiz do projeto para gerar `index.html`. Use `npm test` para verificar a compilação e `npm run simulate` para repetir as 12.800 partidas. Para jogar o HTML pronto não é preciso instalar nada.

- `passives.js` registra as 64 passivas. `preview.js` implementa o treino e os detalhes das cartas. `passives.css` estiliza esses componentes.
- `engine.js` contém o catálogo, as regras e o bot. O ID da planilha é o índice da carta mais 1, com prefixo L.
- `ui.js`, `battle.js`, `draft.js` e `icons.js` implementam as telas e os ícones. As folhas de estilo são `style.css` e `more.css`.
- `map.png` e `cards.png` são os originais gerados com a ferramenta integrada. O empacotador recorta a matriz em 64 ilustrações de 128 × 128. Os prompts completos estão em `Arte.txt`.
- `node test.cjs` executa testes de lógica e comandos da interface com um DOM simulado. Execute depois da compilação. Não mede layout, áudio nem gestos reais.
- `node passives.test.cjs` verifica as 64 passivas e as condições de Confluência.
- `node hybrids.cjs` compara oito pares de decks com e sem híbridas. Os resultados ficam em `hybrids.json`.
- `node simulate.cjs` usa apenas Node.js, grava `results.json` e exibe os resultados no terminal. O arquivo JSON contém as colunas da aba Resultados, na mesma ordem, sem cabeçalho. A [planilha de balanceamento](Balanceamento.xlsx) representa uma execução fixa.

## Leitura dos testes e próximos passos

Foram simuladas 6.400 partidas com alternância de iniciativa. Para cada formato e tipo do deck A, o controle sem crítico repete as sementes do teste com +2. O deck B é puro. Os mistos usam dois elementos adjacentes na ordem Fogo, Água, Terra e Vento. No Padrão, recebem também uma cópia das cinco primeiras unidades de cada um. Os dois lados usam a mesma estratégia automática. As partidas da campanha não entram na planilha.

Em um segundo teste de 6.400 partidas, cada deck misto enfrentou os quatro decks puros com e sem uma das híbridas. As comparações mantiveram o custo das cartas substituídas. As diferenças observadas foram de 5,25 a 14,25 pontos percentuais nas taxas de vitória. Consulte a aba Híbridas para os detalhes. Os resultados se limitam a esses decks e à estratégia automática.

As simulações não medem a duração em minutos nem a experiência de jogadores reais.


