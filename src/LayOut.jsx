import React from 'react'
import Navber from './Component/DataPage/Navber'
import { Outlet } from 'react-router'

const LayOut = () => {
  return (
    <>
      <Navber/>
      <Outlet/>
    </>
  )
}

export default LayOut
