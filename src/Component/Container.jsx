import React from 'react'

const Container = ({children}) => {
  return (
    <>
      <div className='w-[1500px] mx-auto h-screen'>
        {children}
      </div>
    </>
  )
}

export default Container
