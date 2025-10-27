import './style.css'
import { useState, useContext, useEffect } from 'react'
import HeaderMobile from '../HeaderMobile';
import { Link } from 'react-router-dom'
import { AiFillHome } from "react-icons/ai";
import { FaStar } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { UserContext } from '../../contexts/User';
import { auth } from '../../services/firebaseConnections';
import { signOut } from 'firebase/auth';
import { toast } from 'react-toastify';

function Header({getData}){

    const {user, setUser} = useContext(UserContext)
    const [city, setCity] = useState("")
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 970)

    useEffect(()=>{
        function handleResize(){
            setIsMobile(window.innerWidth <= 970)
        }

        window.addEventListener("resize", handleResize);

        return() => window.removeEventListener("resize", handleResize)
    }, [])  

    async function logout(){
        try {
            await signOut(auth)
            setUser(null)
        } catch (error) {
            toast.warn("Algo deu errado")
        }
    }

    return(

        <header>
            <Link className='logo' to="/">BRISA</Link>

            <div className='navegation'>
                <Link className='home' to="/"><AiFillHome/> Home</Link>
                <Link className='favoritos' to="/favoritos"><FaStar/> Favoritos</Link>
            </div>

            <div className='search'>
                <input type='text' placeholder='Digite sua cidade' value={city} onChange={(e) => setCity(e.target.value)}/>
                <button onClick={()=>{getData(city)}}><FaSearch/></button>
            </div>

            <div className='auth-buttons'>
                {user ? (
                    <Link onClick={logout} className='btn btn-secondary big' to="/#">Logout</Link>
                ) : (
                    <>
                        <Link className='btn btn-secondary' to="/login">Login</Link>
                        <Link className='btn btn-primary' to="/signUp">Sign up</Link>
                    </>
                )}
            </div>

        {isMobile && (
            <HeaderMobile
                city={city}
                setCity={setCity}
                getData={getData}
                logout={logout}
                user={user}
            />
        )}
            
        </header>
    )
}

export default Header