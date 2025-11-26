import React from 'react'
import Footer from '../MainComponent/Footer'
import { Outlet } from 'react-router-dom'
import Header from '../MainComponent/Header'

function Homelayout() {
  return (
<>
    <Header></Header>

    <Outlet></Outlet>
 
    <Footer></Footer>
</>
  )
}

export default Homelayout
