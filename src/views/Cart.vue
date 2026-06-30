<script setup>
import { onMounted } from 'vue'
import { useCartStore } from '../stores/cart'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'

const cartStore = useCartStore()
const { items, total } = storeToRefs(cartStore)

onMounted(() => {
  cartStore.fetchCart()
})

const updateQty = async (productId, qty) => {
  if (qty < 1) return
  await cartStore.updateQuantity(productId, qty)
}

const remove = async (productId) => {
  await cartStore.removeFromCart(productId)
}
</script>

<template>
  <div style="padding: 2rem; font-family: sans-serif; max-width: 800px; margin: 0 auto;">
    <h1 style="margin-bottom: 1.5rem;">My Cart</h1>
    <div v-if="items.length === 0" style="text-align: center; padding: 3rem; color: #666;">
      Your cart is empty. <RouterLink to="/products" style="color: #3498db;">Continue shopping</RouterLink>
    </div>
    <div v-else>
      <div v-for="item in items" :key="item.product_id" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding: 1rem 0;">
        <div>
          <h3 style="margin: 0 0 0.3rem;">{{ item.product?.name || 'Product' }}</h3>
          <p style="margin: 0; color: #666;">${{ item.product?.price || '0' }} each</p>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <button @click="updateQty(item.product_id, item.quantity - 1)" style="width: 2rem; height: 2rem; border: 1px solid #ddd; background: white; cursor: pointer;">-</button>
          <span style="min-width: 2rem; text-align: center;">{{ item.quantity }}</span>
          <button @click="updateQty(item.product_id, item.quantity + 1)" style="width: 2rem; height: 2rem; border: 1px solid #ddd; background: white; cursor: pointer;">+</button>
          <button @click="remove(item.product_id)" style="margin-left: 1rem; background: #e74c3c; color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 0.3rem; cursor: pointer;">Remove</button>
        </div>
      </div>
      <div style="text-align: right; padding: 1.5rem 0; font-size: 1.2rem; font-weight: bold;">
        Total: ${{ total.toFixed(2) }}
      </div>
      <RouterLink to="/checkout" style="display: block; text-align: center; background: #27ae60; color: white; text-decoration: none; padding: 0.8rem; border-radius: 0.3rem; font-weight: bold;">Proceed to Checkout</RouterLink>
    </div>
  </div>
</template>
