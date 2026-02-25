import React, { useState, useEffect } from 'react'
import { FiUser } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './Profile.css'

function Profile() {
  const [profile, setProfile] = useState({ skills: '', education: '', experience: '', interests: '' })
  const { user } = useAuthStore()

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const data = await asyncStorage.get(STORES.PROFILES, user?.id)
      if (data) {
        setProfile(data)
      }
    } catch (err) {
      console.error('Failed to fetch profile')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await asyncStorage.update(STORES.PROFILES, { ...profile, userId: user?.id })
      alert('Profile updated successfully')
    } catch (err) {
      alert('Failed to update profile')
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
          </div>
        </div>

        <div className="card profile-card">
          <h3><FiUser /> Edit Your Profile</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Skills (comma separated)</label>
              <input 
                value={profile.skills} 
                onChange={(e) => setProfile({...profile, skills: e.target.value})}
                placeholder="JavaScript, React, Node.js, Python..."
              />
            </div>
            <div className="form-group">
              <label>Education</label>
              <textarea 
                value={profile.education} 
                onChange={(e) => setProfile({...profile, education: e.target.value})} 
                rows="3"
                placeholder="Your educational background..."
              />
            </div>
            <div className="form-group">
              <label>Experience</label>
              <textarea 
                value={profile.experience} 
                onChange={(e) => setProfile({...profile, experience: e.target.value})} 
                rows="3"
                placeholder="Your work experience..."
              />
            </div>
            <div className="form-group">
              <label>Interests</label>
              <input 
                value={profile.interests} 
                onChange={(e) => setProfile({...profile, interests: e.target.value})}
                placeholder="Web Development, AI, Cloud Computing..."
              />
            </div>
            <button type="submit" className="btn btn-primary">Save Profile</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Profile
