import React from 'react'

import { Route, Routes } from 'react-router-dom'
import Home from './components/pages/Home'
import SignUp from './components/pages/SignUp'
import SignIn from './components/pages/SignIn'
import Login from './components/pages/Login'
import Navbar from './components/Header/Navbar'
import Protect from './ProtectRoutes/Protect'

function App() {
  return (
    <>
      <Navbar/>
     <Routes>
      <Route path='/' element={
        <Home/>
      }/>
      <Route path='/sign-up' element={<SignUp/>}/>
      <Route path='/sign-in' element={<SignIn/>}/>
      <Route path='/login' element={<Login/>}/>
     </Routes>
    </>
  )
}

export default App
