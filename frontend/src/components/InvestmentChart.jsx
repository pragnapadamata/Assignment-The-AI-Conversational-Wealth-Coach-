import { useState, useMemo } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { calculatorApi } from '../services/api'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: (value) => '₹' + (value / 1000).toFixed(0) + 'K',
      },
    },
  },
}

export default function InvestmentChart() {
  const [form, setForm] = useState({
    monthly_investment: '5000',
    expected_return_rate: '12',
    investment_years: '10',
  })
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleCalculate = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setData(null)

    const monthly = parseFloat(form.monthly_investment)
    const rate = parseFloat(form.expected_return_rate)
    const years = parseInt(form.investment_years)

    if (!monthly || monthly <= 0 || !years || years <= 0) {
      setError('Please enter valid values.')
      setLoading(false)
      return
    }

    try {
      const { data: res } = await calculatorApi.sip({
        monthly_investment: monthly,
        expected_return_rate: rate,
        investment_years: years,
      })
      setData(res)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to calculate. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const chartData = useMemo(() => {
    if (!data?.yearly_data?.length) return null

    const labels = data.yearly_data.map((d) => `Year ${d.year}`)
    const futureValues = data.yearly_data.map((d) => d.future_value)
    const totalInvested = data.yearly_data.map((d) => d.total_invested)

    return {
      labels,
      datasets: [
        {
          label: 'Future Value',
          data: futureValues,
          borderColor: 'rgb(249, 115, 22)',
          backgroundColor: 'rgba(249, 115, 22, 0.1)',
          fill: true,
          tension: 0.3,
        },
        {
          label: 'Total Invested',
          data: totalInvested,
          borderColor: 'rgb(234, 88, 12)',
          backgroundColor: 'rgba(234, 88, 12, 0.05)',
          fill: false,
          tension: 0.3,
        },
      ],
    }
  }, [data])

  const summary = data?.summary

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Investment Growth Calculator
        </h1>
        <p className="text-slate-600">
          See how your monthly SIP can grow with compound interest.
        </p>
      </div>

      <form onSubmit={handleCalculate} className="card space-y-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Monthly Investment (₹)
            </label>
            <input
              type="number"
              name="monthly_investment"
              value={form.monthly_investment}
              onChange={handleChange}
              placeholder="5000"
              min="100"
              step="500"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Expected Return (% p.a.)
            </label>
            <input
              type="number"
              name="expected_return_rate"
              value={form.expected_return_rate}
              onChange={handleChange}
              placeholder="12"
              min="1"
              max="30"
              step="0.5"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Investment Years
            </label>
            <input
              type="number"
              name="investment_years"
              value={form.investment_years}
              onChange={handleChange}
              placeholder="10"
              min="1"
              max="40"
              className="input-field"
            />
          </div>
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</div>
        )}

        <button type="submit" disabled={loading} className="btn-secondary w-full py-3">
          {loading ? 'Calculating...' : 'Calculate Growth'}
        </button>
      </form>

      {summary && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="card bg-fintech-orange-50 border-fintech-orange-200">
            <p className="text-sm text-fintech-orange-700 font-medium">Final Value</p>
            <p className="text-xl font-bold text-fintech-orange-800">
              ₹{summary.final_value?.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="card bg-slate-50 border-slate-200">
            <p className="text-sm text-slate-600 font-medium">Total Invested</p>
            <p className="text-xl font-bold text-slate-800">
              ₹{summary.total_invested?.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="card bg-fintech-orange-50 border-fintech-orange-200">
            <p className="text-sm text-fintech-orange-700 font-medium">Estimated Returns</p>
            <p className="text-xl font-bold text-fintech-orange-800">
              ₹{summary.total_returns?.toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      )}

      {chartData && (
        <div className="card">
          <div className="h-80">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      )}
    </div>
  )
}
