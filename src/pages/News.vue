<template>
  <div class="container mt-4">
    <h2>Latest News</h2>

    <input v-model="search" class="form-control my-3" placeholder="Search news..." />

    <div v-if="paginatedNews.length === 0" class="alert alert-warning">
      No news found.
    </div>

    <div v-else>
      <div v-for="article in paginatedNews" :key="article.id" class="card mb-3">
        <div class="card-body">
          <h5>{{ article.title }}</h5>
          <p class="text-muted">{{ article.date }} | {{ article.category }}</p>

          <!-- login/out different content -->
          <p v-if="isLoggedIn">{{ article.content }}</p>

          <p v-else class="text-muted fst-italic">Login to view full content.</p>
        </div>
      </div>

      <nav>
        <ul class="pagination justify-content-center">
          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <button class="page-link" @click="currentPage--">Previous</button>
          </li>
          <li
              class="page-item"
              v-for="p in totalPages"
              :key="p"
              :class="{ active: p === currentPage }"
          >
            <button class="page-link" @click="currentPage = p">{{ p }}</button>
          </li>
          <li class="page-item" :class="{ disabled: currentPage === totalPages }">
            <button class="page-link" @click="currentPage++">Next</button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, watchEffect } from 'vue' //pinia
import { useUserStore } from '../stores/user'  //pinia
//import { computed } from 'vue'   //method 1

const userStore = useUserStore()  //pinia
const isLoggedIn = computed(() => userStore.isLoggedIn)    //new variable isLoggedIn base userStore.isLoggedIn
const news = ref([])  // news list
const search = ref('')  // search
const currentPage = ref(1)
const perPage = 3  //number of each page(max)
//const isLoggedIn = ref(false)   //method1

//   watchEffect every change it will listen log status(method 1)

// read news data
onMounted(async () => {
  const res = await fetch('data/news.json')
  news.value = await res.json()
})

// when search, it come to 1
watch(search, () => {
  currentPage.value = 1
})

// fliter
const filteredNews = computed(() => {
  return news.value.filter(n =>
      n.title.toLowerCase().includes(search.value.toLowerCase()) ||
      n.content.toLowerCase().includes(search.value.toLowerCase()) ||
      n.category.toLowerCase().includes(search.value.toLowerCase()) ||
      n.date.includes(search.value)
  )
})

// filtered news number/3
const totalPages = computed(() =>
    Math.max(1, Math.ceil(filteredNews.value.length / perPage))
)

// current page
const paginatedNews = computed(() => {
  const total = totalPages.value
  if (currentPage.value > total) currentPage.value = total   //when search 3 to 1 for example
  const start = (currentPage.value - 1) * perPage    //start with which new
  return filteredNews.value.slice(start, start + perPage)
})
</script>
