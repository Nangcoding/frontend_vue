import { defineStore } from 'pinia'
import api from '../services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(email, password) {
      const response = await api.post('/login', { email, password })
      this.token = response.data.token
      this.user = response.data.user
      localStorage.setItem('token', this.token)
      api.defaults.headers.Authorization = `Bearer ${this.token}`
    },

    async register(name, email, password, password_confirmation) {
      const response = await api.post('/register', { name, email, password, password_confirmation })
      this.token = response.data.token
      this.user = response.data.user
      localStorage.setItem('token', this.token)
      api.defaults.headers.Authorization = `Bearer ${this.token}`
    },

async logout() {
      try {
        await api.post('/logout')
      } catch (e) {
        // Ignore errors - still clear local state
      }
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      delete api.defaults.headers.Authorization
    },

    async fetchUser() {
      const response = await api.get('/user')
      this.user = response.data
    },
  },
})