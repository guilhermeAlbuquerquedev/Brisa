import './style.css'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiAlignRight } from "react-icons/fi";
import { AiFillHome } from "react-icons/ai";
import { FaStar } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";

function HeaderMobile({city, setCity, getData, logout, user}){

    const [myMenu, setMyMenu] = useState(false)

    return(

        <div>
            <div className='mobile-menu-icon'>
                <a className='icon' onClick={()=> setMyMenu(!myMenu)}><FiAlignRight/></a>
            </div>
            
            
            <div className={`mobile-menu ${myMenu ? "open" : ""}`}>
            
                <div className='mobile-search'>
                    <input type='text' placeholder='Digite sua cidade' value={city} onChange={(e) => setCity(e.target.value)}/>
                    <button onClick={()=>{getData(city); setMyMenu(false);}}><FaSearch/></button>
                </div>
            
                <div className='mobile-nav'>
                    <Link className='mobile-home' to="/" onClick={()=> setMyMenu(false)}><AiFillHome/> Home</Link>
                    <Link className='mobile-favoritos' to="/favoritos" onClick={()=> setMyMenu(false)}><FaStar/> Favoritos</Link>
                </div>
            
                <div className='mobile-auth'>
                    {user ? (
                        <Link onClick={()=>{logout(); setMyMenu(false)}} className='btm mobile-logout' to="/#">Logout</Link>
                        ) : (
                        <>
                            <Link className='btm mobile-login' to="/login" onClick={()=> setMyMenu(false)}>Login</Link>
                            <Link className='btm mobile-signup' to="/signUp" onClick={()=> setMyMenu(false)}>Sign up</Link>
                        </>
                    )}
                </div>
                            
            </div>
        </div>
    )
}

export default HeaderMobile