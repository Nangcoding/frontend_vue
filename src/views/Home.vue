<script setup>
import { ref, onMounted, watch } from 'vue'
import { useProductStore } from '../stores/products'
import { useWishlistStore } from '../stores/wishlist'
import { useAuthStore } from '../stores/auth'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'

const productStore = useProductStore()
const wishlistStore = useWishlistStore()
const authStore = useAuthStore()
const { products, categories } = storeToRefs(productStore)

const search = ref('')
const selectedCategory = ref('')

const load = async () => {
  await Promise.all([
    productStore.fetchProducts(),
    productStore.fetchCategories(),
  ])
  if (authStore.isAuthenticated) {
    await wishlistStore.fetchWishlist()
  }
}

const isInWishlist = (productId) => {
  return wishlistStore.items.some(i => i.product_id === productId)
}

const addToWishlist = async (productId) => {
  if (!isInWishlist(productId)) {
    await wishlistStore.addToWishlist(productId)
  }
}

onMounted(load)

watch([search, selectedCategory], () => {
  productStore.products = []
  productStore.fetchProducts({ search: search.value, category_id: selectedCategory.value })
})
</script>

<template>
  <div style="font-family: sans-serif;">
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 4rem 2rem; text-align: center;">
      <h1 style="font-size: 2.5rem; margin-bottom: 0.5rem;">Welcome to Online Shop</h1>
      <p style="font-size: 1.2rem; opacity: 0.9;">Discover amazing products at great prices</p>
    </div>

    <div style="padding: 2rem; max-width: 1200px; margin: 0 auto;">
      <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
        <input v-model="search" placeholder="Search products..." style="padding: 0.6rem 1rem; border: 1px solid #ddd; border-radius: 2rem; flex: 1; min-width: 200px; font-size: 1rem;" />
        <select v-model="selectedCategory" style="padding: 0.6rem 1rem; border: 1px solid #ddd; border-radius: 2rem; min-width: 150px; font-size: 1rem; background: white;">
          <option value="">All Categories</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
        </select>
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.5rem;">
        <div v-for="product in products" :key="product.id" style="border: 1px solid #eee; border-radius: 1rem; overflow: hidden; background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.05); transition: transform 0.2s;" class="product-card">
          <RouterLink :to="`/products/${product.id}`" style="text-decoration: none; color: inherit;">
            <div style="background: #f8f9fa; height: 180px; display: flex; align-items: center; justify-content: center; overflow: hidden;">
              <img v-if="product.image" :src="`/storage/${product.image}`" :alt="product.name" style="width: 48%; height: 75%; object-fit: cover; border-radius: 6px;" />
              <div v-else style="font-size: 3rem; color: #667eea;">{{ product.name?.charAt(0) || '📦' }}</div>
            </div>
            <div style="padding: 1.2rem;">
              <h3 style="margin: 0 0 0.3rem; font-size: 1.1rem;">{{ product.name }}</h3>
              <p style="color: #666; font-size: 0.9rem; margin: 0 0 0.5rem;">{{ product.category?.name }}</p>
              <p style="color: #27ae60; font-weight: bold; font-size: 1.2rem; margin: 0;">${{ product.price }}</p>
            </div>
          </RouterLink>
          <div style="padding: 0 1.2rem 1.2rem; display: flex; gap: 0.5rem;">
            <RouterLink :to="`/products/${product.id}`" style="flex: 1; text-align: center; background: #3498db; color: white; text-decoration: none; padding: 0.5rem; border-radius: 0.5rem; font-size: 0.9rem;">View Details</RouterLink>
            <template v-if="authStore.isAuthenticated">
              <button @click="addToWishlist(product.id)" :disabled="isInWishlist(product.id)" style="background: white; color: #e74c3c; border: 1px solid #e74c3c; padding: 0.5rem; border-radius: 0.5rem; cursor: pointer; font-size: 0.9rem;" :style="{ opacity: isInWishlist(product.id) ? 0.5 : 1 }">
                ♡
              </button>
            </template>
          </div>
        </div>
      </div>

      <div v-if="products.length === 0" style="text-align: center; padding: 3rem; color: #666;">
        No products found.
      </div>
    </div>

    <footer style="background: #2c3e50; color: white; text-align: center; padding: 2rem; margin-top: 3rem;">
      <p>© 2026 Online Shop. All rights reserved.</p>
    </footer>
  </div>
</template>