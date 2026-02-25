import React, { useState, useRef } from 'react'
import { FiCamera, FiCheckCircle } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './Attendance.css'

function Attendance() {
  const [capturing, setCapturing] = useState(false)
  const [result, setResult] = useState(null)
  const videoRef = useRef(null)
  const { user } = useAuthStore()

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      videoRef.current.srcObject = stream
      setCapturing(true)
    } catch (err) {
      alert('Camera access denied')
    }
  }

  const captureImage = async () => {
    try {
      // Mock face recognition
      const record = {
        userId: user?.id,
        name: user?.name,
        status: 'present',
        date: new Date().toISOString().split('T')[0],
        timestamp: new Date().toISOString()
      }

      await asyncStorage.add(STORES.ATTENDANCE, record)
      setResult(record)
      stopCamera()
    } catch (err) {
      alert('Recognition failed')
    }
  }

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject
    stream?.getTracks().forEach(track => track.stop())
    setCapturing(false)
  }

  return (
    <div>
      <Navbar />
      <div className="container attendance-container">
        <h1>Mark Attendance</h1>
        <div className="card camera-card">
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            📸 Use your camera to mark attendance with face recognition
          </p>
          <video ref={videoRef} autoPlay />
          <div className="camera-controls">
            {!capturing ? (
              <button onClick={startCamera} className="btn btn-primary">
                <FiCamera /> Start Camera
              </button>
            ) : (
              <>
                <button onClick={captureImage} className="btn btn-primary">
                  <FiCheckCircle /> Capture & Mark Present
                </button>
                <button onClick={stopCamera} className="btn">Cancel</button>
              </>
            )}
          </div>
        </div>

        {result && (
          <div className="attendance-result">
            <div className="attendance-icon">
              <FiCheckCircle />
            </div>
            <h3>Attendance Marked Successfully!</h3>
            <p><strong>Name:</strong> {result.name}</p>
            <p><strong>Status:</strong> {result.status}</p>
            <p><strong>Date:</strong> {result.date}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Attendance
