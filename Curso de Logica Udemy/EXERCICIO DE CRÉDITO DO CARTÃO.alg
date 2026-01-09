algoritmo "semnome"
// Função :
// Autor :
// Data : 22/02/2024
// Seção de Declarações 
var
limite:real
compra:real
resultado:real
inicio
// Seção de Comandos
escreval("digíte o limite do seu cartão:")
leia(limite)

escreval("Digíte o valor da compra:")
leia(compra)

resultado<-(limite-compra)
escreval("Seu saldo disponivel é R$",resultado)

SE (resultado<0) ENTAO
escreval("COMPRA RECUSADA! POR FAVOR SOLICITARA MAIS CREDITO.")

SENAO
escreval("COMPRA APROVADA! MUITO OBRIGADO!")

FIMSE
fimalgoritmo
