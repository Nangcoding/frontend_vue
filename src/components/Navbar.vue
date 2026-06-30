<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'

const auth = useAuthStore()
const cart = useCartStore()
const wishlist = useWishlistStore()
const route = useRoute()

const logout = async () => {
  await auth.logout()
}
</script>

<template>
  <nav style="background: #2c3e50; padding: 1rem 2rem; color: white; display: flex; justify-content: space-between; align-items: center;">
    <div style="display: flex; gap: 1.5rem; align-items: center;">
      <RouterLink to="/" style="color: white; text-decoration: none; font-weight: bold; font-size: 1.2rem;">Shop</RouterLink>
      <RouterLink to="/products" style="color: #ecf0f1; text-decoration: none;">Products</RouterLink>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <RouterLink to="/wishlist" style="color: #ecf0f1; text-decoration: none; position: relative;">
        Wishlist
        <span v-if="wishlist.count > 0" style="background: #e74c3c; color: white; border-radius: 50%; padding: 0.1rem 0.4rem; font-size: 0.75rem; margin-left: 0.3rem;">{{ wishlist.count }}</span>
      </RouterLink>
      <RouterLink to="/cart" style="color: #ecf0f1; text-decoration: none; position: relative;">
        Cart
        <span v-if="cart.count > 0" style="background: #e74c3c; color: white; border-radius: 50%; padding: 0.1rem 0.4rem; font-size: 0.75rem; margin-left: 0.3rem;">{{ cart.count }}</span>
      </RouterLink>
      <template v-if="auth.isAuthenticated">
        <RouterLink to="/orders" style="color: #ecf0f1; text-decoration: none;">Orders</RouterLink>
        <RouterLink to="/profile" style="color: #ecf0f1; text-decoration: none;">Profile</RouterLink>
        <button @click="logout" style="background: #e74c3c; color: white; border: none; padding: 0.4rem 1rem; border-radius: 0.3rem; cursor: pointer;">Logout</button>
      </template>
      <template v-else>
        <RouterLink to="/login" style="color: #ecf0f1; text-decoration: none;">Login</RouterLink>
        <RouterLink to="/register" style="color: #ecf0f1; text-decoration: none;">Register</RouterLink>
      </template>
    </div>
  </nav>
</template>
