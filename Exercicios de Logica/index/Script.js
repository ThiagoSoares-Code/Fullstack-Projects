async function clicou() {
    
    let response = await fetch('https://jsonplaceholder.typicode.com/posts');
    let json = await response.json();
    const title = document.querySelector('#title');
    title.innerHTML += `<h2>${json[0].title}</h2>`;
}

async function inserir() {
    let response = await fetch(
        'https://jsonplaceholder.typicode.com/posts',
    {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            title: 'Titulo de teste',
            body: 'Corpo de teste',
            userId: 2
        })
    });
    let json = await response.json();
    const inserir = document.querySelector('#title');
    inserir.innerHTML += `<h2>${json.body}</h2>`;
}
document.querySelector('#botao').addEventListener('click', clicou);
document.querySelector('#inserir').addEventListener('click', inserir);