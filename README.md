# Alcatraz
Versão web do jogo para 2 jogadores Alcatraz foi desenvolvido como atividade de avaliação do curso, utilizando javascript e php. 

## Regras do jogo:

Cada jogador tem 4 prisioneiros (representados pelos ícones azuis e vermelhos) e tem o objetivo de levar pelo menos 3 deles para a área dos barcos (área azul) de um tabuleiro 9x9 para fugir e ganhar o jogo. Em cada vez, pode-se fazer os seguintes movimentos: 

      -> Colocar um prisioneiro ausente no tabuleiro na última linha, de cima pra baixo, clicando na figura nos lados do tabuleiro e na casa em que deseja adicionar.
      -> Movimentar para esquerda, direita, cima ou baixo o prisioneiro selecionado, clicando nele e, após, na casa desejada. 
      
Contudo, em cada uma das oito primeira, há guardas representados pelos ícones pretos. Quando um prisioneiro parar em determinada linha, o guarda presente nela irá andar na direção do prisioneiro a quantiddade de casas proporcionalmente a quantas o prisioneiro andou. Se ele foi da última linha  para a 7, o prisioneiro andará 2 casas na sua direção. Se houver um prisioneiro em alguma das casas que o guarda passar, ele voltará para a prisão e deverá ser recolocado no tabuleiro.
