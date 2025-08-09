import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Home from './Components/Home/Home'

import AllCars from './Components/Cars/AllCars/AllCars'

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MasterLayout from './Components/MasterLayout/MasterLayout'
import CarDetails from './Components/Cars/CarDetails/CarDetails'

function App() {

   const routes = createBrowserRouter([
    {
      path: "/",
      element: <MasterLayout/>,
     
      children: [
        { index: true, element: <Home /> },
        { path: "home", element: <Home /> },
        { path: "/allcars", element: <AllCars/> },
        { path: "/allcars/:id", element: <CarDetails/> }

      ],
    },
  ]);
  return (
    <>
    

       <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
