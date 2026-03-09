import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { onboardingApi } from '../services/api'

export default function Onboarding() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    monthly_income: '',
    monthly_expenses: '',
    risk_tolerance: 'Medium',
    investment_goal: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const income = parseFloat(form.monthly_income)
    const expenses = parseFloat(form.monthly_expenses)

    if (!income || income <= 0 || !expenses || expenses < 0) {
      setError('Please enter valid income and expenses.')
      setLoading(false)
      return
    }

    if (expenses > income) {
      setError('Expenses cannot exceed income.')
      setLoading(false)
      return
    }

    try {
      const { data } = await onboardingApi.submit({
        monthly_income: income,
        monthly_expenses: expenses,
        risk_tolerance: form.risk_tolerance,
        investment_goal: form.investment_goal,
      })
      if (data.success) {
        navigate('/mentor')
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  const surplus = form.monthly_income && form.monthly_expenses
    ? Math.max(0, parseFloat(form.monthly_income) - parseFloat(form.monthly_expenses))
    : 0

  return (
    <div className="max-w-xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Welcome to Your Wealth Journey
        </h1>
        <p className="text-slate-600">
          Tell us a bit about your finances so we can personalize your experience.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Monthly Income (₹)
          </label>
          <input
            type="number"
            name="monthly_income"
            value={form.monthly_income}
            onChange={handleChange}
            placeholder="e.g. 75000"
            min="0"
            step="100"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Monthly Expenses (₹)
          </label>
          <input
            type="number"
            name="monthly_expenses"
            value={form.monthly_expenses}
            onChange={handleChange}
            placeholder="e.g. 45000"
            min="0"
            step="100"
            className="input-field"
            required
          />
        </div>

        {form.monthly_income && form.monthly_expenses && (
          <div className="bg-fintech-orange-50 rounded-lg p-4 border border-fintech-orange-200">
            <p className="text-sm font-medium text-fintech-orange-800">
              Monthly Surplus: ₹{surplus.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-fintech-orange-600 mt-1">
              This is what you can potentially invest each month.
            </p>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Risk Tolerance
          </label>
          <select
            name="risk_tolerance"
            value={form.risk_tolerance}
            onChange={handleChange}
            className="input-field"
          >
            <option value="Low">Low — Prefer safety over returns</option>
            <option value="Medium">Medium — Balanced approach</option>
            <option value="High">High — Willing to take more risk for higher returns</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Investment Goal
          </label>
          <input
            type="text"
            name="investment_goal"
            value={form.investment_goal}
            onChange={handleChange}
            placeholder="e.g. Retirement, House down payment, Emergency fund"
            className="input-field"
          />
        </div>

        {error && (
          <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3"
        >
          {loading ? 'Saving...' : 'Continue to Chat Mentor'}
        </button>
      </form>
    </div>
  )
}
