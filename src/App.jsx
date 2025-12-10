import React from 'react'

import Home from './Components/Pages/Home'
import Details from './Components/Details/Details'
import { BrowserRouter,Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
     <Route path='/' element={<Home/>}/>
     <Route path='/details' element={<Details/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App


