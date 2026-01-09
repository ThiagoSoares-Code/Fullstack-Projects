let meuMenu = document.querySelector('.header--menu');
let menuOculto = document.querySelector('.sidebar--menu');
let botaoVoltar = document.querySelector('.voltar');

meuMenu.addEventListener('click', desocutar);

function desocutar() {
    menuOculto.style.display = 'block';
}

botaoVoltar.addEventListener('click', clickVoltar);

function clickVoltar() {
    menuOculto.style.display = 'none';
}