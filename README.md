# Lumera — Ilhas Partidas

Jogo de cartas em pixel art para um jogador. Monte um deck com seis elementos e enfrente os guardiões das Ilhas Partidas. A campanha, os duelos livres e o draft usam o mesmo conjunto de 88 cartas.

**Versão 1.2.0.** Abra `index.html` em um navegador moderno. Para continuar uma campanha, mantenha o mesmo navegador e o mesmo caminho do arquivo. Se houver dois perfis disponíveis, o jogo dá preferência ao da versão publicada. Na ausência dele, importa o perfil da prévia. As artes, os efeitos sonoros e o código ficam no próprio arquivo. O navegador guarda a coleção, a moeda, os decks, o modo e as regiões vencidas no armazenamento local. Mover ou renomear o HTML, mudar de navegador, navegar em modo privado ou limpar os dados pode interromper a continuidade do progresso. Uma batalha em curso termina ao fechar a página.

![As seis ilhas de Lumera](islands.png)

O mapa tem seis ilhas flutuantes. A loja tem sete pacotes. Escolha uma embalagem e clique em **Abrir pacote**. A abertura pode ser pulada. As cartas são salvas antes do início da animação. Com a preferência de movimento reduzido do sistema, as ilhas ficam paradas e as cartas aparecem de imediato.

## Mesa de batalha

A frente usa um escudo e a retaguarda usa duas setas. O contorno verde indica uma unidade pronta ou carta disponível. O azul mostra os espaços de destino e o dourado indica alvos de ataque. Selecione uma carta de terreno e clique no encaixe azul ou em **Jogar**. Cada jogador tem seu próprio cenário. Na campanha, o cenário do chefe já aparece na primeira rodada.

Os 22 feitiços exibem nome, elemento e efeitos sobre as casas atingidas. As áreas de efeito alcançam inclusive posições que ficarem vazias após o dano. As animações se ajustam à preferência de movimento reduzido do sistema. A resolução das jogadas independe das animações.

Para experimentar um terreno já no início, vá até **Duelo → Treinar com híbridas → Iska**, comece o treino e mantenha a Torre do Céu na mão inicial.

## Passivas e Confluência

Veja a descrição de cada passiva em Coleção ou selecione uma carta e abra Detalhes no combate. Na mão inicial e no draft, abra Ver passivas das cartas. O dano exibido sobre o alvo já desconta os bloqueios. O símbolo ↻ indica renascimento e ◈ indica redução de dano.

Em **Duelo → Treinar com híbridas**, escolha uma das seis cartas. A mão inicial inclui a híbrida, uma unidade de custo 1 e o terreno do elemento complementar. O treino usa um deck temporário sem custo ou recompensa.

Uma unidade ou um terreno de qualquer um dos dois elementos já permite invocar a híbrida. Se os dois elementos estiverem representados antes da invocação, o bônus de Confluência é ativado. Outra híbrida pode fornecer os dois elementos. O estado é fixado ao entrar. Uma carta não ativa sua própria Confluência.

- **Vapor**. Ao entrar, aplica Umidade a todas as inimigas sem marca. Seus ataques ativam reação com qualquer marca, inclusive de Água ou Fogo. **Confluência**. Ganha Ímpeto e +1 de vida.
- **Cavaleiro Rã**. Se entrar na frente, ganha Ímpeto. A cada turno, reduz em 2 o primeiro dano que receber e recupera 2 PV do seu líder, mesmo se bloquear todo o golpe. **Confluência**. Entra com +2 de vida e remove as marcas de todas as aliadas.
- **Dríade**. Tem Alcance. Cada outra unidade invocada sob sua proteção ganha +1 de vida permanente. **Confluência**. Ao entrar, concede +1 de ataque e +1 de vida permanentes a todas as outras aliadas.
- **Harpia**. Ao abater uma unidade, pode atacar de novo, uma vez por turno. **Confluência**. Ganha Alcance e causa 1 de dano ao líder rival por unidade abatida.

- **Iska** combina Água e Vento. Aplica Geada à frente inimiga sem marca. A Confluência remove as marcas dos aliados e dá +2 de vida à linha de frente.
- **Caldera** combina Fogo e Terra. Aplica Lava à retaguarda inimiga sem marca. A Confluência concede +1/+1 e causa 2 de dano ao líder adversário.

Iska também conta como Gelo e Caldera como Magma. Para cada uma, uma unidade ou um terreno do respectivo elemento já permite a invocação. Uma unidade e um terreno juntos desse elemento também ativam a Confluência. As 24 cartas novas estão descritas em [Cartas novas](Cartas-1.1.md).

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
| Água | Fogo e Magma | Umidade | Fontes de Lira | Recife |
| Fogo | Terra e Gelo | Brasa | Forja Rubra | Rio de Magma |
| Terra | Vento | Raiz | Bosque Antigo | Gruta Verde |
| Vento | Água | Brisa | Torre do Céu | Palácio do Ar |
| Gelo | Vento | Geada | Palácio Nival | — |
| Magma | Terra | Lava | Cidadela | — |

Terrenos dos chefes dão +1 de ataque às unidades aliadas do elemento. Os alternativos reduzem em 1 o custo da primeira unidade compatível por turno. A substituição descarta o anterior. Em Coleção, cada modo tem um deck personalizado com mínimo de 20 ou 30 cartas e até três cópias de cada. Os seis decks prontos usam duas ou três cópias de cada uma das oito unidades do elemento, do feitiço que aplica marca e do terreno da região.

