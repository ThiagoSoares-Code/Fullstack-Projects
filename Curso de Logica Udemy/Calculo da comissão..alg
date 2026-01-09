algoritmo "semnome"
// Função :
// Autor :
// Data : 22/02/2024
// Seção de Declarações 
var
funcionario:caracter
salario:real
vendas:inteiro
resultado:real
inicio
// Seção de Comandos
escreval("Insira o nome do funcionário:")
leia(funcionario)

escreval("insira o salário:")
leia(salario)

escreval("Insira a quantidade vendas:")
leia(vendas)

SE (vendas>=30) ENTAO
resultado<- salario+1000
escreval("O valor a receber é R$",resultado)
escreval("Parabéns você tem direito a comissão.")

SENAO
escreval("O valor a receber é R$",salario)
escreval("Infelizmente você não tem direito a comissão.")

FIMSE
fimalgoritmo
