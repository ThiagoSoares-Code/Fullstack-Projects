algoritmo "semnome"
// Função :Analise de crédito
// Autor : Thiago Soares
// Data : 20/02/2024
// Seção de Declarações 
var
nome: caracter
idade: inteiro
renda: real
inicio
// Seção de Comandos 
escreval("Bem vindo(a) a o trainamento de credito.")

escreval("Por favor insira seu nome.")
leia(nome)

escreval("Qual a sua idade?")
leia(idade)

escreval("Qual a sua renda mensal?")
leia(renda)

SE(renda >=2500)E (idade >=20) ENTAO
escreval("Parabéns o seu credito foi aprovado!")

SENAO
escreval("Infelizmente seu credito não foi aprovado, tente novamente.")

FIMSE
fimalgoritmo
