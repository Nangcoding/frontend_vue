import { defineStore } from 'pinia'
import api from '../services/api'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
  }),

  getters: {
    total: (state) => state.items.reduce((sum, item) => sum + ((item.product?.price || 0) * item.quantity), 0),
    count: (state) => state.items.reduce((sum, item) => sum + (item?.quantity || 0), 0),
  },

  actions: {
    async fetchCart() {
      const response = await api.get('/cart')
      this.items = response.data.data || response.data
    },

async addToCart(productId, quantity = 1) {
       const response = await api.post('/cart', { product_id: productId, quantity })
       const existing = this.items.find(i => i.product_id === productId)
       if (existing) {
         existing.quantity = response.data.data.quantity
       } else {
         this.items.push(response.data.data)
       }
     },

async updateQuantity(productId, quantity) {
       const response = await api.put(`/cart/product/${productId}`, { quantity })
       const existing = this.items.find(i => i.product_id === productId)
       if (existing) {
         existing.quantity = response.data.data.quantity
       }
     },

async removeFromCart(productId) {
       await api.delete(`/cart/product/${productId}`)
       this.items = this.items.filter(item => item.product_id !== productId)
     },

    async clearCart() {
      await api.delete('/cart')
      this.items = []
    },
  },
})
