import React from 'react'
import Home from './Components/Pages/Home'
import Details from './Components/Details/Details'
import { BrowserRouter,Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import { userContext } from './userContext'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from './Components/Firebase/Firebase'
import MyAds from './Components/Pages/MyAds/MyAds'



function App() {
  const [user]=useAuthState(auth)

  return (
    <>
   
    <userContext.Provider value={user}>
    <BrowserRouter>
    <Routes>
     <Route path='/' element={<Home/>}/>
     <Route path='/details' element={<Details/>}/>
     <Route path='/my-ads' element={<MyAds/>}/>
    </Routes>
    </BrowserRouter>
    </userContext.Provider>
    </>
  )
}
export default App


