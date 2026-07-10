
const searchInput=document.querySelector('#search');
const searchBtn=document.querySelector('#searchBtn');
const countryName = document.getElementById('country');
const dayElement=document.getElementById('day');
const dateElement = document.getElementById('date');
const timeElement = document.getElementById('time');
const temperature=document.getElementById('temp');
const WeatherCondition=document.getElementById('HotCold');
const Humidity=document.getElementById('humidity');
const WindSpeed=document.getElementById('windspeed');
const cityName=document.getElementById('city');
const WeatherIcon=document.getElementById('WeatherIcon');
const loading=document.getElementById('loading');
const feelslike=document.getElementById('feelslike');
const weatherCard=document.querySelector('.weather-card');
const lastUpdated=document.getElementById('lastUpdated');
const sunrise=document.getElementById('sunrise');
const sunset=document.getElementById('sunset');
const forecastContainer=document.getElementById('forecast-container');


const ICONS = {
  Clear: "https://yashika-weather-app-assets.s3.ap-south-1.amazonaws.com/icons/sun.png",
  Clouds: "https://yashika-weather-app-assets.s3.ap-south-1.amazonaws.com/icons/cloud.png",
  Rain: "https://yashika-weather-app-assets.s3.ap-south-1.amazonaws.com/icons/rain.png",
  Snow: "https://yashika-weather-app-assets.s3.ap-south-1.amazonaws.com/icons/snow.png",
  Thunderstorm: "https://yashika-weather-app-assets.s3.ap-south-1.amazonaws.com/icons/storm.png"
};

searchInput.addEventListener("keydown",function(event){
if(event.key==="Enter"){
  getWeather(); 
}
}); 

async function getWeather() {
   try{
      const city=searchInput.value.trim();
    if(city===""){
       alert("Please Enter a city name");
       return;
    }
    loading.innerText="Fetching weather data........";
    // const URL=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const URL=`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
    const response=await fetch(URL);
    const data=await response.json();
    const current = data.list[0];
     const timezone=data.city.timezone;
    if(Number(data.cod)!==200){
     alert("City not found"); 
     return;
    }
    
    searchInput.value="";
     console.log(data.list);
     console.log(forecastContainer);
  forecastContainer.style.background=weatherCard.style.background;
  forecastContainer.innerHTML="";
   for(let i=0; i<data.list.length; i+=8){
     const forecast=data.list[i];
    const day = new Date(forecast.dt * 1000)
    .toLocaleDateString('en-US',{
     weekday:'short' 
    });
      const temp=forecast.main.temp.toFixed(0);
      const condition=forecast.weather[0].main;
     const iconURL =ICONS[condition] || ICONS.Clouds;
      const card=`
      <div class="forecast-card">
      <p>${day}</p>
       <div class="forecast-condition">
     <img src="${iconURL}" />
   <span>${condition}</span>
</div>
      <p>${temp}°C</p>
      </div>
   `;
   forecastContainer.innerHTML+=card;
     
}

    
      cityName.innerText=data.city.name; 
      temperature.innerText=current.main.temp.toFixed(1);
       Humidity.innerText=current.main.humidity;
      WindSpeed.innerText=(current.wind.speed*3.6).toFixed(1); 
      feelslike.innerText=current.main.feels_like.toFixed(1);
      const condition = current.weather[0].main;
     WeatherCondition.innerText = condition;
      countryName.innerText=data.city.country;
    const now=new Date();
    const utcTime=now.getTime()+now.getTimezoneOffset()*60000;

    const cityTime=new Date(utcTime+timezone*1000);
    
      const sunriseTime = new Date(data.city.sunrise * 1000);
const sunsetTime = new Date(data.city.sunset * 1000);
        sunrise.innerText = sunriseTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
});
    
sunset.innerText = sunsetTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
});
   const updatedTime=new Date(current.dt*1000);
       lastUpdated.innerText=updatedTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
});
dayElement.innerText =cityTime.toLocaleDateString('en-US', {
    weekday: 'long'
});
     
dateElement.innerText =
cityTime.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
});

timeElement.innerText =
cityTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit'
});
  
 

WeatherIcon.src = ICONS[current.weather[0].main] || ICONS.Clouds;
   }catch(error){  
      // console.log(error);
      alert("Something went wrong. Please try again");
   }finally{
     loading.innerText=""; 
   }
}

searchBtn.addEventListener('click',getWeather);





