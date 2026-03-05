import React from 'react'
import { BrowserRouter as Router, Routes, Route,Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Users from './pages/Users'
import ProtectedRoute from './components/ProtectedRoute'
import Signup from './pages/Signup'
import UserDashboard from './pages/UserDashboard'
const App = () => {
  return (
    <Router>
      <nav className='navbar navbar-expand-lg navbar-dark bg-dark '>
          <div className="container-fluid">
              <ul className='navbar-nav'>
                <li className='nav-item'>
                   <Link className='nav-link' to="/">Home</Link>
                </li>
                <li className='nav-item'>
                   <Link className='nav-link' to="/users">Users</Link>
                </li>
                <li className='nav-item'>
                   <Link className='nav-link' to="/login">Login</Link>
                </li>
                 <li className='nav-item'>
                   <Link className='nav-link' to="/signup">Signup</Link>
                </li>
              </ul>
          </div>


      </nav>

      <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/users'
          element={
              <ProtectedRoute>
                  <UserDashboard />
              </ProtectedRoute>
          }
          
          
          />
           <Route path='/signup' element={<Signup />} />
      </Routes>


    </Router>
  )
}

export default App