    const form = document.querySelector("#form");
    const userInp = document.querySelector("#userInp");
    const result = document.querySelector("#result");
    const resultContain = document.querySelector("#resultContain")
    const forecast = document.querySelector("#forecast");
    const dayCard1 = document.querySelector("#day-card1");
    const dayCard2 = document.querySelector("#day-card2");
    const dayCard3 = document.querySelector("#day-card3");
    const dayCard4 = document.querySelector("#day-card4");
    const dayCard5 = document.querySelector("#day-card5");
    const dayCard6 = document.querySelector("#day-card6");
    const dayCard7 = document.querySelector("#day-card7");
    weatherCity("amsterdam");

    form.addEventListener("submit", function(event) {
      event.preventDefault();
      let city = userInp.value.toLowerCase();weatherCity(city);
    });

    async function weatherCity(city) {
        if(city == 'amsterdam'){
          const response = await fetch(`http://localhost/Weather-app-2/(2644036_AnubhavBastola)connect.php?city=amsterdam`);
          const data = await response.json();
          console.log(data);
          if(data.response[0]){
          dayCard1.innerHTML=`<h2 style="font-weight: bold; font-size: 1rem;">${data.response[0].city.toUpperCase()}</h2>
            <div id="innerDiv">
              <img src="${data.response[0].img}" alt="Weather icon">
              <p><strong>${data.response[0].main_weather.toUpperCase()}</strong></p>
              <p>${data.response[0].temperature} °C | ${data.response[0].wind_speed} m/s | ${data.response[0].humidity}%</p>
              <p>${data.response[0].DATE_}</p>
              <p><strong>${data.response[0].Day_Today}</strong></p>
            </div>`;}

          if(data.response[1]){
          dayCard2.innerHTML=`<h2 style="font-weight: bold; font-size: 1rem;">${data.response[1].city.toUpperCase()}</h2>
            <div id="innerDiv">
              <img src="${data.response[1].img}" alt="Weather icon">
              <p><strong>${data.response[1].main_weather.toUpperCase()}</strong></p>
              <p>${data.response[1].temperature} °C | ${data.response[1].wind_speed} m/s | ${data.response[1].humidity}%</p>
              <p>${data.response[1].DATE_}</p>
              <p><strong>${data.response[1].Day_Today}</strong></p>
            </div>`;}

          if(data.response[2]){
          dayCard3.innerHTML = `<h2 style="font-weight: bold; font-size: 1rem;">${data.response[2].city.toUpperCase()}</h2>
            <div id="innerDiv">
              <img src="${data.response[2].img}" alt="Weather icon">
              <p><strong>${data.response[2].main_weather.toUpperCase()}</strong></p>
              <p>${data.response[2].temperature} °C | ${data.response[2].wind_speed} m/s | ${data.response[2].humidity}%</p>
              <p>${data.response[2].DATE_}</p>
              <p><strong>${data.response[2].Day_Today}</strong></p>
            </div>`;}

          if(data.response[3]){
          dayCard4.innerHTML=`<h2 style="font-weight: bold; font-size: 1rem;">${data.response[3].city.toUpperCase()}</h2>
            <div id="innerDiv">
              <img src="${data.response[3].img}" alt="Weather icon">
              <p><strong>${data.response[3].main_weather.toUpperCase()}</strong></p>
              <p>${data.response[3].temperature} °C | ${data.response[3].wind_speed} m/s | ${data.response[3].humidity}%</p>
              <p>${data.response[3].DATE_}</p>
              <p><strong>${data.response[3].Day_Today}</strong></p>
            </div>`;}

          if(data.response[4]){
          dayCard5.innerHTML=`<h2 style="font-weight: bold; font-size: 1rem;">${data.response[4].city.toUpperCase()}</h2>
            <div id="innerDiv">
              <img src="${data.response[4].img}" alt="Weather icon">
              <p><strong>${data.response[4].main_weather.toUpperCase()}</strong></p>
              <p>${data.response[4].temperature} °C | ${data.response[4].wind_speed} m/s | ${data.response[4].humidity}%</p>
              <p>${data.response[4].DATE_}</p>
              <p><strong>${data.response[4].Day_Today}</strong></p>
            </div>`;}

          if(data.response[5]){
          dayCard6.innerHTML=`<h2 style="font-weight: bold; font-size: 1rem;">${data.response[5].city.toUpperCase()}</h2>
            <div id="innerDiv">
              <img src="${data.response[5].img}" alt="Weather icon">
              <p><strong>${data.response[5].main_weather.toUpperCase()}</strong></p>
              <p>${data.response[5].temperature} °C | ${data.response[5].wind_speed} m/s | ${data.response[5].humidity}%</p>
              <p>${data.response[5].DATE_}</p>
              <p><strong>${data.response[5].Day_Today}</strong></p>
            </div>`;}

          if(data.response[6]){
          dayCard7.innerHTML=`<h2 style="font-weight: bold; font-size: 1rem;">${data.response[6].city.toUpperCase()}</h2>
            <div id="innerDiv">
              <img src="${data.response[6].img}" alt="Weather icon">
              <p><strong>${data.response[6].main_weather.toUpperCase()}</strong></p>
              <p>${data.response[6].temperature} °C | ${data.response[6].wind_speed} m/s | ${data.response[6].humidity}%</p>
              <p>${data.response[6].DATE_}</p>
              <p><strong>${data.response[6].Day_Today}</strong></p>
            </div>`;}


          if (data.status = "success") {
            resultContain.innerHTML = `
            `;
          } else {
          resultContain.innerHTML = `<p>City not found</p>`;
         }
        }
          const searchResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=1f412f5a9165f24c9d27eab6e2a872c4`)
          const searchData = await searchResponse.json();
          console.log(searchData);
          const timeZone = searchData.timezone;
          const now = new Date();
          const localDate = new Date(now.getTime()+ (timeZone*1000));
          resultContain.innerHTML = `
            <h2 style="font-weight: bold; font-size: 2rem;">${searchData.name}, ${searchData.sys.country}</h2>
            <p style="color: black; font-weight: bold; font-size: 2.5rem;"> ${"Day: ", localDate.toLocaleString('en-US', {weekday: 'long'})}</p>
            <p style="color: black; font-weight: bold;"> ${"Date and Time: ", localDate.toLocaleString()}</p>
            <div style="font-weight: bold">
              <img src="https://openweathermap.org/img/wn/${searchData.weather[0].icon}@2x.png" alt="Weather icon">
              <p><strong>${searchData.weather[0].description.toUpperCase()}</strong></p>
              <p>🌡${Math.round(searchData.main.temp)} °C | 💨${searchData.wind.speed} m/s | 💧${searchData.main.humidity}%</p>
            </div>`; 
    }