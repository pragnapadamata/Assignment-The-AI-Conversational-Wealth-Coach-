import { Routes, Route, Navigate } from 'react-router-dom'
import Onboarding from './components/Onboarding'
import ChatMentor from './components/ChatMentor'
import InvestmentChart from './components/InvestmentChart'
import Layout from './components/Layout'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/mentor" element={<ChatMentor />} />
        <Route path="/dashboard" element={<InvestmentChart />} />
      </Routes>
    </Layout>
  )
}

export default App
