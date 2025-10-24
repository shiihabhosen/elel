import React from 'react'
import LoginPage from './Component/LoginPage'
import DataSave from './Component/DataPage/DataSave'
import Profile from './Component/DataPage/Profile'

const Home = () => {
  return (
    <>
      {/* <LoginPage/> */}
      <DataSave/>
      <Profile/>
    </>
  )
}

export default Home
