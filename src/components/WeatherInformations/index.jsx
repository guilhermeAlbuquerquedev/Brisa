import './style.css'
import sunCloud from '../../assets/sun-cloud_15337308.png';
import { useContext} from 'react'
import { db } from '../../services/firebaseConnections';
import { setDoc, doc, getDoc } from 'firebase/firestore';
import { UserContext } from '../../contexts/User';
import { toast } from 'react-toastify';

function WeatherInformations({climateInfo}){

    const {user, setUser} = useContext(UserContext)

    async function addFavorites() {
        if (!user || !user.uid) {
            toast.warn("Você precisa estar logado para adicionar aos favoritos!")
            return
        }

        try {
            const pathRef = doc(db, "users", user.uid, "favorites", climateInfo.name)
            const docSnap = await getDoc(pathRef)

            if (!docSnap.exists()) {
                await setDoc(pathRef,{
                    location: climateInfo.name,
                    temperature: Math.round(climateInfo.main.temp),
                    add: new Date()
                });
                toast.success("Localização salva com sucesso 🌞");
            }else{
                toast.error("Esse local já está favoritado");
            }

        } catch (error) {
            toast.error("Algo deu errado!");
        }

    }

    return(
        <div className="weather-inf">
            <div className='main-inf'>
                <div className='inf-title'>
                    <div className='favorite'>
                        <h1>{climateInfo.name}</h1>
                         <a onClick={addFavorites}>favoritar</a> 
                    </div>
                    <h3>{climateInfo.weather[0].description}</h3>
                </div>
                <div className='temperature-inf'>
                    <img src={`https://openweathermap.org/img/wn/${climateInfo.weather[0].icon}@2x.png`} alt="climate" />
                    <span>{Math.round(climateInfo.main.temp)}°C</span>
                </div>
            </div>

            <div className='secondary-inf'>

                <div className='sun-img'>
                    <img src={sunCloud} alt="sun" />
                </div>

                <div className='weather-details'>
                    <div>
                        <h2>Sensação térmica:</h2>
                        <span>{Math.round(climateInfo.main.feels_like)}°C</span>
                    </div>

                    <div>
                        <h2>Umidade:</h2>
                        <span>{Math.round(climateInfo.main.humidity)}%</span>
                    </div>

                    <div>
                        <h2>Presão:</h2>
                        <span>{Math.round(climateInfo.main.pressure)} hPa</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default WeatherInformations