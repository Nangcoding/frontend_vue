import { defineStore } from 'pinia'
import api from '../services/api'

export const useProfileStore = defineStore('profile', {
  state: () => ({
    user: null,
  }),

  actions: {
    async fetchProfile() {
      const response = await api.get('/profile')
      this.user = response.data
    },

    async updateProfile(data) {
      const response = await api.put('/profile', data)
      this.user = response.data
    },

    async changePassword(currentPassword, newPassword) {
      await api.put('/profile/password', {
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: newPassword,
      })
    },
  },
})
