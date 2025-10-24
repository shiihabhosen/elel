import React from 'react'
import logo from '../../assets/logo2.png'
import { IoMdNotifications } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import Container from '../Container';

const Navber = () => {
  return (
    <>
        <div className='w-full h-[72px] bg-[#2c3e50] '>
      <Container>
       <div className='flex justify-between items-center'>
         <div>
            <img src={logo} alt="" className='w-[50] h-[50px] ' />
        </div>
        <div className='flex space-x-5'>
            <IoMdNotifications className='text-white text-[40px] cursor-pointer' />
            <CgProfile className='text-white text-[40px] cursor-pointer' />
        </div>
       </div>
      </Container>
      </div>
    </>
  )
}

export default Navber