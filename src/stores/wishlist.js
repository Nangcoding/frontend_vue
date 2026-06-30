import { defineStore } from 'pinia'
import api from '../services/api'

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({
    items: [],
  }),

  getters: {
    count: (state) => state.items.length,
  },

  actions: {
    async fetchWishlist() {
      const response = await api.get('/wishlist')
      this.items = response.data.data || response.data
    },

async addToWishlist(productId) {
       const response = await api.post('/wishlist', { product_id: productId })
       if (!this.items.find(i => i.product_id === productId)) {
         this.items.push(response.data.data || response.data)
       }
     },

async removeFromWishlist(productId) {
       await api.delete(`/wishlist/product/${productId}`)
       this.items = this.items.filter(item => item.product_id !== productId)
     },

    async isInWishlist(productId) {
      const response = await api.get(`/wishlist/check/${productId}`)
      return response.data.in_wishlist
    },
  },
})
