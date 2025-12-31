
import React from "react";
import { auth } from "../Firebase/Firebase";


import { onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";

 export const AuthContext=createContext();
export const userAuth=()=>useContext(AuthContext);

export const AuthProvider=({children})=>{
    const [user,setUser]=useState(null)


    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
        })
        return ()=>unsubscribe();
    },[])

    return (
        <AuthContext.Provider value={{user}}>
            {children}
        </AuthContext.Provider>
    )
}