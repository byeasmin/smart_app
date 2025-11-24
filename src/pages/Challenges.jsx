import { useState, useEffect } from 'react'
import { 
  Play, 
  CheckCircle, 
  Trophy, 
  Flame,
  Car,
  TreePine,
  Droplets,
  Zap,
  Recycle,
  Leaf,
  Calendar,
  Award,
  TrendingUp
} from 'lucide-react'
import axios from 'axios'

const Challenges = () => {
  const [challenges, setChallenges] = useState([])
  const [loading, setLoading] = useState(true)
  const [completingChallenge, setCompletingChallenge] = useState(null)

  useEffect(() => {
    fetchChallenges()
  }, [])

  const fetchChallenges = async () => {
    try {
      const response = await axios.get('/api/challenges')
      setChallenges(Array.isArray(response.data?.data) ? response.data.data : (response.data?.challenges || []))
    } catch (error) {
      console.error('Error fetching challenges:', error)
    } finally {
      setLoading(false)
    }
  }

  const startChallenge = async (challengeId) => {
    try {
      await axios.post(`/api/challenges/${challengeId}/start`)
      fetchChallenges() // Refresh challenges
    } catch (error) {
      console.error('Error starting challenge:', error)
      alert(error.response?.data?.message || 'Error starting challenge')
    }
  }

  const completeChallenge = async (challengeId) => {
    try {
      setCompletingChallenge(challengeId)
      const response = await axios.post(`/api/challenges/${challengeId}/complete`)
      
      // Show success message
      const data = response.data.data
      alert(`Challenge completed! 🎉\n+${data.pointsEarned} points\n+${data.coinsEarned} coins\nStreak: ${data.streak} days`)
      
      fetchChallenges() // Refresh challenges
    } catch (error) {
      console.error('Error completing challenge:', error)
      alert(error.response?.data?.message || 'Error completing challenge')
    } finally {
      setCompletingChallenge(null)
    }
  }

  const getChallengeIcon = (type, iconEmoji) => {
    if (iconEmoji) {
      return <span className="text-2xl">{iconEmoji}</span>
    }
    
    switch (type) {
      case 'transport': return <Car className="h-8 w-8" />
      case 'plantation': return <TreePine className="h-8 w-8" />
      case 'water': return <Droplets className="h-8 w-8" />
      case 'energy': return <Zap className="h-8 w-8" />
      case 'waste': return <Recycle className="h-8 w-8" />
      case 'organic': return <Leaf className="h-8 w-8" />
      default: return <Award className="h-8 w-8" />
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'in_progress': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const canCompleteToday = (challenge) => {
    if (!challenge.userProgress.lastCompleted) return true
    
    const lastCompleted = new Date(challenge.userProgress.lastCompleted)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    lastCompleted.setHours(0, 0, 0, 0)
    
    return lastCompleted.getTime() !== today.getTime()
  }

  const calculateStreakPoints = (basePoints, streak) => {
    if (streak <= 1) return basePoints
    return basePoints * Math.pow(2, streak - 1)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-lime-100 via-emerald-100 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading challenges...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-100 via-emerald-100 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-emerald-900 mb-6">
            Environmental <span className="bg-gradient-to-r from-green-700 via-emerald-600 to-lime-500 bg-clip-text text-transparent">Challenges</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take on eco-friendly challenges to earn points and coins while making a positive impact on the environment.
          </p>
        </div>

        {/* Challenge Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-full mb-4">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{challenges?.length}</h3>
            <p className="text-gray-600">Total Challenges</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full mb-4">
              <Play className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              {((challenges || []).filter(c => c.userProgress?.status === 'in_progress')).length}
            </h3>
            <p className="text-gray-600">In Progress</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full mb-4">
              <CheckCircle className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              {((challenges || []).filter(c => c.userProgress?.status === 'completed')).length}
            </h3>
            <p className="text-gray-600">Completed</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-600 rounded-full mb-4">
              <Flame className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              {Math.max(0, ...((challenges || []).map(c => c.userProgress?.streak || 0)))}
            </h3>
            <p className="text-gray-600">Best Streak</p>
          </div>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(challenges || []).map((challenge) => {
            const nextStreakPoints = calculateStreakPoints(challenge.basePoints, (challenge.userProgress?.streak || 0) + 1)
            const canComplete = (challenge.userProgress?.status === 'in_progress') && canCompleteToday(challenge)
            
            return (
              <div key={challenge._id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Challenge Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                      {getChallengeIcon(challenge.type, challenge.icon)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{challenge.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(challenge.difficulty)}`}>
                          {challenge.difficulty}
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(challenge.userProgress?.status)}`}>
                          {(challenge.userProgress?.status || 'not_started').replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Challenge Description */}
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {challenge.description}
                </p>

                {/* Rewards */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-green-50 rounded-lg p-3 text-center">
                    <p className="text-sm text-gray-600">Points</p>
                    <p className="text-lg font-bold text-green-600">
                      {challenge.userProgress?.status === 'in_progress' ? nextStreakPoints : challenge.basePoints}
                    </p>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-3 text-center">
                    <p className="text-sm text-gray-600">Coins</p>
                    <p className="text-lg font-bold text-yellow-600">{challenge.baseCoins}</p>
                  </div>
                </div>

                {/* Streak Info */}
                {(challenge.userProgress?.streak || 0) > 0 && (
                  <div className="bg-orange-50 rounded-lg p-3 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Flame className="h-4 w-4 text-orange-600" />
                        <span className="text-sm font-medium text-orange-800">
                          {challenge.userProgress?.streak} day streak
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-orange-600">Next: {nextStreakPoints} pts</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Environmental Impact */}
                {((challenge.metrics?.co2Reduced || 0) > 0 || (challenge.metrics?.waterSaved || 0) > 0 || (challenge.metrics?.treesPlanted || 0) > 0) && (
                  <div className="bg-blue-50 rounded-lg p-3 mb-4">
                    <p className="text-xs font-medium text-blue-800 mb-2">Environmental Impact:</p>
                    <div className="space-y-1">
                      {(challenge.metrics?.co2Reduced || 0) > 0 && (
                        <p className="text-xs text-blue-700">🌍 {challenge.metrics.co2Reduced}kg CO₂ reduced</p>
                      )}
                      {(challenge.metrics?.waterSaved || 0) > 0 && (
                        <p className="text-xs text-blue-700">💧 {challenge.metrics.waterSaved}L water saved</p>
                      )}
                      {(challenge.metrics?.treesPlanted || 0) > 0 && (
                        <p className="text-xs text-blue-700">🌳 {challenge.metrics.treesPlanted} tree(s) planted</p>
                      )}
                      {(challenge.metrics?.energySaved || 0) > 0 && (
                        <p className="text-xs text-blue-700">⚡ {challenge.metrics.energySaved}kWh energy saved</p>
                      )}
                      {(challenge.metrics?.wasteReduced || 0) > 0 && (
                        <p className="text-xs text-blue-700">♻️ {challenge.metrics.wasteReduced}kg waste reduced</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <div className="mt-6">
                  {challenge.userProgress?.status === 'not_started' && (
                    <button
                      onClick={() => startChallenge(challenge._id)}
                      className="w-full bg-gradient-to-r from-green-600 via-emerald-500 to-lime-500 text-white py-3 px-4 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Start Challenge
                    </button>
                  )}
                  
                  {challenge.userProgress?.status === 'in_progress' && (
                    <button
                      onClick={() => completeChallenge(challenge._id)}
                      disabled={!canComplete || completingChallenge === challenge._id}
                      className={`w-full py-3 px-4 rounded-lg font-semibold transition-opacity flex items-center justify-center ${
                        canComplete 
                          ? 'bg-green-600 text-white hover:bg-green-700' 
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {completingChallenge === challenge._id ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      ) : (
                        <CheckCircle className="h-4 w-4 mr-2" />
                      )}
                      {canComplete ? 'Complete Challenge' : 'Already completed today'}
                    </button>
                  )}
                  
                  {challenge.userProgress?.status === 'completed' && canCompleteToday(challenge) && (
                    <button
                      onClick={() => completeChallenge(challenge._id)}
                      disabled={completingChallenge === challenge._id}
                      className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
                    >
                      {completingChallenge === challenge._id ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      ) : (
                        <TrendingUp className="h-4 w-4 mr-2" />
                      )}
                      Continue Streak
                    </button>
                  )}
                  
                  {challenge.userProgress?.status === 'completed' && !canCompleteToday(challenge) && (
                    <div className="w-full bg-gray-100 text-gray-600 py-3 px-4 rounded-lg font-semibold text-center">
                      ✅ Completed Today
                    </div>
                  )}
                </div>

                {/* Last Completed */}
                {challenge.userProgress?.lastCompleted && (
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    Last completed: {new Date(challenge.userProgress?.lastCompleted).toLocaleDateString()}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        {challenges.length === 0 && (
          <div className="text-center py-12">
            <Award className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Challenges Available</h3>
            <p className="text-gray-600">Check back later for new environmental challenges!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Challenges