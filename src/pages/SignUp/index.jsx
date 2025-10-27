import './style.css';
import SignUpBanner from '../../components/SingnUpBanner';
import SignUpForm from '../../components/SingnUpForm';
import { useState, useEffect } from 'react';

function SignUp(){

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 910)
        
            useEffect(()=>{
                function handleResize(){
                    setIsMobile(window.innerWidth <= 910)
                }
        
                window.addEventListener("resize", handleResize);
        
                return() => window.removeEventListener("resize", handleResize)
            }, [])  

    return(
        <div className='signUp-container'>
            <div className='signUp-console'>
                {!isMobile && (
                    <SignUpBanner/>
                )}
                <SignUpForm/>
            </div>
        </div>
    )
}

export default SignUp