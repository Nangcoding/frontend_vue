<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()
const name = ref('')
const email = ref('')
const password = ref('')
const passwordConfirmation = ref('')
const errors = ref([])

const handleRegister = async () => {
  errors.value = []
  try {
    await auth.register(name.value, email.value, password.value, passwordConfirmation.value)
    router.push('/')
  } catch (e) {
    if (e.response?.data?.errors) {
      errors.value = Object.values(e.response.data.errors).flat()
    } else {
      errors.value = [e.response?.data?.message || e.message || 'Registration failed']
    }
  }
}
</script>

<template>
  <div style="padding: 2rem; font-family: sans-serif;">
    <h1>Register</h1>
    <form @submit.prevent="handleRegister" style="display: grid; gap: 1rem; max-width: 400px;">
      <input v-model="name" placeholder="Name" required style="padding: 0.5rem; border: 1px solid #ddd; border-radius: 0.3rem;" />
      <input v-model="email" type="email" placeholder="Email" required style="padding: 0.5rem; border: 1px solid #ddd; border-radius: 0.3rem;" />
      <input v-model="password" type="password" placeholder="Password" required style="padding: 0.5rem; border: 1px solid #ddd; border-radius: 0.3rem;" />
      <input v-model="passwordConfirmation" type="password" placeholder="Confirm Password" required style="padding: 0.5rem; border: 1px solid #ddd; border-radius: 0.3rem;" />
      <button type="submit" style="background: #3498db; color: white; border: none; padding: 0.5rem; border-radius: 0.3rem; cursor: pointer;">Register</button>
    </form>
    <p v-for="err in errors" :key="err" style="color: red; margin: 0;">{{ err }}</p>
  </div>
</template>