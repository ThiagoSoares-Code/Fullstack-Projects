algoritmo "semnome"
// Função :
// Autor :
// Data : 13/03/2024
// Seção de Declarações 
var
informacao:caracter
repeticao:caracter
inicio
// Seção de Comandos
escreval("O que deseja pesquisar? Opções: 1-Notebook,2-Desktop ou 3-Celular")
leia(informacao)

escolha informacao
caso "1"
escreval("É um computador portátil e recomendado para uso comercial.")

caso "2"
escreval("É o tipo mais comum de compudor e utilizado geralmente em empresa")

caso "3"
escreval("É reconhecido atualmente como computador de bolso")
fimescolha

escreval("Deseja realizar mais alguma pesquisa? s/n")
leia(repeticao)

enquanto repeticao = "s" faca
escreval("O que deseja pesquisar? Opções: 1-Notebook,2-Desktop ou 3-Celular")
leia(informacao)

escolha informacao
caso "1"
escreval("É um computador portátil e recomendado para uso comercial.")

caso "2"
escreval("É o tipo mais comum de compudor e utilizado geralmente em empresa")

caso "3"
escreval("É reconhecido atualmente como computador de bolso")
fimescolha

escreval("Deseja realizar mais alguma pesquisa? s/n")
leia(repeticao)

fimenquanto

escreval("Obrigado por usar o programa.")

fimalgoritmo
