import './style.css';
import Inputs from '../Inputs';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../services/firebaseConnections';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { toast } from 'react-toastify';

function LoginForm(){

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState(null)

    const navigate = useNavigate()

    async function loginUser(e) {
        e.preventDefault();
        
        try {
            await signInWithEmailAndPassword(auth, email, password)

            setEmail("")
            setPassword("")
            navigate('/')
        } catch (error) {
            toast.error("opssss...Algo deu errado")
        }
    }

    return(
        <div className='loginContainer'>
            <div className='formLogin'>
                <div className='titleLogin'><h1>Entrar</h1></div>
                <form onSubmit={loginUser}>
                    <Inputs
                        email = {email}
                        setEmail = {setEmail}
                        password = {password}
                        setPassword = {setPassword}
                    />

                    <div className='buttonLogin'>
                        <button type='submit'>Entrar</button>
                        <p>Não tem uma conta? <Link to="/signUp">Cadastre-se</Link></p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LoginForm;