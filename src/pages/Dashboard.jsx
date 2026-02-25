import React, { useEffect, useState } from 'react'
import { FiBriefcase, FiBook, FiTrendingUp, FiCalendar } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './Dashboard.css'

function Dashboard() {
  const [recommendations, setRecommendations] = useState({ jobs: [], courses: [], careerPaths: [] })
  const [attendance, setAttendance] = useState([])
  const { user } = useAuthStore()

  useEffect(() => {
    fetchRecommendations()
    fetchAttendance()
  }, [])

  const fetchRecommendations = async () => {
    try {
      const data = await asyncStorage.get(STORES.RECOMMENDATIONS, user?.id)
      if (data) {
        setRecommendations(data)
      } else {
        // Set default recommendations
        const defaultRecs = {
          userId: user?.id,
          jobs: [
            { title: 'Software Engineer', company: 'Tech Corp', link: '#' },
            { title: 'Frontend Developer', company: 'Web Solutions', link: '#' }
          ],
          courses: [
            { title: 'React Mastery', provider: 'Udemy', link: '#' },
            { title: 'JavaScript Complete', provider: 'Coursera', link: '#' }
          ],
          careerPaths: [
            { title: 'Full Stack Developer', description: 'Build complete web apps' },
            { title: 'Frontend Specialist', description: 'Master UI/UX development' }
          ]
        }
        await asyncStorage.add(STORES.RECOMMENDATIONS, defaultRecs)
        setRecommendations(defaultRecs)
      }
    } catch (err) {
      console.error('Failed to fetch recommendations', err)
    }
  }

  const fetchAttendance = async () => {
    try {
      const allAttendance = await asyncStorage.getAll(STORES.ATTENDANCE)
      const userAttendance = allAttendance.filter(a => a.userId === user?.id)
      setAttendance(userAttendance)
    } catch (err) {
      console.error('Failed to fetch attendance', err)
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Dashboard</h1>
        
        <div className="dashboard-grid">
          <div className="card">
            <h3><FiBriefcase /> Job Recommendations</h3>
            {recommendations.jobs.length > 0 ? (
              <ul>
                {recommendations.jobs.map((job, i) => (
                  <li key={i}>
                    <strong>{job.title}</strong> at {job.company}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ textAlign: 'center', padding: '20px' }}>
                📄 Upload your CV or complete your profile to get personalized job recommendations
              </p>
            )}
          </div>

          <div className="card">
            <h3><FiBook /> Course Recommendations</h3>
            {recommendations.courses.length > 0 ? (
              <ul>
                {recommendations.courses.map((course, i) => (
                  <li key={i}>
                    <strong>{course.title}</strong> by {course.provider}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ textAlign: 'center', padding: '20px' }}>
                🎓 Complete your profile to get tailored course suggestions
              </p>
            )}
          </div>

          <div className="card">
            <h3><FiTrendingUp /> Career Paths</h3>
            {recommendations.careerPaths.length > 0 ? (
              <ul>
                {recommendations.careerPaths.map((path, i) => (
                  <li key={i}>
                    <strong>{path.title}</strong>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {path.description}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ textAlign: 'center', padding: '20px' }}>
                🚀 Build your profile to discover exciting career paths
              </p>
            )}
          </div>

          <div className="card stats-card">
            <h3><FiCalendar /> Attendance Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '16px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: '700' }}>{attendance.length}</div>
                <div style={{ fontSize: '0.85rem', opacity: '0.9' }}>Total Days</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: '700' }}>
                  {attendance.filter(a => a.status === 'present').length}
                </div>
                <div style={{ fontSize: '0.85rem', opacity: '0.9' }}>Present</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: '700' }}>
                  {attendance.filter(a => a.status === 'absent').length}
                </div>
                <div style={{ fontSize: '0.85rem', opacity: '0.9' }}>Absent</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
