import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Favorites from "./pages/Favorites";

import Header from "./components/Header";


function RoutesApp({climateInfo, fiveDays, getData}){

    const location = useLocation()
    const noHeaderRoutes = ['/signUp', '/login']

    const inNoHeaderPage = noHeaderRoutes.includes(location.pathname)

    return(

        <>
        {!inNoHeaderPage && 
            <Header getData={getData} />
        }

            <Routes>
                <Route path="/" element={<Home climateInfo={climateInfo} fiveDays={fiveDays}/>}/>
                <Route path="/favoritos" element={<Favorites getData={getData}/>}/>
                <Route path="/signUp" element={<SignUp/>} />
                <Route path="/login" element={<Login/>} />
            </Routes>
        </>

    )
}

export default RoutesApp