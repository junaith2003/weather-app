import React, { useState } from 'react'

const WeatherReport = () => {
  const [city, setCity] = useState("")
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

  const getWeather = () => {
    if (!city) {
      setError("Please enter a city name")
      return
    }
    setLoading(true)
    setError("")
    setWeatherData(null)

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
      .then(res => res.json())
      .then(data => {
        if (data.cod !== 200) {
          setError(data.message)
        } else {
          setWeatherData(data)
        }
      })
      .catch(() => setError("Failed to fetch weather"))
      .finally(() => setLoading(false))
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-cover bg-center'
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1562155618-e1a8bc2eb04f?q=80&w=1191&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
      
      <div className='p-8 bg-white/20 backdrop-blur-md shadow-lg space-y-6 m-5 rounded-xl w-full max-w-lg'>
        
        {/* Heading */}
        <div className='space-y-3 text-center'>
          <h1 className='text-4xl font-bold text-cyan-300'>Weather Report 🌤</h1>
          <p className='text-xl font-medium text-gray-200'>I can give you a weather report about your city...!</p>
        </div>

        {/* Input + Button */}
        <div className="text-center">
          <input 
            className='bg-transparent border border-cyan-300 placeholder-gray-200 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded px-3 py-2 mr-2'
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder='Enter city name'
          />
          <button 
            onClick={getWeather}
            className='bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-md transition duration-200'>
            Get Report
          </button>
        </div>

        <hr className="border-gray-400" />

        {/* Weather Card */}
        <div className='text-xl font-semibold text-gray-100 text-center'>
          {loading && <p>Loading...</p>}
          {error && <p className="text-red-400">{error}</p>}

          {weatherData && (
            <div className="space-y-2">
              <h2>🌍 {weatherData.name}</h2>
              <img 
                className="mx-auto"
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} 
                alt={weatherData.weather[0].description}
              />
              <h2>Weather: {weatherData.weather[0].main}</h2>
              <h2>Temperature: {Math.round(weatherData.main.temp)}°C</h2>
              <h2>Description: {weatherData.weather[0].description}</h2>
              <h2>Humidity: {weatherData.main.humidity}%</h2>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default WeatherReport
