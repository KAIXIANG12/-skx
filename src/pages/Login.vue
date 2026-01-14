<template>
  <div class="container mt-4">
    <h2>Login</h2>
    <form @submit.prevent="handleLogin" class="mt-3">
      <div class="mb-3">
        <label for="username" class="form-label">Username</label>
        <input v-model="username" id="username" class="form-control" required />
      </div>
      <div class="mb-3">
        <label for="password" class="form-label">Password</label>
        <input v-model="password" id="password" type="password" class="form-control" required />
      </div>
      <button class="btn btn-primary" type="submit">Login</button>

      <div v-if="message" class="alert mt-3" :class="{'alert-danger': !success, 'alert-success': success}">
        {{ message }}
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../stores/user'  // Pinia store

const username = ref('')
const password = ref('')
const message = ref('')
const success = ref(false)

const userStore = useUserStore()  // initialize store

const handleLogin = async () => {
  message.value = ''
  success.value = false

  try {
    const res = await fetch('https://mercury.swin.edu.au/cos30043/s105206162/dist/api/login.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username.value, password: password.value })
    })

    const result = await res.json()

    if (result.success) {
      success.value = true
      message.value = `Welcome, ${result.username}!`
      userStore.login(result.username)  // use pinia 's login method , update automatically
    } else {
      message.value = result.message || 'Login failed.'
    }
  } catch (err) {
    message.value = 'Server error.'
  }
}
</script>
