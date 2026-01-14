<template>
  <div class="card mt-4" style="max-width: 300px; margin: auto;">
    <div class="card-body text-center">
      <h6 class="card-title">Melbourne Weather🌡️</h6>
      <div v-if="loading">Loading...</div>
      <div v-else>
        <p class="card-text">{{ temperature }} °C</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const temperature = ref(null)
const loading = ref(true)

onMounted(async () => {
  try {
    const res = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=-37.81&longitude=144.96&current_weather=true'
    )
    const data = await res.json()
    temperature.value = data.current_weather.temperature
  } finally {
    loading.value = false
  }
})
</script>

