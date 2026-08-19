import { useState } from 'react'

import './App.css'
import{ Routes, Route} from 'react-router-dom'
import SignUp from './Components/SignUp.jsx'
import Login from './Components/Login.jsx'
import Home from './Pages/Home.jsx'
import { AuthProvider } from './Context/AuthContext.jsx'
import Navbar from './Components/layout/Navbar.jsx'
import Productcard from './Components/layout/Productcard.jsx'
import ProtectedRoute from './Components/ProtectedRoute.jsx'
import Products from './Pages/Products.jsx'
function App() {
  return (
    <>
      <AuthProvider>
        <Navbar />
      <Routes>
        <Route path='signup' element={<SignUp/>} />
        <Route path='/login' element={<Login />} />
        <Route path="/home" element={ <ProtectedRoute> <Home /> </ProtectedRoute> } />
        <Route path="/product/:id" element={ <ProtectedRoute> <Products /> </ProtectedRoute> } />
      </Routes>
      </AuthProvider>
    </>
  )
}

export default App
