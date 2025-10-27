import './style.css';

function LoginBanner(){
    return(
        <div  className='bannerLogin'>
            <div className='backgroundLogin-dark'></div>

            <div className='bannerInfLogin'> 
                <div className='bannerTitleLogin'>
                    <h1>Entre na sua conta</h1>
                    <strong>AGORA!</strong>
                </div>

                <div className='bannerDescriptionLogin'>
                    <p>Bem-vindo de volta! Entre na sua conta e acompanhe o clima das suas cidades favoritas em tempo real.</p>
                </div>
            </div>
        </div>
    )
}

export default LoginBanner;