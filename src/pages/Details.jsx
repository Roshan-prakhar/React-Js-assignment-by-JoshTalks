import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Details.css'

const Details = () => {
  const [stream, setStream] = useState(null)
  const [photo, setPhoto] = useState(null)
  const [cameraError, setCameraError] = useState('')
  const [isCameraActive, setIsCameraActive] = useState(false)
  
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const item = location.state?.item

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [stream])

  const startCamera = async () => {
    try {
      setCameraError('')
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      })
      
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      setIsCameraActive(true)
    } catch (error) {
      setCameraError('Unable to access camera. Please ensure camera permissions are granted.')
      console.error('Camera error:', error)
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
      setIsCameraActive(false)
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext('2d')
      
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      context.drawImage(video, 0, 0)
      
      const imageData = canvas.toDataURL('image/png')
      setPhoto(imageData)
      stopCamera()
      
      setTimeout(() => {
        navigate('/photo-result', { state: { photo: imageData, item } })
      }, 100)
    }
  }

  const goBack = () => {
    navigate('/list')
  }

  if (!item) {
    return (
      <div className="details-container">
        <div className="error-message">
          <p>No data found. Please go back and select an item.</p>
          <button onClick={goBack} className="back-btn">Go Back</button>
        </div>
      </div>
    )
  }

  return (
    <div className="details-container">
      <header className="details-header">
        <button onClick={goBack} className="back-btn">← Back to List</button>
        <h1>Item Details</h1>
      </header>

      <main className="details-main">
        <section className="item-details">
          <h2>Record Information</h2>
          <div className="details-grid">
            {Object.entries(item).map(([key, value]) => (
              <div key={key} className="detail-field">
                <span className="field-label">{key}:</span>
                <span className="field-value">{value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="camera-section">
          <h2>Capture Photo</h2>
          
          {!isCameraActive && !photo && (
            <div className="camera-placeholder">
              <p>Click the button below to start the camera</p>
              <button onClick={startCamera} className="camera-btn start-camera">
                📷 Start Camera
              </button>
            </div>
          )}

          {cameraError && (
            <div className="camera-error">
              <p>{cameraError}</p>
              <button onClick={startCamera} className="retry-btn">Retry</button>
            </div>
          )}

          {isCameraActive && (
            <div className="camera-active">
              <div className="video-container">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="camera-feed"
                />
              </div>
              <div className="camera-controls">
                <button onClick={capturePhoto} className="camera-btn capture-btn">
                  📸 Capture Photo
                </button>
                <button onClick={stopCamera} className="camera-btn stop-btn">
                  ❌ Stop Camera
                </button>
              </div>
            </div>
          )}

          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </section>
      </main>
    </div>
  )
}

export default Details
