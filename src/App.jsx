import {BrowserRouter,Routes,Route,Navigate, Router} from 'react-router-dom'

// import React from 'react'
import Home from './pages/home'
import Login from './pages/login'
import Error from './pages/error'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>

        
        <Route path='*' element={<Error/>}/>

        {/* <Route  path='*' element={<Navigate to='/error'/>}/>  */}

      </Routes>
    </BrowserRouter>
    
  )
}

export default App