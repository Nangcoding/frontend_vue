<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useOrderStore } from '../stores/orders'
import { storeToRefs } from 'pinia'

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()
const { items, total } = storeToRefs(cartStore)

const address = ref({
  name: '',
  phone: '',
  address: '',
  city: '',
  zip: '',
})
const processing = ref(false)
const error = ref('')

onMounted(() => {
  if (items.value.length === 0) {
    router.push('/cart')
  }
})

const submitOrder = async () => {
  processing.value = true
  error.value = ''
  try {
    await orderStore.checkout(items.value, address.value)
    await cartStore.clearCart()
    router.push('/orders')
  } catch (e) {
    error.value = 'Checkout failed. Please try again.'
  } finally {
    processing.value = false
  }
}
</script>

<template>
  <div style="padding: 2rem; font-family: sans-serif; max-width: 600px; margin: 0 auto;">
    <h1 style="margin-bottom: 1.5rem;">Checkout</h1>
    <div style="border: 1px solid #eee; padding: 1rem; margin-bottom: 1.5rem; border-radius: 0.5rem;">
      <h3 style="margin-top: 0;">Order Summary</h3>
      <div v-for="item in items" :key="item.product_id" style="display: flex; justify-content: space-between; padding: 0.3rem 0;">
        <span>{{ item.product?.name || 'Product' }} x{{ item.quantity }}</span>
        <span>${{ (item.product?.price * item.quantity).toFixed(2) }}</span>
      </div>
      <div style="border-top: 1px solid #eee; margin-top: 0.5rem; padding-top: 0.5rem; font-weight: bold; text-align: right;">
        Total: ${{ total.toFixed(2) }}
      </div>
    </div>
    <form @submit.prevent="submitOrder" style="display: grid; gap: 1rem;">
      <h3>Shipping Address</h3>
      <input v-model="address.name" placeholder="Full Name" required />
      <input v-model="address.phone" placeholder="Phone" required />
      <input v-model="address.address" placeholder="Address" required />
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
        <input v-model="address.city" placeholder="City" required />
        <input v-model="address.zip" placeholder="ZIP Code" required />
      </div>
      <p v-if="error" style="color: red;">{{ error }}</p>
      <button type="submit" :disabled="processing" style="background: #27ae60; color: white; border: none; padding: 0.8rem; border-radius: 0.3rem; cursor: pointer; font-size: 1rem; font-weight: bold;">
        {{ processing ? 'Processing...' : 'Place Order' }}
      </button>
    </form>
  </div>
</template>
