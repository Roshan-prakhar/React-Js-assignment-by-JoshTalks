import { useEffect, useRef } from 'react'
import L from 'leaflet'

const CityMap = ({ cities, data }) => {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)

  useEffect(() => {
    if (!mapRef.current || cities.length === 0) return

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([20.5937, 78.9629], 2)
    }

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(mapInstanceRef.current)

    const cityCoordinates = {
      'New York': [40.7128, -74.0060],
      'London': [51.5074, -0.1278],
      'Tokyo': [35.6762, 139.6503],
      'Paris': [48.8566, 2.3522],
      'Mumbai': [19.0760, 72.8777],
      'Sydney': [-33.8688, 151.2093],
      'Singapore': [1.3521, 103.8198],
      'Dubai': [25.2048, 55.2708],
      'Berlin': [52.5200, 13.4050],
      'Toronto': [43.6532, -79.3832],
      'Delhi': [28.6139, 77.2090],
      'Bangalore': [12.9716, 77.5946],
      'Hyderabad': [17.3850, 78.4867],
      'Chennai': [13.0827, 80.2707],
      'Kolkata': [22.5726, 88.3639],
      'Pune': [18.5204, 73.8567],
      'Ahmedabad': [23.0225, 72.5714],
      'Jaipur': [26.9124, 75.7873],
      'Lucknow': [26.8467, 80.9462],
      'Los Angeles': [34.0522, -118.2437],
      'Chicago': [41.8781, -87.6298],
      'San Francisco': [37.7749, -122.4194],
      'Hong Kong': [22.3193, 114.1694],
      'Shanghai': [31.2304, 121.4737],
      'Beijing': [39.9042, 116.4074],
      'Moscow': [55.7558, 37.6173],
      'Cairo': [30.0444, 31.2357],
      'Rio de Janeiro': [-22.9068, -43.1729],
      'Buenos Aires': [-34.6037, -58.3816],
      'Mexico City': [19.4326, -99.1332],
      'Madrid': [40.4168, -3.7038],
      'Rome': [41.9028, 12.4964],
      'Amsterdam': [52.3676, 4.9041],
      'Zurich': [47.3769, 8.5417],
      'Stockholm': [59.3293, 18.0686],
      'Oslo': [59.9139, 10.7522],
      'Copenhagen': [55.6761, 12.5683],
      'Helsinki': [60.1699, 24.9384],
      'Warsaw': [52.2297, 21.0122],
      'Prague': [50.0755, 14.4378],
      'Vienna': [48.2082, 16.3738],
      'Budapest': [47.4979, 19.0402],
      'Athens': [37.9838, 23.7275],
      'Istanbul': [41.0082, 28.9784],
      'Tel Aviv': [32.0853, 34.7818],
      'Bangkok': [13.7563, 100.5018],
      'Jakarta': [-6.2088, 106.8456],
      'Manila': [14.5995, 120.9842],
      'Seoul': [37.5665, 126.9780],
      'Kuala Lumpur': [3.1390, 101.6869],
      'Melbourne': [-37.8136, 144.9631],
      'Auckland': [-36.8485, 174.7633],
      'Cape Town': [-33.9249, 18.4241],
      'Casablanca': [33.5731, -7.5898],
      'Lagos': [6.5244, 3.3792],
      'Nairobi': [-1.2921, 36.8219],
      'Kampala': [0.3476, 32.5825],
      'Dakar': [14.6928, -17.4467]
    }

    const employeesByCity = {}
    if (data) {
      data.forEach(employee => {
        const city = employee.city || employee.City || employee.location || employee.Location
        if (city && cityCoordinates[city]) {
          if (!employeesByCity[city]) {
            employeesByCity[city] = []
          }
          employeesByCity[city].push(employee)
        }
      })
    }

    mapInstanceRef.current.eachLayer(layer => {
      if (layer instanceof L.Marker) {
        mapInstanceRef.current.removeLayer(layer)
      }
    })

    const customIcon = L.divIcon({
      html: '<div style="background-color: #667eea; color: white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">📍</div>',
      iconSize: [24, 24],
      className: 'custom-marker'
    })

    let markersAdded = 0
    cities.forEach(city => {
      const coords = cityCoordinates[city]
      const employees = employeesByCity[city] || []
      
      if (coords) {
        const popupContent = employees.length > 0 ? `
          <div style="text-align: left; padding: 8px; min-width: 200px;">
            <div style="font-weight: bold; color: #667eea; margin-bottom: 8px; font-size: 14px;">
              📍 ${city}
            </div>
            <div style="color: #666; margin-bottom: 4px; font-size: 12px;">
              ${employees.length} employee${employees.length > 1 ? 's' : ''} in this location
            </div>
            <div style="border-top: 1px solid #eee; margin-top: 8px; padding-top: 8px;">
              ${employees.slice(0, 3).map(emp => `
                <div style="margin-bottom: 6px; padding: 4px; background: #f8f9fa; border-radius: 4px;">
                  <div style="font-weight: 600; color: #333; font-size: 12px;">
                    ${emp.name || emp.Name || 'Unknown'}
                  </div>
                  <div style="color: #666; font-size: 11px;">
                    ID: ${emp.id || emp.ID || 'N/A'} | ${emp.department || emp.Department || 'N/A'}
                  </div>
                  <div style="color: #28a745; font-weight: 500; font-size: 11px;">
                    💰 ${emp.salary || emp.Salary || 'N/A'}
                  </div>
                </div>
              `).join('')}
              ${employees.length > 3 ? `
                <div style="color: #667eea; font-size: 11px; font-style: italic; margin-top: 4px;">
                  ...and ${employees.length - 3} more employees
                </div>
              ` : ''}
            </div>
          </div>
        ` : `
          <div style="text-align: center; padding: 5px;">
            <strong>${city}</strong><br>
            <small>No employee data available</small>
          </div>
        `

        L.marker(coords, { icon: customIcon })
          .addTo(mapInstanceRef.current)
          .bindPopup(popupContent, {
            maxWidth: 250,
            className: 'custom-popup'
          })
        markersAdded++
      } else {
        console.log(`No coordinates found for city: ${city}`)
      }
    })

    if (markersAdded > 0) {
      const group = new L.featureGroup(
        cities.map(city => {
          const coords = cityCoordinates[city]
          return coords ? L.marker(coords) : null
        }).filter(Boolean)
      )
      
      if (group.getLayers().length > 0) {
        mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1))
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [cities, data])

  return (
    <div style={{ height: '400px', width: '100%', position: 'relative' }}>
      <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
      {cities.length === 0 && (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          height: '100%',
          background: '#f8f9fa',
          border: '1px solid #dee2e6',
          borderRadius: '4px'
        }}>
          <p>No city data available</p>
        </div>
      )}
      <div style={{ 
        position: 'absolute', 
        top: '10px', 
        right: '10px', 
        background: 'white', 
        padding: '8px 12px', 
        borderRadius: '4px', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        fontSize: '12px',
        zIndex: 1000
      }}>
        📍 {cities.length} locations found
      </div>
    </div>
  )
}

export default CityMap
