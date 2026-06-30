import { defineStore } from 'pinia'
import api from '../services/api'

export const useOrderStore = defineStore('orders', {
  state: () => ({
    orders: [],
    currentOrder: null,
  }),

  actions: {
    async fetchOrders() {
      const response = await api.get('/orders')
      this.orders = response.data.data || response.data
    },

    async fetchOrder(id) {
      const response = await api.get(`/orders/${id}`)
      this.currentOrder = response.data
    },

    async checkout(cartItems, address) {
      const response = await api.post('/checkout', {
        items: cartItems,
        shipping_address: address,
      })
      return response.data
    },
  },
})
