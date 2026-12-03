import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Overview from './pages/Overview'
import Login from './pages/Login'
import Register from './pages/Register'
import Wallet from './pages/Wallet'

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Overview></Overview>}></Route>
      <Route path='/login' element={<Login></Login>}></Route>
      <Route path='/register' element={<Register></Register>}></Route>
      <Route path='/wallets/:id' element={<Wallet></Wallet>}></Route>
    </Routes>
    </>
  )
}

export default App
