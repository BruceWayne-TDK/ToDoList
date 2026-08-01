import React, { useEffect, useState } from 'react';

function Weather(){ 

    const [fetchedW, setFetchedW] = useState("");
    const [weather, setWeather] = useState(null);

  
    useEffect(() => { 
       navigator.geolocation.getCurrentPosition((position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                getWeatherByCoords(lat,lon)


       })
    }, []);

    function handleInputChange(event){
        setFetchedW(event.target.value)
    };

    async function getWeatherByCityName(cityName){
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=ee20f48fd8c213031a776984e28a3b70`);
        const data = await response.json();
        setWeather(data);
        console.log(data);
           setFetchedW("");
    };
    async function getWeatherByCoords(lat, lon){
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=ee20f48fd8c213031a776984e28a3b70`);
        const data = await response.json();
        setWeather(data);
        console.log(data);
        
    };



 return(<div className='major'>
            <input type="text"
                    placeholder="Enter city"
                    value={fetchedW}
                    onChange={handleInputChange}
                    onKeyDown={(e)=> {
                        if (e.key == "Enter") { 
                            getWeatherByCityName(fetchedW);
                             }
                        }
                    }/>
            <button onClick={() => {getWeatherByCityName(fetchedW)}}
                    className="search">
                        Fetch
                    </button>
                     <h1 className='city'> 📍{weather?.name}, {weather?.sys.country}</h1> 
        <div className='info'>
            <div className='photo'><img src={`https://openweathermap.org/img/wn/${weather?.weather?.[0]?.icon}@4x.png`} alt="weather icon"/></div>
            <h1>{weather?.main?.temp} °C </h1> 
            <p className='desc'> {weather?.weather[0]?.main}</p>
            
            <div className='extraInfo'>
            <p>Humidity : {weather?.main?.humidity}%</p>
            <p>Wind speed: {weather?.wind?.speed} km/h</p>
            <p>Max : {weather?.main?.temp_max} °C</p>
            <p>Min : {weather?.main?.temp_min} °C</p>
            </div>
            </div>

    </div>);
}

export default Weather