export const useAuth = () => {
  const token = useState('auth-token', () => null)
  const user = useState('auth-user', () => null)
  
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase

  const login = async (email, password) => {
    try {
      const response = await fetch(`${apiBase}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      
      if (!response.ok) throw new Error('Login failed')
      
      const data = await response.json()
      token.value = data.token
      user.value = data.user
      
      if (process.client) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
      }
      
      return data
    } catch (error) {
      throw error
    }
  }

  const register = async (email, password, role = 'patient') => {
    try {
      const response = await fetch(`${apiBase}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      })
      
      if (!response.ok) throw new Error('Registration failed')
      
      const data = await response.json()
      token.value = data.token
      user.value = data.user
      
      if (process.client) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
      }
      
      return data
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
    if (process.client) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }

  const loadFromStorage = () => {
    if (process.client) {
      const storedToken = localStorage.getItem('token')
      const storedUser = localStorage.getItem('user')
      if (storedToken && storedUser) {
        token.value = storedToken
        user.value = JSON.parse(storedUser)
      }
    }
  }

  const getAuthHeaders = () => {
    return token.value ? { 'Authorization': `Bearer ${token.value}` } : {}
  }

  return {
    token,
    user,
    login,
    register,
    logout,
    loadFromStorage,
    getAuthHeaders,
    isAuthenticated: computed(() => !!token.value)
  }
}
