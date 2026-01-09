const imc = (peso, altura) => peso / (altura * altura);
const situacao = (valor_imc) => {
    if(valor_imc < 18.5)
        return "Abaixo do peso";
    else if(valor_imc < 25)
        return "Peso ideal (Parabéns)";
    else if(valor_imc < 30)
        return "Levemente acima do peso";
    else if(valor_imc < 35)
        return "Obesidade de grau 1";
    else if(valor_imc < 40)
        return "Obesidade de grau 2 (Severa)";
    else
        return "Obesidade de grau 3 (Mórbida)";
}
const executar = () => {
    const peso = eval(document.getElementById("v1").value);
    const altura = eval(document.getElementById("v2").value);
    const v_imc = imc(peso, altura);
    const v_sit = situacao(v_imc);
    alert(`IMC: ${v_imc.toFixed(2)}:: Situação: ${v_sit}`);
}