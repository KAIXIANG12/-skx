<template>
  <div class="container mt-4">
    <h1 class="text-center mb-3">Welcome to AutoNews</h1>
    <p class="text-center mb-4">
      Your ultimate source for the latest updates and reviews in the automotive industry.
    </p>

    <!-- Animation  -->
    <div id="carouselExample" class="carousel slide carousel-fade" data-bs-ride="carousel">
      <!-- round point -->
      <div class="carousel-indicators">
        <button
            v-for="(img, index) in images"
            :key="index"
            type="button"
            data-bs-target="#carouselExample"
            :data-bs-slide-to="index"
            :class="{ active: index === 0 }"

        ></button>
      </div>

      <div class="carousel-inner">
        <div v-for="(img, index) in images" :key="index" :class="['carousel-item', { active: index === 0 }]">
          <img :src="img" class="d-block w-100 rounded" :alt="'Car ' + (index + 1)" />
        </div>
      </div>

      <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span class="carousel-control-prev-icon"></span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span class="carousel-control-next-icon"></span>
      </button>
    </div>
  </div>
</template>

<script setup>
// 批量导入本地资源（Vite 会自动管理路径）
import car1 from '../assets/car1.jpg'
import car2 from '../assets/car2.jpg'
import car3 from '../assets/car3.jpg'
import car4 from '../assets/car4.jpg'
import car5 from '../assets/car5.jpg'

const images = [car1, car2, car3, car4, car5]
</script>

<style scoped>
.carousel-img {
  height: 300px;
  object-fit: cover;
}
</style>
