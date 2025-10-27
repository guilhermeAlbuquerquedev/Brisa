import './style.css'
import { useEffect, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, doc, deleteDoc, onSnapshot } from 'firebase/firestore';
import { UserContext } from '../../contexts/User';
import { db } from '../../services/firebaseConnections'
import { GiAlarmClock } from "react-icons/gi";
import { LiaUserAltSlashSolid } from "react-icons/lia";
import { BsMailbox } from "react-icons/bs";
import { toast } from 'react-toastify';

function Favorites({getData}){

    const [favoriteList, setFavoriteList] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const {user, setUser} = useContext(UserContext)

    useEffect(()=>{
    
        if (!user || !user.uid) return; 

        async function getFavorites() {
            const pathRefget = collection(db, "users", user.uid, "favorites")
            const favorites = onSnapshot(pathRefget, (snapshot)=>{
                let favList = []

                snapshot.forEach((item)=>{
                    favList.push({
                        location: item.data().location,
                        temperature: item.data().temperature,
                        add: item.data().add
                    })
                })
                setFavoriteList(favList)
                setLoading(false)
            })
        }

            getFavorites()

    }, [user])

    async function details(item){
        getData(item.location)
        navigate('/')
    }

    async function deleteLocation(item) {
        const pathRefDelete = doc(db, "users", user.uid, "favorites", item.location)

        try {
            await deleteDoc(pathRefDelete)
            toast.success("Item deletado com sucesso!!");
        } catch (error) {
            toast.error("Erro ao deletar");
        }
    }

    if (!user || !user.uid) {
        return(
            <div className='alert-message'>
                <LiaUserAltSlashSolid/>
            <p>Entre ou crie uma conta para carregar os dados</p>
            </div>
        )
    }

    if (favoriteList.length === 0) {
        return(
            <div className='alert-message'>
                <BsMailbox/>
            <p>Nenhum favoritado encontrado</p>
            </div>
        )
    }

    if (loading) {
        return(
            <div className='alert-message'>
                <GiAlarmClock/>
            <p>Carregando favoritados</p>
            </div>
        )
    }


    return(
        <div className='favorites-container'>

            <div className='favorites-title'>
                <h1>Favoritos:</h1>
            </div>

            <div className='favorite-locations'>
                {favoriteList.map((item, index)=>{
                    return(
                        <div className='location' key={index}>
                            <div className='locationInf'>
                                <span>{item.location} </span>
                                <p>{item.temperature}°C</p>
                            </div>

                            <div className='locationbts'>
                                <button className='btn-Details' onClick={()=>{details(item)}}>Detalhes</button>
                                <button className='btn-Delete' onClick={()=>{deleteLocation(item)}}>Excluir</button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Favorites