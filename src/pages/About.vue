<template>
  <div class="container mt-4">
    <h2>About AutoNews</h2>
    <p>What is your name?</p>

    <input type="text" v-model="firstName" placeholder="First name" class="form-control my-2" />
    <input type="text" v-model="lastName" placeholder="Last name" class="form-control my-2" />
    <h5 v-if="fullName">Welcome, {{ fullName }}!</h5>

    <div class="mt-3">
      <label><input type="radio" v-model="image" value="mountain" /> Mountain</label>
      <label class="ms-3"><input type="radio" v-model="image" value="ocean" /> Ocean</label>
    </div>

    <img v-if="image" :src="selectedImage" class="img-fluid mt-3 rounded" width="400" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import mountainImg from '../assets/mountain.jpg'
import oceanImg from '../assets/ocean.jpg'

const firstName = ref('')
const lastName = ref('')
const image = ref('')
const fullName = computed(() => `${firstName.value} ${lastName.value}`.trim())

const selectedImage = computed(() => {
  if (image.value === 'mountain') return mountainImg
  if (image.value === 'ocean') return oceanImg
  return ''
})
</script>
