import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes,Route } from 'react-router-dom'
import Homepage from './components/Homepage';


function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Homepage/>}/>

    </Routes>
     
    </>
  )
}

export default App
