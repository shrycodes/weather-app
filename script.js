const inputElement = document.querySelector(".inputBox");
const searchBtn = document.querySelector(".searchBtn");
const result = document.querySelector(".weatherResult")
    
 async function searchCity(){

    const city = inputElement.value.trim();
    if(city === ""){
        result.textContent = "Please enter city";
        return;
    }

    const apiKey = "eb3694d7afa8dafed7989ee496057900";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    result.textContent = "Loading...";

    try{
    const response = await fetch(url);
    const data = await response.json();

    

    if (Number(data.cod) !== 200){
        result.textContent = "City not found";
        return;
    }

    const icon =  data.weather[0].icon;
    const desc = data.weather[0].description;
    const formattedDesc = desc.charAt(0).toUpperCase() + desc.slice(1)

    result.innerHTML = `
        <div class="weatherCard">

            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">

            <h2>${data.name}</h2>

            <p>${Math.round(data.main.temp)}°C</p>

            <p>${formattedDesc}</p>

            <div class="extra">
                <p>💧 ${data.main.humidity}%</p>
                <p>🌬️ ${data.wind.speed} km/h</p>
        </div>
        </div>
    `
    } catch(error){

        result.textContent = "Something went wrong";

    }

    
    
}

searchBtn.addEventListener("click", searchCity);

inputElement.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        searchCity();
    }
})
