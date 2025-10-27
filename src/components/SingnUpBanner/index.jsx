import './style.css';

function SignUpBanner(){
    return(
        <div className='bannerSignUp'>

            <div className='backgroundSignUp-dark'></div>

            <div className='bannerInfSignUp'> 
                <div className='bannerTitleSignUp'>
                    <h1>Crie sua conta</h1>
                    <strong>AGORA!</strong>
                </div>

                <div className='bannerDescriptionSignUp'>
                    <p>Cadastre-se e acompanhe a previsão do tempo das suas cidades favoritas, com praticidade e em tempo real!</p>
                </div>
            </div>
        </div>
    )
}

export default SignUpBanner