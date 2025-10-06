const API_BASE_URL = '/api/weather';
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const geoBtn = document.getElementById('geoBtn');
const latInput = document.getElementById('latInput');
const lonInput = document.getElementById('lonInput');
const coordsBtn = document.getElementById('coordsBtn');

const loading = document.getElementById('loading');
const error = document.getElementById('error');
const weatherSection = document.getElementById('weatherSection');
const cityNameEl = document.getElementById('cityName');
const weatherIconEl = document.getElementById('weatherIcon');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const windSpeedEl = document.getElementById('windSpeed');
const humidityEl = document.getElementById('humidity');
const feelsLikeEl = document.getElementById('feelsLike');
const sunriseEl = document.getElementById('sunrise');
const sunsetEl = document.getElementById('sunset');
const forecastCards = document.getElementById('forecastCards');
const themeToggle = document.getElementById('themeToggle');

// ===== Loader & Error =====
function showLoading(){ hideError(); hideWeather(); loading.classList.remove('hidden'); }
function hideLoading(){ loading.classList.add('hidden'); }
function showError(msg){ error.textContent = msg; error.classList.remove('hidden'); hideLoading(); hideWeather(); }
function hideError(){ error.classList.add('hidden'); }
function showWeather(){ weatherSection.classList.remove('hidden'); }
function hideWeather(){ weatherSection.classList.add('hidden'); }

// ===== Fetch Weather =====
async function fetchWeather(query){
  let url = typeof query === 'string'?`${API_BASE_URL}?city=${encodeURIComponent(query)}`:`${API_BASE_URL}?lat=${query.lat}&lon=${query.lon}`;
  try{
    const resp = await fetch(url);
    if(!resp.ok) throw new Error('City not found or API error');
    return await resp.json();
  }catch(err){ throw new Error(err.message||'Failed to fetch weather data'); }
}

// Fetch weather by coordinates
async function fetchWeatherByCoords(lat, lon){
  if(!lat || !lon){ showError("Latitude and longitude are required"); return; }
  showLoading();
  try {
    const data = await fetchWeather({ lat, lon });
    displayWeather(data);
  } catch(err){
    showError(err.message);
  }
}

// ===== Display Weather =====
function displayWeather(data){
  hideLoading(); hideError(); showWeather();

  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
  weatherIconEl.src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  weatherIconEl.alt = data.weather[0].description;
  temperatureEl.textContent = `${Math.round(data.main.temp)}°C`;
  descriptionEl.textContent = data.weather[0].description;
  windSpeedEl.textContent = `${data.wind.speed} m/s`;
  humidityEl.textContent = `${data.main.humidity}%`;
  feelsLikeEl.textContent = `${Math.round(data.main.feels_like)}°C`;
  sunriseEl.textContent = new Date(data.sys.sunrise*1000).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  sunsetEl.textContent = new Date(data.sys.sunset*1000).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});

  // Particle intensity + wind
  let intensityLevel = 1;
  let wind = data.wind.speed || 0;
  if(data.weather[0].main.toLowerCase()==='rain') intensityLevel=Math.min(Math.round(data.rain?.['1h']||1),3);
  else if(data.weather[0].main.toLowerCase()==='snow') intensityLevel=Math.min(Math.round(data.snow?.['1h']||1),3);
  if(window.setWeatherParticles) setWeatherParticles(data.weather[0].main,intensityLevel, wind);

  // 5-day forecast
  forecastCards.innerHTML = '';
  if(data.forecast && data.forecast.length){
    const dailyForecast=[];
    const seenDays=new Set();
    data.forecast.forEach(item=>{
      const date=new Date(item.dt*1000);
      const day=date.toLocaleDateString('en-US',{weekday:'short'});
      if(!seenDays.has(day)){
        seenDays.add(day);
        dailyForecast.push({
          day,
          temp:item.main.temp,
          min:item.main.temp_min,
          max:item.main.temp_max,
          icon:item.weather[0].icon,
          desc:item.weather[0].description
        });
      }
    });
    dailyForecast.slice(0,5).forEach(f=>{
      const card=document.createElement('div');
      card.className='forecast-card';
      card.innerHTML=`
        <div>${f.day}</div>
        <img src="http://openweathermap.org/img/wn/${f.icon}@2x.png" alt="${f.desc}">
        <div>${Math.round(f.temp)}°C</div>
        <div class="min-max">Min: ${Math.round(f.min)}°C / Max: ${Math.round(f.max)}°C</div>
      `;
      forecastCards.appendChild(card);
    });
  }
}

// ===== Event Listeners =====
searchBtn.addEventListener('click', async ()=>{
  const city=cityInput.value.trim();
  if(!city){ showError('Please enter a city name'); return; }
  showLoading();
  try{
    const data=await fetchWeather(city);
    displayWeather(data);
    cityInput.value='';
  }catch(err){ showError(err.message); }
});
cityInput.addEventListener('keypress',e=>{ if(e.key==='Enter') searchBtn.click(); });

geoBtn.addEventListener('click',()=>{
  if(!navigator.geolocation){ showError('Geolocation not supported'); return; }
  navigator.geolocation.getCurrentPosition(pos=>{
    fetchWeatherByCoords(pos.coords.latitude,pos.coords.longitude);
  },err=>{
    showError("Failed to get location: "+err.message);
  },{enableHighAccuracy:true,timeout:10000,maximumAge:60000});
});


// Latitude/Longitude input
coordsBtn.addEventListener('click', () => {
  const lat = parseFloat(latInput.value.trim());
  const lon = parseFloat(lonInput.value.trim());
  if (!lat || !lon) { showError("Please enter valid latitude and longitude"); return; }
  
  fetchWeatherByCoords(lat, lon);

  // Clear inputs after fetching
  latInput.value = '';
  lonInput.value = '';
});


// ===== Theme =====
function setThemeByTime(){
  const hour=new Date().getHours();
  if(hour>=18||hour<6){
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    themeToggle.innerHTML='<i class="fa-solid fa-moon"></i> Light / Dark';
  }else{
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    themeToggle.innerHTML='<i class="fa-solid fa-sun"></i> Light / Dark';
  }
}
setThemeByTime();
themeToggle.addEventListener('click',()=>{
  document.body.classList.toggle('dark-mode');
  document.body.classList.toggle('light-mode');
  themeToggle.innerHTML=document.body.classList.contains('dark-mode')?'<i class="fa-solid fa-moon"></i> Light / Dark':'<i class="fa-solid fa-sun"></i> Light / Dark';
});

// ===== Initialize =====
hideWeather();
hideError();