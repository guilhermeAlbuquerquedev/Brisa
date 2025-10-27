import './style.css';
import LoginBanner from '../../components/LoginBanner';
import LoginForm from '../../components/LoginForm';
import { useState, useEffect } from 'react';

function Login(){

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 910)
    
        useEffect(()=>{
            function handleResize(){
                setIsMobile(window.innerWidth <= 910)
            }
    
            window.addEventListener("resize", handleResize);
    
            return() => window.removeEventListener("resize", handleResize)
        }, [])  

    return(
        <div className='login-container'>
            <div className='login-console'>
                {!isMobile && (
                    <LoginBanner/>
                )}
                <LoginForm/>
            </div>
        </div>
    )
}

export default Login;