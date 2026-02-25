import React, { useState } from 'react'
import { FiSun, FiMoon, FiBell, FiSettings as FiSettingsIcon } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { useThemeStore } from '../store/themeStore'
import './Settings.css'

function Settings() {
  const { theme, toggleTheme } = useThemeStore()
  const [notifications, setNotifications] = useState(
    JSON.parse(localStorage.getItem('notifications') || 'true')
  )

  const handleNotificationToggle = () => {
    const newValue = !notifications
    setNotifications(newValue)
    localStorage.setItem('notifications', JSON.stringify(newValue))
  }

  return (
    <div>
      <Navbar />
      <div className="container settings-container">
        <h1>Settings</h1>
        
        <div className="card settings-section">
          <h3><FiSettingsIcon /> Appearance</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '14px' }}>
            Choose your preferred theme for the application
          </p>
          <div className="theme-preview">
            <div 
              className={`theme-option ${theme === 'light' ? 'active' : ''}`}
              onClick={() => theme === 'dark' && toggleTheme()}
            >
              <FiSun size={32} />
              <p>Light Mode</p>
            </div>
            <div 
              className={`theme-option ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => theme === 'light' && toggleTheme()}
            >
              <FiMoon size={32} />
              <p>Dark Mode</p>
            </div>
          </div>
        </div>

        <div className="card settings-section">
          <h3><FiBell /> Notifications</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '14px' }}>
            Manage how you receive updates and alerts
          </p>
          <div className="settings-option">
            <label>
              <input 
                type="checkbox" 
                checked={notifications} 
                onChange={handleNotificationToggle}
              />
              <span>Enable push notifications for attendance and recommendations</span>
            </label>
          </div>
          <div className="settings-option">
            <label>
              <input 
                type="checkbox" 
                defaultChecked
              />
              <span>Receive email notifications for important updates</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
