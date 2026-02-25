import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { fetchData } from '../services/api'
import SalaryChart from '../components/SalaryChart'
import CityMap from '../components/CityMap'
import './List.css'

const List = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showChart, setShowChart] = useState(false)
  const [showMap, setShowMap] = useState(false)
  
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const response = await fetchData()
      setData(response.data || [])
    } catch (err) {
      setError('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const handleItemClick = (item) => {
    navigate(`/details/${item.id || item.ID || Math.random()}`, { state: { item } })
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const filteredData = data.filter(item => 
    Object.values(item).some(value => 
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  const getTopSalaries = () => {
    return [...data]
      .sort((a, b) => (b.salary || b.Salary || 0) - (a.salary || a.Salary || 0))
      .slice(0, 10)
  }

  const getUniqueCities = () => {
    const cities = [...new Set(data.map(item => item.city || item.City || item.location || item.Location).filter(Boolean))]
    return cities
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={loadData} className="retry-btn">Retry</button>
      </div>
    )
  }

  return (
    <div className="list-container">
      <header className="list-header">
        <div className="header-content">
          <h1>Data List</h1>
          <div className="header-actions">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button onClick={() => setShowChart(!showChart)} className="chart-btn">
              {showChart ? 'Hide' : 'Show'} Chart
            </button>
            <button onClick={() => setShowMap(!showMap)} className="map-btn">
              {showMap ? 'Hide' : 'Show'} Map
            </button>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="list-main">
        {showChart && (
          <section className="chart-section">
            <h2>Top 10 Employee Salaries</h2>
            <SalaryChart data={getTopSalaries()} />
          </section>
        )}

        {showMap && (
          <section className="map-section">
            <h2>Cities Distribution</h2>
            <CityMap cities={getUniqueCities()} data={filteredData} />
          </section>
        )}

        <section className="data-section">
          <div className="data-stats">
            <p>Total Records: {filteredData.length}</p>
          </div>
          
          <div className="data-grid">
            {filteredData.map((item, index) => (
              <div 
                key={item.id || item.ID || index}
                className="data-card"
                onClick={() => handleItemClick(item)}
              >
                <h3>{item.name || item.Name || `Record #${index + 1}`}</h3>
                {Object.entries(item).map(([key, value]) => (
                  <div key={key} className="data-field">
                    <span className="field-label">{key}:</span>
                    <span className={`field-value ${key.toLowerCase().includes('salary') ? 'salary' : ''}`}>
                      {key.toLowerCase().includes('salary') && typeof value === 'number' 
                        ? `$${value.toLocaleString()}` 
                        : value}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default List
