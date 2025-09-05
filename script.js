let chave = "dc49278c1f05de46a1cd691404db4a07";

function clicarBotao(){
    let cidade = document.querySelector(".input-cidade").value;
    console.log(cidade);
    buscarCidade(cidade);
}

//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&lang=(pt-br)&units=metric

async function buscarCidade(cidade) {
    let dados = await fetch(
        "https://api.openweathermap.org/data/2.5/weather?q=" +
        cidade +
        "&appid=" +
        chave +
        "&lang=pt_br"+
        "&units=metric")
        .then(res => res.json());

        console.log(dados);
        console.log(dados.main.temp);

        colocarTela(dados);
}

function colocarTela(dados){
    document.querySelector(".name-cidade").innerHTML = dados.name;
    document.querySelector(".temp").innerHTML = dados.main.temp;
    document.querySelector(".desc").innerHTML = dados.weather[0].description;
    document.querySelector(".umi").innerHTML = dados.main.humidity;

    document.querySelector(".img").src = "https://openweathermap.org/img/vm" + dados.weather[0].icon + ".png"
}