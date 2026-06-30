import { defineStore } from 'pinia'
import api from '../services/api'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],
    categories: [],
    reviews: [],
  }),

  actions: {
    async fetchProducts(params = {}) {
      const response = await api.get('/products', { params })
      this.products = response.data.data || response.data
    },

    async fetchCategories() {
      const response = await api.get('/categories')
      this.categories = response.data.data || response.data
    },

    async fetchProduct(id) {
      const response = await api.get(`/products/${id}`)
      return response.data.data || response.data
    },

    async fetchReviews(productId) {
      const response = await api.get(`/products/${productId}/reviews`)
      this.reviews = response.data.data || response.data
    },

    async addReview(productId, data) {
      const response = await api.post(`/products/${productId}/reviews`, data)
      await this.fetchReviews(productId)
      return response.data
    },
  },
})