## Sete termos de jogo

- **Crítico** soma 2 ao dano contra uma unidade com fraqueza ao elemento da fonte.
- **Alcance** permite atacar de qualquer linha e atingir unidades da retaguarda.
- **Ímpeto** permite atacar no turno de entrada.
- **Marca** deixa o elemento da fonte no alvo que sobreviveu ao dano.
- **Reação** consome a marca quando o dano vem de outro elemento e soma 2 ao dano. Pode acumular com crítico. Um golpe que ativa uma reação não deixa uma nova marca.
- **Híbrida** exige um de seus dois elementos em uma unidade ou terreno aliado. Conta como ambos. Vapor pode ativar reação com uma marca de qualquer elemento. As outras híbridas não reagem às marcas dos próprios elementos. Neutros não ativam reações.
- **Ciclagem** troca uma carta da mão por uma compra uma vez por turno, enquanto houver cartas no deck.

## Campanha e economia

Kael, Neris, Orun e Lyra guardam as chaves das ilhas. Ao reunir as quatro chaves, você segue para o Palácio Nival de Iska e depois para a Cidadela de Caldera. Cada vitória rende 60 moedas e o objetivo secundário acrescenta 30. É possível repetir regiões. Os duelos livres e o draft rendem 30 por vitória. O draft oferece dez escolhas de três cartas. Cada carta escolhida entra em duas ou três cópias em um deck temporário.

O jogador começa com 150 moedas. Cada pacote custa 100 e contém 5 cartas, incluindo pelo menos uma rara ou épica. As seis ofertas elementais dão cartas do respectivo elemento. Confluência inclui terrenos, neutras e híbridas. O sorteio prioriza cartas com menos de três cópias e devolve 10 moedas por excedente. Não existe compra com dinheiro real.

## Desenvolvimento

Para reconstruir, mantenha os arquivos desta pasta juntos. Use Node.js e a dependência sharp 0.35.6. Execute `npm install` e `npm run build` na raiz do projeto para gerar `index.html`. Use `npm test` para verificar a compilação e `npm run simulate` para repetir as 20.000 partidas. Para jogar o HTML pronto não é preciso instalar nada.

- `passives.js` registra as 64 passivas originais. As 24 novas ficam em engine.js. `preview.js` implementa o treino e os detalhes das cartas. `passives.css` estiliza esses componentes.
- `engine.js` contém o catálogo, as regras e o bot. O ID da planilha é o índice da carta mais 1, com prefixo L.
- `ui.js`, `battle.js`, `draft.js` e `icons.js` implementam as telas e os ícones. As folhas de estilo são `style.css` e `more.css`.
- `map.png` e `cards.png` são os originais gerados com a ferramenta integrada. O empacotador recorta a matriz em 64 ilustrações de 128 × 128. Os prompts completos estão em `Arte.txt`.
- `arena.js` e `arena.css` controlam os efeitos da batalha. Os dez panoramas vêm de `realms0.png` e `realms1.png`. Os prompts completos estão em `Arte-1.2.txt`. Execute `node arena.test.cjs` para testar a seleção dos efeitos, as casas atingidas, as ações do bot, a troca dos terrenos e a opção de movimento reduzido com a interface simulada.
- `node test.cjs` executa testes de lógica e comandos da interface com um DOM simulado. Execute depois da compilação. Não mede layout, áudio nem gestos reais.
- `node passives.test.cjs` verifica as 88 passivas e as condições de Confluência.
- `node hybrids.cjs` compara oito pares de decks com e sem híbridas. Os resultados ficam em `hybrids.json`.
- `node simulate.cjs` usa apenas Node.js, grava `results.json` e exibe os resultados no terminal. O arquivo JSON contém as colunas da aba Resultados, na mesma ordem, sem cabeçalho. A [planilha de balanceamento](Balanceamento.xlsx) representa uma execução fixa.

- `world.js` e `expansion.css` implementam o mapa, a loja e a animação de abertura. As fontes gráficas são `islands.png`, `sky.png`, `covers.png` e `elements.png`. Os prompts estão em `Arte-1.1.txt`.
- `node elements.test.cjs` realiza 7.200 duelos com os seis decks prontos e registra o total por deck e modo em `elements-results.json`.

## Simulações da versão 1.1

Cada deck enfrentou os seis elementos 100 vezes por modo, alternando a iniciativa. No Blitz, as taxas de vitória de Gelo e Magma foram 56,2% e 49,8%. No Padrão foram 52% e 47%. As taxas descrevem partidas automáticas entre decks prontos. A planilha histórica cobre as 64 cartas originais.

## Simulações de referência da versão 1.0

Foram simuladas 6.400 partidas com alternância de iniciativa. Para cada formato e tipo do deck A, o controle sem crítico repete as sementes do teste com +2. O deck B é puro. Os mistos usam dois elementos adjacentes na ordem Fogo, Água, Terra e Vento. No Padrão, recebem também uma cópia das cinco primeiras unidades de cada um. Os dois lados usam a mesma estratégia automática. As partidas da campanha não entram na planilha.

Em um segundo teste de 6.400 partidas, cada deck misto enfrentou os quatro decks puros com e sem uma das híbridas. As comparações mantiveram o custo das cartas substituídas. As diferenças observadas foram de 5,25 a 14,25 pontos percentuais nas taxas de vitória. Consulte a aba Híbridas para os detalhes. Os resultados se limitam a esses decks e à estratégia automática.

As simulações não medem a duração em minutos nem a experiência de jogadores reais.


