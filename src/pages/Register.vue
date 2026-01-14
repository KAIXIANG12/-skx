<template>
  <div class="container mt-4">
    <h2>User Registration</h2>
    <form @submit.prevent="handleSubmit" novalidate>

      <!-- Username -->
      <div class="mb-3">
        <label class="form-label">Username*</label>
        <input type="text" v-model="form.username" class="form-control" required minlength="3" />
      </div>

      <!-- Password -->
      <div class="mb-3">
        <label class="form-label">Password*</label>
        <input type="password" v-model="form.password" class="form-control" required minlength="8"
               placeholder="At least one: $, %, ^, &, *" />
      </div>

      <!-- Confirm Password -->
      <div class="mb-3">
        <label class="form-label">Confirm Password*</label>
        <input type="password" v-model="form.confirmPassword" class="form-control" required />
      </div>

      <!-- Email -->
      <div class="mb-3">
        <label class="form-label">Email*</label>
        <input type="email" v-model="form.email" class="form-control" required />
      </div>

      <!-- Mobile -->
      <div class="mb-3">
        <label class="form-label">Mobile Number*</label>
        <input type="tel" v-model="form.mobile" class="form-control" placeholder="Start with 04, 10 digits" required />
      </div>

      <!-- DOB (optional) -->
      <div class="mb-3">
        <label class="form-label">Date of Birth (optional)</label>
        <input type="date" v-model="form.dob" class="form-control" />
      </div>

      <!-- Area (optional) -->
      <div class="mb-3">
        <label class="form-label">Area (optional)</label>
        <input type="text" v-model="form.area" class="form-control" maxlength="40" />
      </div>

      <!-- Terms -->
      <div class="mb-3">
        <button type="button" class="btn btn-outline-secondary btn-sm" @click="showTerms = !showTerms">
          {{ showTerms ? 'Hide' : 'Show' }} Terms and Conditions
        </button>
        <div v-if="showTerms" class="mt-2 border p-2">
          <p>By registering, you agree to our website's user agreement</p>
        </div>
      </div>

      <button type="submit" class="btn btn-primary">Register</button>
      <div v-if="message" class="alert mt-3" :class="{'alert-danger': !success, 'alert-success': success}">
        {{ message }}
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  email: '',
  mobile: '',
  dob: '',
  area: ''
})

const showTerms = ref(false)  //show/not
const message = ref('')  //toast
const success = ref(false)

const handleSubmit = async () => {
  // Frontend validation
  const specialChar = /[$%^&*]/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobileRegex = /^04\d{8}$/;

  if (form.username.length < 3) {
    return showError("Username must be at least 3 characters.")
  }

  if (form.password.length < 8) {
    return showError("Password must be at least 8 characters long.")
  }

  if (!specialChar.test(form.password)) {
    return showError("Password must include at least one special character ($, %, ^, &, *).")
  }


  if (form.password !== form.confirmPassword) {
    return showError("Passwords do not match.")
  }

  if (!emailRegex.test(form.email)) {
    return showError("Please enter a valid email address.")
  }

  if (!mobileRegex.test(form.mobile)) {
    return showError("Mobile number must be 10 digits and start with 04.")
  }

  if (form.dob && isNaN(Date.parse(form.dob))) {
    return showError("Invalid date format.");
  }



  // Send to PHP backend on Mercury
  const res = await fetch('https://mercury.swin.edu.au/cos30043/s105206162/dist/api/register.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form)
  })


  const result = await res.json()
  if (result.success) {
    success.value = true
    message.value = 'Registration successful!'
  } else {
    success.value = false
    message.value = result.message || 'Registration failed'//the regis failed can be deleted,
  }
}

const showError = (msg) => {
  success.value = false
  message.value = msg
}
</script>
