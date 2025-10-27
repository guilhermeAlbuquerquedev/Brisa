import './style.css';
import Inputs from '../Inputs';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../services/firebaseConnections';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { toast } from 'react-toastify';

function SignUpForm(){

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState(null)

    const navigate = useNavigate()

    async function newUser(e){
        e.preventDefault();
        try {
            await createUserWithEmailAndPassword(auth, email, password)

            setEmail("")
            setPassword("")
            navigate('/')
        }catch (error){
            if (error.code === 'auth/weak-password'){
                toast.error("Senha muito fraca")
            }else if (error.code === 'auth/email-already-in-use'){
                toast.error("Email já existe")
            }else if (error.code === 'auth/invalid-email'){
                toast.error("Email inválido.Digite um email válido")
            }
        }
            
    }

    return(
        <div className='signUpContainer'>
            <div className='formSignUp'>
                <div className='titleSignUp'><h1>Cadastrar</h1></div>
                <form onSubmit={newUser}>
                    <Inputs
                        email = {email}
                        setEmail = {setEmail}
                        password = {password}
                        setPassword = {setPassword}
                     />

                    <div className='buttonSignUp'>
                        <button type='submit'>Criar</button>
                        <p>Já tem uma conta? <Link to="/login">Entrar</Link></p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default SignUpForm