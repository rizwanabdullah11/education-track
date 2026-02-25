import React, { useEffect, useState } from 'react'
import { FiUsers, FiCalendar, FiBarChart } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './AdminDashboard.css'

function AdminDashboard() {
  const [users, setUsers] = useState([])
  const [attendance, setAttendance] = useState([])
  const [stats, setStats] = useState({ totalUsers: 0, totalAttendance: 0 })

  useEffect(() => {
    fetchUsers()
    fetchAttendance()
  }, [])

  const fetchUsers = async () => {
    try {
      const allUsers = await asyncStorage.getAll(STORES.USERS)
      const sanitizedUsers = allUsers.map(u => ({ 
        id: u.id, 
        name: u.name, 
        email: u.email, 
        role: u.role 
      }))
      setUsers(sanitizedUsers)
      setStats(prev => ({ ...prev, totalUsers: sanitizedUsers.length }))
    } catch (err) {
      console.error('Failed to fetch users')
    }
  }

  const fetchAttendance = async () => {
    try {
      const allAttendance = await asyncStorage.getAll(STORES.ATTENDANCE)
      setAttendance(allAttendance)
      setStats(prev => ({ ...prev, totalAttendance: allAttendance.length }))
    } catch (err) {
      console.error('Failed to fetch attendance')
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Admin Dashboard</h1>
        
        <div className="admin-stats">
          <div className="card stat-card">
            <h3>Total Users</h3>
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">Registered</div>
          </div>
          <div className="card stat-card">
            <h3>Attendance Records</h3>
            <div className="stat-value">{stats.totalAttendance}</div>
            <div className="stat-label">Total Entries</div>
          </div>
          <div className="card stat-card">
            <h3>Active Today</h3>
            <div className="stat-value">
              {attendance.filter(a => a.date === new Date().toISOString().split('T')[0]).length}
            </div>
            <div className="stat-label">Present</div>
          </div>
        </div>

        <div className="admin-section">
          <h2><FiUsers /> All Users</h2>
          <div className="card">
            {users.length > 0 ? (
              <div className="user-list">
                {users.map(user => (
                  <div key={user.id} className="user-item">
                    <div>
                      <strong>{user.name}</strong>
                      <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{user.email}</div>
                    </div>
                    <span className="user-badge">{user.role}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                👥 No users registered yet
              </p>
            )}
          </div>
        </div>

        <div className="admin-section">
          <h2><FiCalendar /> Recent Attendance</h2>
          <div className="card">
            {attendance.length > 0 ? (
              <div className="attendance-list">
                {attendance.slice(-10).reverse().map((record, i) => (
                  <div key={i} className="attendance-item">
                    <div>
                      <strong>{record.name}</strong>
                      <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{record.date}</div>
                    </div>
                    <span className="user-badge">{record.status}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                📅 No attendance records yet
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
