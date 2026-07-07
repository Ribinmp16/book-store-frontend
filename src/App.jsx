
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Users/pages/Home'
import Auth from './Pages/Auth'
import Contact from './Users/pages/Contact'
import Allbook from './Users/pages/Allbook'
import Viewbook from './Users/pages/Viewbook'
import Profile from './Users/pages/Profile'

import Pnf from './Pages/Pnf'
import Footer from './Components/Footer'
import { useState } from 'react'
import Preloader from './Components/Preloader'
import PaymentSuccess from './Users/pages/PaymentSuccess'
import PaymentFailed from './Users/pages/PaymentFailed'
import AdminBooks from './Admin/Pages/AdminBooks'
import AdminHome from './Admin/Pages/AdminHome'
import AdminSettings from './Admin/Pages/AdminSettings'
import AdminCareers from './Admin/Pages/AdminCareers'


function App() {

const[loader,setLoader]=useState(true)

setTimeout(()=>{
  setLoader(false)
},3000)

  return (
    <>
    <Routes>
      {/* common route page */}
     <Route path='/' element={loader?<Preloader/>:<Home/>}/>
     <Route path='all-book' element={<Allbook/>}/>
     <Route path='contact' element={<Contact/>}/>
     <Route path='login' element={<Auth/>}/>
     <Route path='register' element={<Auth register/>}/>
     <Route path='payment-success' element={<PaymentSuccess/>}/>
     <Route path='/payment-error' element={<PaymentFailed/>}/>
    


     {/* user */}
     <Route path='view/:id' element={<Viewbook/>}/>
     <Route path='profile' element={<Profile/>}/>

    <Route path='/admin-home' element={<AdminHome />} />
        <Route path='/admin-books' element={<AdminBooks />} />
        <Route path='/admin-career' element={<AdminCareers/>} />
        <Route path='/admin-settings' element={<AdminSettings />} />

     {/* pnf */}
     <Route path='/*' element={<Pnf/>}/>

    </Routes>
    <Footer/>
    </>
  )
}

export default App
