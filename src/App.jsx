import { useState } from 'react'

import './App.css'
import{ Routes, Route} from 'react-router-dom'
import SignUp from './Components/SignUp.jsx'
import Login from './Components/Login.jsx'
import Home from './Pages/Home.jsx'
import { AuthProvider } from './Context/AuthContext.jsx'
import Navbar from './Components/layout/Navbar.jsx'
import Productcard from './Components/layout/Productcard.jsx'

function App() {
  return (
    <>
      <AuthProvider>
        <Navbar />
      <Routes>
        <Route path='signup' element={<SignUp/>} />
        <Route path='/login' element={<Login />} />
        <Route path="/home" element={<Home />} />
        
      </Routes>
      </AuthProvider>
    </>
  )
}

export default App
