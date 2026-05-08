let url = `https://api.openweathermap.org/data/2.5/weather?q=Firenze&appid=01b237f82e7d8337eba2c869aacf28aa&units=metric`
const pDescription = document.getElementById("description")
const pTemp = document.getElementById("temp")
const pName = document.getElementById("name")
const img = document.getElementById("immagine")
const inputName = document.getElementById("inputName")
const btn = document.getElementById("btn")

async function getData() {
    const response = await fetch(url);
    const data = await response.json();
    //console.log(data)
    pName.innerHTML = data.name
    pTemp.innerHTML = data.main.temp
    pDescription.innerHTML = data.weather[0].description
    const icon = data.weather[0].icon
    const imgUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`
    img.src = imgUrl
}

function citta() {
    const city = inputName.value
    url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=01b237f82e7d8337eba2c869aacf28aa&units=metric`
    getData();  // città scelta da input
}

getData(); // Firenze

btn.addEventListener("click",citta)
