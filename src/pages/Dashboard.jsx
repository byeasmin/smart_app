import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Trophy, 
  Coins, 
  TrendingUp, 
  Activity, 
  Users, 
  Award, 
  Calendar,
  Droplets,
  TreePine,
  Zap,
  Recycle,
  Car,
  X,
  Gift
} from 'lucide-react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()
  const [dashboardData, setDashboardData] = useState(null)
  const [leaderboard, setLeaderboard] = useState([])
  const [coinHistory, setCoinHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCoinModal, setShowCoinModal] = useState(false)
  const [showRedeemModal, setShowRedeemModal] = useState(false)
  const [redeemAmount, setRedeemAmount] = useState('')
  const [redeemDescription, setRedeemDescription] = useState('')

  useEffect(() => {
    fetchDashboardData()
    fetchLeaderboard()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/api/dashboard')
      setDashboardData(response.data.data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get('/api/dashboard/leaderboard')
      setLeaderboard(Array.isArray(response.data?.data) ? response.data.data : (response.data?.leaderboard || []))
    } catch (error) {
      console.error('Error fetching leaderboard:', error)
    }
  }

  const fetchCoinHistory = async () => {
    try {
      const response = await axios.get('/api/dashboard/coin-history')
      setCoinHistory(response.data?.data?.coinHistory || [])
    } catch (error) {
      console.error('Error fetching coin history:', error)
    }
  }

  const handleRedeemCoins = async () => {
    try {
      const amount = parseInt(redeemAmount)
      if (!amount || amount <= 0) {
        alert('Please enter a valid amount')
        return
      }

      if (!redeemDescription.trim()) {
        alert('Please enter a description')
        return
      }

      await axios.post('/api/dashboard/redeem-coins', {
        amount,
        description: redeemDescription
      })

      setShowRedeemModal(false)
      setRedeemAmount('')
      setRedeemDescription('')
      fetchDashboardData()
      alert('Coins redeemed successfully!')
    } catch (error) {
      console.error('Error redeeming coins:', error)
      alert(error.response?.data?.message || 'Error redeeming coins')
    }
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'transport': return <Car className="h-5 w-5" />
      case 'water': return <Droplets className="h-5 w-5" />
      case 'plantation': return <TreePine className="h-5 w-5" />
      case 'energy': return <Zap className="h-5 w-5" />
      case 'waste': return <Recycle className="h-5 w-5" />
      default: return <Activity className="h-5 w-5" />
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-lime-100 via-emerald-100 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-100 via-emerald-100 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-emerald-900 mb-2">
            Welcome back, <span className="bg-gradient-to-r from-green-700 via-emerald-600 to-lime-500 bg-clip-text text-transparent">{user?.name}!</span>
          </h1>
          <p className="text-gray-600">Track your environmental impact and compete with others</p>
        </div>

        {/* Eco-Score Widget */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* User Profile */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-600 via-emerald-500 to-lime-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                {user?.name?.charAt(0)}
              </div>
              <h3 className="text-xl font-semibold text-gray-900">{user?.name}</h3>
              <p className="text-gray-600">{user?.email}</p>
            </div>

            {/* Leaderboard Position */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-100 text-yellow-600 rounded-full mb-4">
                <Trophy className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">#{dashboardData?.user?.leaderboardPosition || 0}</h3>
              <p className="text-gray-600">Leaderboard Position</p>
            </div>

            {/* Eco Coins */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-4">
                <Coins className="h-10 w-10" />
              </div>
              <h3 
                className="text-2xl font-bold text-gray-900 cursor-pointer hover:text-green-600 transition-colors"
                onClick={() => {
                  setShowCoinModal(true)
                  fetchCoinHistory()
                }}
              >
                {dashboardData?.user?.ecoCoins || 0}
              </h3>
              <p className="text-gray-600 mb-4">Eco Coins</p>
              <Link
                to="/challenges"
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-600 via-emerald-500 to-lime-500 text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                <Coins className="h-4 w-4 mr-2" />
                Get More Coins
              </Link>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-200">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{dashboardData?.user?.totalPoints || 0}</p>
              <p className="text-sm text-gray-600">Total Points</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{dashboardData?.totalActivitiesCompleted || 0}</p>
              <p className="text-sm text-gray-600">Activities</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{dashboardData?.user?.contributions?.treesPlanted || 0}</p>
              <p className="text-sm text-gray-600">Trees Planted</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-600">{dashboardData?.user?.contributions?.co2Reduced || 0}kg</p>
              <p className="text-sm text-gray-600">CO₂ Reduced</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activities */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Activity className="h-6 w-6 text-green-600 mr-3" />
              Recent Activities
            </h2>
            
            {dashboardData?.recentActivities?.length > 0 ? (
              <div className="space-y-4">
                {dashboardData.recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{activity.name}</h4>
                        <p className="text-sm text-gray-600">
                          {formatDate(activity.completionDate)} • Streak: {activity.streakCount}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">+{activity.pointsEarned} pts</p>
                      <p className="text-sm text-gray-600">+{activity.coinsEarned} coins</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No activities yet</p>
                <Link
                  to="/challenges"
                  className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors mt-4"
                >
                  Start Your First Challenge
                </Link>
              </div>
            )}
          </div>

          {/* Leaderboard */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Users className="h-6 w-6 text-yellow-600 mr-3" />
              Leaderboard
            </h2>
            
            <div className="space-y-3">
              {(leaderboard || []).slice(0, 10).map((member, index) => (
                <div key={member._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === 0 ? 'bg-yellow-100 text-yellow-600' :
                      index === 1 ? 'bg-gray-100 text-gray-600' :
                      index === 2 ? 'bg-orange-100 text-orange-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="w-8 h-8 bg-gradient-to-r from-green-600 via-emerald-500 to-lime-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{member.name}</h4>
                      <p className="text-xs text-gray-600">
                        {member.activitiesCompleted} activities • {member.contributions?.treesPlanted || 0} trees
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">{member.totalPoints} pts</p>
                    <p className="text-xs text-gray-600">{member.ecoCoins} coins</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Coin History Modal */}
        {showCoinModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Coin History</h2>
                <button
                  onClick={() => setShowCoinModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mb-6 p-4 bg-green-50 rounded-lg flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-green-900">Available Coins</p>
                  <p className="text-3xl font-bold text-green-600">{dashboardData?.user?.ecoCoins || 0}</p>
                </div>
                <button
                  onClick={() => {
                    setShowCoinModal(false)
                    setShowRedeemModal(true)
                  }}
                  className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Gift className="h-4 w-4 mr-2" />
                  Redeem
                </button>
              </div>

              <div className="space-y-3">
                {coinHistory.length > 0 ? (
                  coinHistory.map((transaction, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-semibold text-gray-900">{transaction.description}</h4>
                        <p className="text-sm text-gray-600">{formatDate(transaction.date)}</p>
                      </div>
                      <div className={`text-right ${
                        transaction.type === 'earned' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        <p className="font-semibold">
                          {transaction.type === 'earned' ? '+' : '-'}{transaction.amount}
                        </p>
                        <p className="text-xs capitalize">{transaction.type}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Coins className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No coin transactions yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Redeem Modal */}
        {showRedeemModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Redeem Coins</h2>
                <button
                  onClick={() => setShowRedeemModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-gray-600 mb-4">Available: {dashboardData?.user?.ecoCoins || 0} coins</p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                    <input
                      type="number"
                      value={redeemAmount}
                      onChange={(e) => setRedeemAmount(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter amount to redeem"
                      max={dashboardData?.user?.ecoCoins || 0}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <input
                      type="text"
                      value={redeemDescription}
                      onChange={(e) => setRedeemDescription(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="What are you redeeming for?"
                    />
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setShowRedeemModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRedeemCoins}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Redeem
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard