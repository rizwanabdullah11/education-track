import React, { useState } from 'react'
import { FiUpload } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './UploadCV.css'

function UploadCV() {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const { user } = useAuthStore()

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  const handleUpload = async () => {
    if (!file) return
    
    setLoading(true)

    try {
      // Mock CV analysis (in production, use a library like pdf.js or mammoth.js)
      const mockResult = {
        name: user?.name || 'John Doe',
        email: user?.email || 'john@example.com',
        skills: ['JavaScript', 'React', 'Node.js', 'HTML', 'CSS'],
        education: ['BS Computer Science', 'Web Development Bootcamp']
      }

      // Save to profile
      await asyncStorage.update(STORES.PROFILES, {
        userId: user?.id,
        skills: mockResult.skills.join(', '),
        education: mockResult.education.join(', '),
        experience: '',
        interests: ''
      })

      setResult(mockResult)
    } catch (err) {
      alert('Upload failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Upload Your CV</h1>
        <div className="card upload-card">
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Upload your CV/Resume in PDF or DOCX format to extract your profile information automatically
          </p>
          <input 
            type="file" 
            accept=".pdf,.docx" 
            onChange={handleFileChange}
            title="Choose a PDF or DOCX file"
          />
          <button onClick={handleUpload} className="btn btn-primary" disabled={!file || loading}>
            <FiUpload /> {loading ? 'Processing...' : 'Upload & Analyze'}
          </button>
        </div>

        {result && (
          <div className="card result-card">
            <h3>Analysis Results</h3>
            <p><strong>Name:</strong> {result.name}</p>
            <p><strong>Email:</strong> {result.email}</p>
            <p><strong>Skills:</strong> {result.skills?.join(', ')}</p>
            <p><strong>Education:</strong> {result.education?.join(', ')}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default UploadCV
