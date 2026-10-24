import {BrowserRouter,Routes,Route,Navigate, Router} from 'react-router-dom'

// import React from 'react'
import Home from './pages/home'
import Login from './pages/login'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>

        <Route  path='*' element={<Navigate to='/'/>}/>  {/* always in the bottom line */} 

      </Routes>
    </BrowserRouter>
    
  )
}

export default App