const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "2641f658e4920cdce63b879a7f0c81b4";

weatherForm.addEventListener("submit", async event => {

    event.preventDefault();

    const city = cityInput.value;

    if(city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherData(weatherData);
        }
        catch(error){
            console.error(error);
            displayError(error);
        }
    }
    else{
        displayError("Enter a valid city.")
    }

});

async function getWeatherData(city){

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const response = await fetch(apiUrl);

    if(!response.ok){
        throw new Error("Enter valid city");
    }

    return await response.json();

};

function displayWeatherData(data){

    const {name: city, main:{temp, humidity}, weather: [{description, id}]} = data;
    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidDisplay = document.createElement("p");
    const desc = document.createElement("p");
    const emoji = document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humidDisplay.textContent = `Humidity: ${humidity}%`;
    desc.textContent = description;
    emoji.textContent = getWeatherEmoji(id);

    tempDisplay.classList.add("tempDisplay");
    humidDisplay.classList.add("humidityDisplay");
    emoji.classList.add("emojiDisplay");

    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidDisplay);
    card.appendChild(desc);
    card.appendChild(emoji);


};

function getWeatherEmoji(weatherId){

    switch(true){
        case(weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case(weatherId >= 300 && weatherId < 400):
            return "🌧️";
        case(weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case(weatherId >= 600 && weatherId < 700):
            return "❄︎";
        case(weatherId >= 700 && weatherId < 800):
            return "💨";
        case(weatherId == 800):
            return "☀️";
        case(weatherId >= 801 && weatherId < 810):
            return "☁︎";
        default:
            return "❓";
    }

};

function displayError(message){

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);

};