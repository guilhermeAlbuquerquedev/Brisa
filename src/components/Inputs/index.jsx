import './style.css';

function Inputs({email, setEmail, password, setPassword}){
    return(
        <div className='formFields'>
            <label>Email</label>
            <input type='email' placeholder='Digite seu Email' value={email} onChange={(e)=> setEmail(e.target.value)}/>

            <label>Senha</label>
            <input type='password' placeholder='Digite sua senha' value={password} onChange={(e)=> setPassword(e.target.value)}/>
        </div>
    )
}

export default Inputs;