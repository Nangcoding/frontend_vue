<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()
const store = useProductStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const authStore = useAuthStore()
const product = ref(null)
const added = ref(false)
const wishlisted = ref(false)
const reviews = ref([])
const reviewForm = ref({ rating: 5, comment: '' })
const showReviewForm = ref(false)

onMounted(async () => {
  product.value = await store.fetchProduct(route.params.id)
  if (product.value) {
    await wishlistStore.fetchWishlist()
    wishlisted.value = !!wishlistStore.items.find(i => i.product_id === product.value.id)
    await store.fetchReviews(product.value.id)
    reviews.value = store.reviews
  }
})

const addToCart = async () => {
  await cartStore.addToCart(product.value.id)
  added.value = true
  setTimeout(() => added.value = false, 2000)
}

const toggleWishlist = async () => {
  if (wishlisted.value) {
    await wishlistStore.removeFromWishlist(product.value.id)
    wishlisted.value = false
  } else {
    await wishlistStore.addToWishlist(product.value.id)
    wishlisted.value = true
  }
}

const submitReview = async () => {
  await store.addReview(product.value.id, reviewForm.value)
  reviewForm.value = { rating: 5, comment: '' }
  showReviewForm.value = false
}
</script>

<template>
  <div style="padding: 2rem; font-family: sans-serif; max-width: 900px; margin: 0 auto;" v-if="product">
    <button @click="router.back()" style="background: none; border: none; color: #3498db; cursor: pointer; font-size: 1rem;">← Back</button>
    <div style="display: flex; gap: 2rem; margin-top: 1rem; flex-wrap: wrap;">
      <div style="flex: 1; min-width: 250px;">
        <div style="background: #f5f5f5; height: 300px; display: flex; align-items: center; justify-content: center; border-radius: 0.5rem; overflow: hidden;">
          <img v-if="product.image" :src="`/storage/${product.image}`" :alt="product.name" style="width: 100%; height: 100%; object-fit: cover;" />
          <div v-else style="font-size: 3rem; color: #ccc;">{{ product.name?.charAt(0) || '📦' }}</div>
        </div>
      </div>
      <div style="flex: 1;">
        <h1>{{ product.name }}</h1>
        <p style="color: #666; margin: 0.5rem 0;">Category: {{ product.category?.name }}</p>
        <p style="font-size: 1.5rem; color: #27ae60; font-weight: bold; margin: 1rem 0;">${{ product.price }}</p>
        <p style="line-height: 1.6; margin: 1rem 0;">{{ product.description }}</p>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <template v-if="authStore.isAuthenticated">
            <button @click="addToCart" style="background: #3498db; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 0.3rem; cursor: pointer; font-size: 1rem;">
              {{ added ? 'Added!' : 'Add to Cart' }}
            </button>
            <button @click="toggleWishlist" :style="{ background: wishlisted ? '#e74c3c' : '#fff', color: wishlisted ? 'white' : '#e74c3c', border: '1px solid #e74c3c', padding: '0.8rem 1.5rem', borderRadius: '0.3rem', cursor: 'pointer', fontSize: '1rem' }">
              {{ wishlisted ? '♥ Wishlisted' : '♡ Add to Wishlist' }}
            </button>
          </template>
          <RouterLink v-else to="/login" style="background: #3498db; color: white; text-decoration: none; padding: 0.8rem 1.5rem; border-radius: 0.3rem; font-size: 1rem;">
            Login to add to Cart/Wishlist
          </RouterLink>
        </div>
      </div>
    </div>

    <div style="margin-top: 3rem; border-top: 1px solid #eee; padding-top: 2rem;">
      <h2 style="margin-bottom: 1rem;">Reviews ({{ reviews.length }})</h2>
      <div v-if="!authStore.isAuthenticated" style="color: #666; margin-bottom: 1rem;">
        Please <RouterLink to="/login" style="color: #3498db;">login</RouterLink> to write a review.
      </div>
      <button v-else @click="showReviewForm = !showReviewForm" style="background: #e74c3c; color: white; border: none; padding: 0.5rem 1rem; border-radius: 0.3rem; cursor: pointer; margin-bottom: 1rem;">
        {{ showReviewForm ? 'Cancel' : 'Write a Review' }}
      </button>

      <form v-if="showReviewForm" @submit.prevent="submitReview" style="margin-bottom: 2rem; display: grid; gap: 1rem;">
        <div>
          <label style="display: block; margin-bottom: 0.3rem;">Rating</label>
          <select v-model="reviewForm.rating" style="padding: 0.5rem; border: 1px solid #ddd; border-radius: 0.3rem;">
            <option v-for="n in 5" :key="n" :value="n">{{ n }} Star{{ n > 1 ? 's' : '' }}</option>
          </select>
        </div>
        <div>
          <label style="display: block; margin-bottom: 0.3rem;">Comment</label>
          <textarea v-model="reviewForm.comment" placeholder="Share your thoughts..." style="width: 100%; min-height: 80px; padding: 0.5rem; border: 1px solid #ddd; border-radius: 0.3rem;"></textarea>
        </div>
        <button type="submit" style="background: #27ae60; color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 0.3rem; cursor: pointer;">Submit Review</button>
      </form>

      <div style="display: grid; gap: 1rem;">
        <div v-for="review in reviews" :key="review.id" style="border: 1px solid #eee; padding: 1rem; border-radius: 0.5rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.3rem;">
            <strong>{{ review.user?.name || 'User' }}</strong>
            <span style="color: #f39c12;">{{ '★'.repeat(review.rating) }}</span>
          </div>
          <p v-if="review.comment" style="color: #555; margin: 0;">{{ review.comment }}</p>
          <p v-else style="color: #999; margin: 0; font-style: italic;">No comment</p>
        </div>
        <div v-if="reviews.length === 0" style="text-align: center; color: #999; padding: 1rem;">
          No reviews yet.
        </div>
      </div>
    </div>
  </div>
</template>
