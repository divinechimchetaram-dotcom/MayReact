import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./style.css"
import Das from './Das.jsx'
import Trial from './Trial.jsx'
import Eatry from './Eatry.jsx'
import Login from './Login.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home.jsx'
import About from './assets/About.jsx'
import Header from './Header.jsx'
import AdminDB from './AdminDB.jsx'
import UserDB from './UserDB.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<Home />}/>

      <Route path='/about' element={<About/>}/>
      <Route path='/login' element={Login}/>
      <Route path='/admin-db' element={AdminDB}/>
      <Route path='/user-db' element={UserDB}/>


    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
