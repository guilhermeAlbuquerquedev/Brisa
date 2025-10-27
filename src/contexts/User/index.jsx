import { createContext, useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../services/firebaseConnections";

export const UserContext = createContext();

function UserProvider({children}){ 
    const [user, setUser] = useState(null)

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (user)=>{
            if (user) {
                setUser({
                    uid: user.uid,
                    email: user.email
            })
            }else{
                setUser(null)
            }
        })

        return () => unsubscribe()
    }, [])

    return(
        <UserContext.Provider value={{user, setUser}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider;