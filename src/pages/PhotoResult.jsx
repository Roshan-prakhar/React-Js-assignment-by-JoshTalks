import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './PhotoResult.css'

const PhotoResult = () => {
  const [isDownloading, setIsDownloading] = useState(false)
  const [photoData, setPhotoData] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { photo, item } = location.state || {}

  useEffect(() => {
    if (photo) {
      setPhotoData(photo)
    }
  }, [photo])

  const goBack = () => {
    navigate('/list')
  }

  const captureNewPhoto = () => {
    navigate(-1)
  }

  const downloadPhoto = async () => {
    if (!photoData) return
    
    setIsDownloading(true)
    try {
      const link = document.createElement('a')
      link.href = photoData
      link.download = `captured-photo-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Download failed:', error)
    } finally {
      setIsDownloading(false)
    }
  }

  const sharePhoto = async () => {
    if (!photoData) return
    
    try {
      if (navigator.share) {
        const blob = await (await fetch(photoData)).blob()
        const file = new File([blob], 'photo.png', { type: 'image/png' })
        
        await navigator.share({
          title: 'Captured Photo',
          text: 'Check out this photo I captured!',
          files: [file]
        })
      } else {
        await navigator.clipboard.writeText(window.location.href)
        alert('Link copied to clipboard!')
      }
    } catch (error) {
      console.error('Share failed:', error)
    }
  }

  if (!photoData) {
    return (
      <div className="photo-result-container">
        <div className="error-message">
          <p>No photo found. Please go back and capture a photo.</p>
          <button onClick={goBack} className="back-btn">Go Back</button>
        </div>
      </div>
    )
  }

  return (
    <div className="photo-result-container">
      <header className="photo-result-header">
        <button onClick={goBack} className="back-btn">← Back to List</button>
        <h1>Photo Result</h1>
      </header>

      <main className="photo-result-main">
        <section className="photo-display">
          <div className="photo-container">
            <img src={photoData} alt="Captured photo" className="captured-photo" />
          </div>
        </section>

        {item && (
          <section className="associated-data">
            <h2>Associated Record Data</h2>
            <div className="data-summary">
              {Object.entries(item).slice(0, 3).map(([key, value]) => (
                <div key={key} className="data-item">
                  <span className="data-label">{key}:</span>
                  <span className="data-value">{value}</span>
                </div>
              ))}
              {Object.keys(item).length > 3 && (
                <p className="more-data">...and {Object.keys(item).length - 3} more fields</p>
              )}
            </div>
          </section>
        )}

        <section className="photo-actions">
          <h2>Photo Actions</h2>
          <div className="action-buttons">
            <button 
              onClick={downloadPhoto} 
              disabled={isDownloading}
              className="action-btn download-btn"
            >
              {isDownloading ? 'Downloading...' : '📥 Download Photo'}
            </button>
            
            <button 
              onClick={sharePhoto}
              className="action-btn share-btn"
            >
              📤 Share Photo
            </button>
            
            <button 
              onClick={captureNewPhoto}
              className="action-btn new-photo-btn"
            >
              📷 Capture New Photo
            </button>
            
            <button 
              onClick={() => window.print()}
              className="action-btn print-btn"
            >
              🖨️ Print
            </button>
          </div>
        </section>

        <section className="photo-info">
          <h2>Photo Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Capture Time:</span>
              <span className="info-value">{new Date().toLocaleString()}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Format:</span>
              <span className="info-value">PNG</span>
            </div>
            <div className="info-item">
              <span className="info-label">Quality:</span>
              <span className="info-value">High</span>
            </div>
            <div className="info-item">
              <span className="info-label">Source:</span>
              <span className="info-value">Camera</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default PhotoResult
