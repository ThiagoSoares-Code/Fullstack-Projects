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
escreval("O que você deseja pesquisar?")
leia(informacao)

escolha informacao
caso "arroz"
escreval("Arroz branco 1 kg.")

caso "Feijão"
escreval("Feijão Preto 1 kg.")

caso "Macarrão"
escreval("Macarrão espaguete 1 kg.")
fimescolha

escreval("Deseja continuara a pesquisar? s/n")
leia(repeticao)

enquanto repeticao = "s" faca

escreval("O que você deseja pesquisar?")
leia(informacao)

escolha informacao
caso "arroz"
escreval("Arroz branco 1 kg.")

caso "Feijão"
escreval("Feijão Preto 1 kg.")

caso "Macarrão"
escreval("Macarrão espaguete 1 kg.")
fimescolha

escreval("Deseja continuara a pesquisar? s/n")
leia(repeticao)

fimenquanto

escreval("Obrigado por usar o programa.")

fimalgoritmo
