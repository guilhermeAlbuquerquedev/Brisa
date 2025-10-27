import './style.css'
import WeatherInformations from '../../components/WeatherInformations'
import ForecastInformations from '../../components/ForecastInformations';
import { WiNightStormShowers } from "react-icons/wi";


function Home({climateInfo, fiveDays}){

    if(
        !climateInfo || 
        !climateInfo.weather || 
        !fiveDays || 
        !fiveDays.list 
    ){
        return(
            <div className='alert-message'>
                {<WiNightStormShowers/>}
                <p>Pesquise o nome de uma cidade para ver o clima</p>
            </div>
        )
    }

    return(
        <div className='weather-container'>
            <WeatherInformations climateInfo={climateInfo}/>
            <ForecastInformations fiveDays={fiveDays}/>
        </div>
    )
}

export default Home