import React from 'react'
import {BrowserRouter,Routes, Route} from 'react-router-dom'
import SignUp from './Components/SignUp'
import Login from './Components/Login'
import Home from './Components/Home'
import Products from './Components/Products'
import {CheckAuth} from './Components/CheckAuth'

const App = () => {
  return (
    <div>
      <BrowserRouter>
          <Routes>
            <Route path='/' element={<SignUp />} />
             <Route path='/login' element={<Login />} />
              <Route path='/home' element={
                <CheckAuth>
                  <Home />
                </CheckAuth>
              } />
              {/* <Route path='/products' element={<Products />}/> */}
          </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
