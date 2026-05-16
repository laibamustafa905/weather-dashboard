const searchBtn = document.getElementById("searchBtn");

const cityInput = document.getElementById("cityInput");

const weatherResult = document.getElementById("weatherResult");

const apiKey = "YOUR_API_KEY_HERE";

searchBtn.addEventListener("click", async function () {

    const city = cityInput.value;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    console.log(data);

    const weatherType = data.weather[0].main;

    document.body.className = "";

    if (weatherType === "Clear") {

        document.body.classList.add("sunny");
    }

    else if (weatherType === "Clouds") {

        document.body.classList.add("cloudy");
    }

    else if (weatherType === "Rain") {

        document.body.classList.add("rainy");
    }

    else if (weatherType === "Snow") {

        document.body.classList.add("snowy");
    }

    weatherResult.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>

        <p>🌡️ Temperature: ${data.main.temp}°C</p>

       <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

<p>${data.weather[0].description}</p>
    `;
});
cityInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});