import React from 'react'
import NavBar from '../../Component/NavBar/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../../Component/Footer/Footer'

export default function MainLayOut() {
  return (
    <>
      <NavBar/>
        <div className='bg-light'>
          <Outlet/>
        </div>
      <Footer/>
    </>
  )
}
