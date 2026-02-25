import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const SalaryChart = ({ data }) => {
  const chartData = data.map((item, index) => ({
    name: item.name || item.Name || `Employee ${index + 1}`,
    salary: item.salary || item.Salary || 0
  }))

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="salary" fill="#667eea" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default SalaryChart
