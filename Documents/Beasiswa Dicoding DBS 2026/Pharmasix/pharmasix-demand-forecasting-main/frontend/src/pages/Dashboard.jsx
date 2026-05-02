import { useEffect, useState } from 'react'
import api from '../services/api'
import KpiCard from '../components/KpiCard'

function Dashboard() {
  const [summary, setSummary] = useState({
    total: 0,
    lowStock: 0,
    expired: 0
  })

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get('/stock/summary')
        setSummary(res.data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchSummary()
  }, [])

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="grid">
        <KpiCard title="Total Obat" value={summary.total} />
        <KpiCard title="Low Stock" value={summary.lowStock} />
        <KpiCard title="Expired" value={summary.expired} />
      </div>
    </div>
  )
}

export default Dashboard;