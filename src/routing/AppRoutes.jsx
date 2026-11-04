import {BrowserRouter,Routes,Route,Navigate, Router} from 'react-router-dom'

import {routes} from '@/data/routes'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map(({route,page})=>(
          <Route key={route} path={route} element={page}/>
        ))}
        {/* <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>

        
        <Route path='*' element={<Error/>}/> */}

        {/* <Route  path='*' element={<Navigate to='/error'/>}/>  */}

      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes