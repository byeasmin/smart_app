import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Features from './pages/Features'
import CO2Emissions from './pages/features/CO2Emissions'
import AIIntelligence from './pages/features/AIIntelligence'
import AirQuality from './pages/features/AirQuality'
import LivabilityScore from './pages/features/LivabilityScore'
import SmartDrainage from './pages/features/SmartDrainage'
import Relocation from './pages/features/Relocation'
import About from './pages/About'
import Team from './pages/Team'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Challenges from './pages/Challenges'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/features/co2-emissions" element={
              <PrivateRoute>
                <CO2Emissions />
              </PrivateRoute>
            } />
            <Route path="/ai-intelligence" element={
              <PrivateRoute>
                <AIIntelligence />
              </PrivateRoute>
            } />
            <Route path="/features/air-quality" element={
              <PrivateRoute>
                <AirQuality />
              </PrivateRoute>
            } />
            <Route path="/features/livability-score" element={
              <PrivateRoute>
                <LivabilityScore />
              </PrivateRoute>
            } />
            <Route path="/features/smart-drainage" element={
              <PrivateRoute>
                <SmartDrainage />
              </PrivateRoute>
            } />
            <Route path="/features/relocation" element={
              <PrivateRoute>
                <Relocation />
              </PrivateRoute>
            } />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            <Route path="/challenges" element={
              <PrivateRoute>
                <Challenges />
              </PrivateRoute>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}

export default App