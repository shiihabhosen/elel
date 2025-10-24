import React from 'react'
import Container from '../Container'

const ProfileCard = ({className,valid}) => {
  return (
    <>
    
        <div className={`w-[48%] mx-auto h-[150px] bg-[#3498db] rounded-[10px] text-white text-[30px] font-bold text-center py-7 shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_10px_10px_30px_4px_rgba(45,78,255,0.15)] ${className}`}>
            <h3>{valid}</h3>
            <h3>0</h3>
        </div>
    
    </>
  )
}

export default ProfileCard
