<script setup>
import { onMounted } from 'vue'
import { useWishlistStore } from '../stores/wishlist'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'

const wishlistStore = useWishlistStore()
const { items } = storeToRefs(wishlistStore)

onMounted(() => {
  wishlistStore.fetchWishlist()
})

const remove = async (productId) => {
  await wishlistStore.removeFromWishlist(productId)
}
</script>

<template>
  <div style="padding: 2rem; font-family: sans-serif; max-width: 1000px; margin: 0 auto;">
    <h1 style="margin-bottom: 1.5rem;">My Wishlist</h1>
    <div v-if="items.length === 0" style="text-align: center; padding: 3rem; color: #666;">
      Your wishlist is empty.
    </div>
    <div v-else style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem;">
      <div v-for="item in items" :key="item.id" style="border: 1px solid #ddd; padding: 1rem; border-radius: 0.5rem; position: relative;">
        <RouterLink :to="`/products/${item.product_id}`" style="text-decoration: none; color: inherit;">
          <h3 style="margin: 0 0 0.5rem;">{{ item.product?.name || 'Product' }}</h3>
          <p style="color: #27ae60; font-weight: bold;">${{ item.product?.price || '0' }}</p>
        </RouterLink>
        <button @click="remove(item.product_id)" style="margin-top: 0.5rem; background: #e74c3c; color: white; border: none; padding: 0.3rem 0.8rem; border-radius: 0.3rem; cursor: pointer;">Remove</button>
      </div>
    </div>
  </div>
</template>
