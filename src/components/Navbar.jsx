import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiHome, FiUser, FiUpload, FiCalendar, FiSettings, FiLogOut, FiSun, FiMoon } from 'react-icons/fi'
import { useAuthStore } from '../store/authStore'
import { useThemeStore } from '../store/themeStore'
import './Navbar.css'

function Navbar() {
  const { user, logout } = useAuthStore()
  const { theme, toggleTheme } = useThemeStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">Future Track AI</div>
      <div className="nav-links">
        <Link to="/dashboard"><FiHome /> Dashboard</Link>
        <Link to="/profile"><FiUser /> Profile</Link>
        <Link to="/upload-cv"><FiUpload /> Upload CV</Link>
        <Link to="/attendance"><FiCalendar /> Attendance</Link>
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        <Link to="/settings"><FiSettings /> Settings</Link>
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? <FiMoon /> : <FiSun />}
        </button>
        <button onClick={handleLogout} className="btn-logout"><FiLogOut /> Logout</button>
      </div>
    </nav>
  )
}

export default Navbar
