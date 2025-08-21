import { useState } from 'react'
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import WeatherReport from './components/WeatherReport'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<WeatherReport/>}/>
    </Routes>
    </BrowserRouter>
  )
}


export default App
