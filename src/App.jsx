import { useState } from 'react';
import api from './services/api';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import RoutesApp from './routes'
import './App.css';

function App() {
  const [climateInfo, setClimateInfo] = useState({})
  const [fiveDays, setFiveDays] = useState({})
  

  async function getData(city){

    const apiKey = "b7acc4e5f61d57d5fc620dabf4b93572"
    const nameCity = city
  
    const weatherResult = await api.get('weather', {
      params:{
        q: nameCity,
        appid: apiKey,
        units: 'metric',
        lang: 'pt_br',
      }
    })
    setClimateInfo(weatherResult.data)
  
    const forecastResult = await api.get('forecast', {
      params:{
        q: nameCity,
        appid: apiKey,
        units: 'metric',
        lang: 'pt_br',
      }
    })
    setFiveDays(forecastResult.data)
  
  }

  return (
      <div className='App'>

        <ToastContainer autoClose={3000}/>

        <BrowserRouter>
          <RoutesApp
            climateInfo={climateInfo}
            fiveDays={fiveDays}
            getData={getData}
        />
        </BrowserRouter>

      </div>
  )
}

export default App
