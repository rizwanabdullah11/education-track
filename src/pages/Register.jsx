import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiUser, FiMail, FiLock } from 'react-icons/fi'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './Auth.css'

function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const existingUser = await asyncStorage.getByIndex(STORES.USERS, 'email', formData.email)
      
      if (existingUser) {
        setError('Email already registered')
        return
      }

      await asyncStorage.add(STORES.USERS, formData)
      navigate('/login')
    } catch (err) {
      setError('Registration failed')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card card">
        <h2>Register for Future Track AI</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label><FiUser /> Name</label>
            <input 
              type="text" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
              placeholder="Enter your full name"
              required 
            />
          </div>
          <div className="form-group">
            <label><FiMail /> Email</label>
            <input 
              type="email" 
              value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              placeholder="Enter your email address"
              required 
            />
          </div>
          <div className="form-group">
            <label><FiLock /> Password</label>
            <input 
              type="password" 
              value={formData.password} 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              placeholder="Create a strong password"
              required 
            />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Register</button>
        </form>
        <p className="auth-link">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}

export default Register
