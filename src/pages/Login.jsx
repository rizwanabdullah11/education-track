import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiMail, FiLock } from 'react-icons/fi'
import { useAuthStore } from '../store/authStore'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './Auth.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const user = await asyncStorage.getByIndex(STORES.USERS, 'email', email)
      
      if (!user || user.password !== password) {
        setError('Invalid credentials')
        return
      }

      login({ id: user.id, name: user.name, email: user.email, role: user.role })
      navigate('/dashboard')
    } catch (err) {
      setError('Login failed')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card card">
        <h2>Login to Future Track AI</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label><FiMail /> Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Enter your email address"
              required 
            />
          </div>
          <div className="form-group">
            <label><FiLock /> Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Enter your password"
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary">Login</button>
        </form>
        <p className="auth-link">Don't have an account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  )
}

export default Login
