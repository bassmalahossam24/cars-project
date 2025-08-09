import React from 'react'
import Nav from '../Nav/Nav'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import ScrollToTop from '../ScrollToTop'

export default function MasterLayout() {
  return (
    <div>
      <Nav/>
      <ScrollToTop/>
      <Outlet/>
      <Footer/>
    </div>
  )
}
