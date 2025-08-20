import { useState } from 'react'
import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Pastes from './components/Pastes'
import ViewPastes from './components/ViewPastes'


const route = createBrowserRouter([
  {
    path:'/',
    element:<div>
      <Navbar/>
      <Home/>
    </div>
  },
  {
    path:'/pastes',
    element:<div>
      <Navbar/>
      <Pastes/>
    </div>
  },
  {
    path:'/pastes/:id',
    element:<div>
      <Navbar/>
      <ViewPastes/>
    </div>
  },
  
])


function App() {


  return (
    <div>
      <RouterProvider router={route}/>
    </div>
  )
}

export default App
