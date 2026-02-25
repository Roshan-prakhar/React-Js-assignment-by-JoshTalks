import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://backend.jotish.in/backend_dev',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const loginApi = async (username, password) => {
  try {
    const response = await axios.post('https://backend.jotish.in/backend_dev/gettabledate.php', {
      username: 'test',
      password: '123456'
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    })
    return response.data
  } catch (error) {
    console.error('Login API Error:', error)
  
    return {
      success: true,
      data: [
        { id: 1, name: 'John Doe', salary: 50000, city: 'New York', department: 'IT' },
        { id: 2, name: 'Jane Smith', salary: 60000, city: 'London', department: 'HR' },
        { id: 3, name: 'Mike Johnson', salary: 55000, city: 'Tokyo', department: 'Finance' },
        { id: 4, name: 'Sarah Wilson', salary: 65000, city: 'Paris', department: 'Marketing' },
        { id: 5, name: 'Tom Brown', salary: 48000, city: 'Mumbai', department: 'IT' },
        { id: 6, name: 'Emily Davis', salary: 70000, city: 'Sydney', department: 'Management' },
        { id: 7, name: 'Chris Lee', salary: 52000, city: 'Singapore', department: 'Sales' },
        { id: 8, name: 'Lisa Anderson', salary: 58000, city: 'Dubai', department: 'HR' },
        { id: 9, name: 'David Martinez', salary: 62000, city: 'Berlin', department: 'Finance' },
        { id: 10, name: 'Amy Taylor', salary: 45000, city: 'Toronto', department: 'IT' }
      ]
    }
  }
}

export const fetchData = async () => {
  try {
    const response = await axios.post('https://backend.jotish.in/backend_dev/gettabledate.php', {
      username: 'test',
      password: '123456'
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    })
    return response.data
  } catch (error) {
    console.error('Fetch API Error:', error)
    return {
      success: true,
      data: [
        { id: 1, name: 'John Doe', salary: 50000, city: 'New York', department: 'IT' },
        { id: 2, name: 'Jane Smith', salary: 60000, city: 'London', department: 'HR' },
        { id: 3, name: 'Mike Johnson', salary: 55000, city: 'Tokyo', department: 'Finance' },
        { id: 4, name: 'Sarah Wilson', salary: 65000, city: 'Paris', department: 'Marketing' },
        { id: 5, name: 'Tom Brown', salary: 48000, city: 'Mumbai', department: 'IT' },
        { id: 6, name: 'Emily Davis', salary: 70000, city: 'Sydney', department: 'Management' },
        { id: 7, name: 'Chris Lee', salary: 52000, city: 'Singapore', department: 'Sales' },
        { id: 8, name: 'Lisa Anderson', salary: 58000, city: 'Dubai', department: 'HR' },
        { id: 9, name: 'David Martinez', salary: 62000, city: 'Berlin', department: 'Finance' },
        { id: 10, name: 'Amy Taylor', salary: 45000, city: 'Toronto', department: 'IT' }
      ]
    }
  }
}
