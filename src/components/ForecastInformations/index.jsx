import './style.css'

function ForecastInformations({fiveDays}){
    let dailyForecast = {}

    for(let forecast of fiveDays.list){
        const date = new Date(forecast.dt * 1000).toLocaleDateString()
        if (!dailyForecast[date]) {
            dailyForecast[date] = forecast
        }
    }
    
    const nextFiveDays = Object.values(dailyForecast).slice(1,6)

    function convertDate(date){
        const newDate = new Date(date.dt * 1000).toLocaleDateString('pt-br', {weekday: 'long'})

        return newDate
    }

    return(
        <div className='Forecast-inf'>
            <div className='days'>
                {nextFiveDays.map((item)=>{
                    return(
                        <div key={item.dt} className='day-box'>
                            <strong>{convertDate(item)}</strong>
                            <img src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`} alt="climate" />
                            <p>{Math.round(item.main.temp_min)}°C / {Math.round(item.main.temp_max)}°C</p>
                            <p>{item.weather[0].description}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default ForecastInformations