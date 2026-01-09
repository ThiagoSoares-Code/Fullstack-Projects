document.querySelector('.busca').addEventListener('submit', async (event)=>{
    event.preventDefault();

    let input = document.querySelector('#searchInput').value;
    if(input !== '') {
        clearInfo();
        showWarning('Carregando...');

        let urlApi = `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURI(input)}&appid=4ae0eb281958245472d74eb0c97a05d0`;
        let resultsApi = await fetch(urlApi);
        let jsonApi = await resultsApi.json();

        if(jsonApi.length > 0) {
            showApi({
                lat: jsonApi[0].lat,
                lon: jsonApi[0].lon,
            })
        } else {
            clearInfo();
            showWarning('Não encontramos está localização.');
        }
    } else {
        clearInfo();
    }
});

async function showApi(coords) {
    let url = `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=4ae0eb281958245472d74eb0c97a05d0&units=metric&lang=pt_br`;
    let results = await fetch(url);
    let json = await results.json();

    if(json.cod === 200) {
        showInfo({
            name: json.name,
            country: json.sys.country,
            temp: json.main.temp,
            tempIcon: json.weather[0].icon,
            windAngle: json.wind.deg,
            windSpeed: json.wind.speed
            
        });
    }


};
function showInfo(json) {
    showWarning('');
    document.querySelector('.titulo').innerHTML = `${json.name}, ${json.country}`;
    document.querySelector('.tempInfo').innerHTML = `${json.temp} <sup>ºC</sup>`;
    document.querySelector('.ventoInfo').innerHTML = `${json.windSpeed} <span>Km</span>`;
    
    document.querySelector('.temp img').setAttribute('src', `http://openweathermap.org/img/wn/${json.tempIcon}@2x.png`);

    document.querySelector('.ventoPonto').style.transform = `rotate(${json.windAngle-90}deg)`;

    document.querySelector('.resultado').style.display = 'block';
}

function clearInfo() {
    showWarning('')
    document.querySelector('.resultado').style.display = 'none';
}

function showWarning(msg) {
    document.querySelector('.aviso').innerHTML = msg;
}