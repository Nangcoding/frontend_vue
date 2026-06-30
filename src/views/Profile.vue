<script setup>
import { ref, onMounted } from 'vue'
import { useProfileStore } from '../stores/profile'
import { useAuthStore } from '../stores/auth'
import { storeToRefs } from 'pinia'

const profileStore = useProfileStore()
const authStore = useAuthStore()

const form = ref({
  name: '',
  email: '',
})
const passwordForm = ref({
  current_password: '',
  password: '',
  password_confirmation: '',
})
const message = ref('')
const passwordMessage = ref('')

onMounted(async () => {
  await profileStore.fetchProfile()
  form.value.name = profileStore.user?.name || ''
  form.value.email = profileStore.user?.email || ''
})

const updateProfile = async () => {
  message.value = ''
  try {
    await profileStore.updateProfile(form.value)
    authStore.user = { ...authStore.user, ...form.value }
    message.value = 'Profile updated successfully!'
  } catch (e) {
    message.value = 'Failed to update profile.'
  }
}

const changePassword = async () => {
  passwordMessage.value = ''
  try {
    await profileStore.changePassword(passwordForm.value.current_password, passwordForm.value.password)
    passwordForm.value = { current_password: '', password: '', password_confirmation: '' }
    passwordMessage.value = 'Password changed successfully!'
  } catch (e) {
    passwordMessage.value = 'Failed to change password.'
  }
}
</script>

<template>
  <div style="padding: 2rem; font-family: sans-serif; max-width: 600px; margin: 0 auto;">
    <h1 style="margin-bottom: 1.5rem;">My Profile</h1>
    <form @submit.prevent="updateProfile" style="border: 1px solid #eee; padding: 1.5rem; border-radius: 0.5rem; margin-bottom: 2rem;">
      <h3 style="margin-top: 0;">Update Information</h3>
      <div style="display: grid; gap: 1rem;">
        <input v-model="form.name" placeholder="Name" required />
        <input v-model="form.email" type="email" placeholder="Email" required />
        <button type="submit" style="background: #3498db; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 0.3rem; cursor: pointer;">Update</button>
        <p v-if="message" :style="{ color: message.includes('success') ? 'green' : 'red' }">{{ message }}</p>
      </div>
    </form>
    <form @submit.prevent="changePassword" style="border: 1px solid #eee; padding: 1.5rem; border-radius: 0.5rem;">
      <h3 style="margin-top: 0;">Change Password</h3>
      <div style="display: grid; gap: 1rem;">
        <input v-model="passwordForm.current_password" type="password" placeholder="Current Password" required />
        <input v-model="passwordForm.password" type="password" placeholder="New Password" required />
        <input v-model="passwordForm.password_confirmation" type="password" placeholder="Confirm New Password" required />
        <button type="submit" style="background: #27ae60; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 0.3rem; cursor: pointer;">Change Password</button>
        <p v-if="passwordMessage" :style="{ color: passwordMessage.includes('success') ? 'green' : 'red' }">{{ passwordMessage }}</p>
      </div>
    </form>
  </div>
</template>
