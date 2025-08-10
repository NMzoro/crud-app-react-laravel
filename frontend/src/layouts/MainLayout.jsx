import React from 'react'
import NavBar from '../components/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'

function MainLayout() {
  return (
    <>
        <NavBar/>
        <div className="container justify-content-center gap-2">
            <Outlet/>
        </div>
        <Footer/>
    </>
  )
}

export default MainLayout