import React from 'react'
import {Route,Routes} from 'react-router-dom'
import Home from './Home'
import Signup from './Signup'
import Otp from './Otp'
import Login from './Login'
import Dashboard from './Dashboard'
import Account from './Account'
import YourPost from './YourPost'
import LikedPost from './LikedPost'
 
function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/otp' element={<Otp/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/account' element={<Account/>}/>
        <Route path='/yourpost' element={<YourPost/>}/>
        <Route path='/likedpost' element={<LikedPost/>}/>
      </Routes>
    </div>
  )
}

export default App