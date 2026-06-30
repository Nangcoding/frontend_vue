<script setup>
import { onMounted } from 'vue'
import { useOrderStore } from '../stores/orders'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'

const orderStore = useOrderStore()
const { orders } = storeToRefs(orderStore)

onMounted(() => {
  orderStore.fetchOrders()
})
</script>

<template>
  <div style="padding: 2rem; font-family: sans-serif; max-width: 900px; margin: 0 auto;">
    <h1 style="margin-bottom: 1.5rem;">My Orders</h1>
    <div v-if="orders.length === 0" style="text-align: center; padding: 3rem; color: #666;">
      No orders yet. <RouterLink to="/products" style="color: #3498db;">Start shopping</RouterLink>
    </div>
    <div v-else style="display: grid; gap: 1rem;">
      <div v-for="order in orders" :key="order.id" style="border: 1px solid #ddd; padding: 1rem; border-radius: 0.5rem;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
          <strong>Order #{{ order.id }}</strong>
          <span style="color: #666;">{{ order.created_at }}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
          <span>Status: <strong>{{ order.status }}</strong></span>
          <span>Total: ${{ order.total }}</span>
        </div>
        <div style="font-size: 0.9rem; color: #555; margin-bottom: 0.5rem;">
          {{ order.items?.length || 0 }} item(s)
        </div>
      </div>
    </div>
  </div>
</template>
