import { useState } from 'react'
import './App.css'
import LoginPage from './Component/LoginPage'
import Navber from './Component/DataPage/Navber'
import DataSave from './Component/DataPage/DataSave'
import Profile from './Component/DataPage/Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <LoginPage/>
      <Navber/> 
      <DataSave/> 
      <Profile/>
    </>
  )
}

export default App
