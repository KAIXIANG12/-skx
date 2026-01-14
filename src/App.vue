<template>
  <div>

    <nav class="navbar navbar-expand-lg navbar-dark bg-dark px-4 fixed-top shadow">
      <a class="navbar-brand fw-bold text-primary" href="#">AutoNews</a>

      <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <button class="btn btn-warning" @click="logout">Logout</button>


      <div class="collapse navbar-collapse" id="navbarContent">
        <ul class="navbar-nav ms-auto">
          <!-- login -->
          <li class="nav-item">
            <router-link class="nav-link" to="/login">Login</router-link>
          </li>
          <!-- reg -->
          <li class="nav-item">
            <router-link class="nav-link" to="/register">Register</router-link>
          </li>
          <!-- menu More -->
          <li class="nav-item dropdown">
            <a
                class="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
            >
              More
            </a><!-- menu  -->
            <ul class="dropdown-menu dropdown-menu-end">
              <li><a class="dropdown-item" href="#" @click.prevent="scrollToSection('home')">Home</a></li>
              <li><a class="dropdown-item" href="#" @click.prevent="scrollToSection('about')">About</a></li>
              <li><a class="dropdown-item" href="#" @click.prevent="scrollToSection('news')">News</a></li>
              <li><a class="dropdown-item" href="#" @click.prevent="scrollToSection('articles')">Articles</a></li>

            </ul>
          </li>
        </ul>
      </div>
    </nav>


    <main class="pt-5">
      <!-- login reg page -->
      <router-view v-if="isAuthPage" />


      <template v-else>
        <section id="home"><Home /></section>
        <section id="weather"><Weather /></section>
        <section id="about"><About /></section>
        <section id="news"><News /></section>
        <section id="articles"><UserArticles /></section>

      </template>
    </main>
  </div>
</template>


<script setup>
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'
import Home from './pages/Home.vue'
import About from './pages/About.vue'
import News from './pages/News.vue'
import Weather from './pages/Weather.vue'
import UserArticles from './pages/UserArticles.vue'
import { useUserStore } from './stores/user'  //pinia

const route = useRoute()
const router = useRouter()
const userStore = useUserStore() // initialize pinia store
const isLoggedIn = computed(() => userStore.isLoggedIn)  //create isloggedin as Pinia's userStore.isLoggedIn

const isAuthPage = computed(() =>
    route.path === '/login' || route.path === '/register'
)

// use to /
const scrollToSection = async (id) => {
  const scroll = () => {
    const target = document.getElementById(id)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  if (route.path !== '/') {
    await router.push('/')
    requestAnimationFrame(scroll)
  } else {
    scroll()
  }
}


//logout
const logout = () => {
  if (confirm('Are you sure you want to log out?')) {
    userStore.logout()       // use pinia logout method, user.js
  }
}
</script>

<style>
html {
  scroll-behavior: smooth;
}

main section {
  scroll-margin-top: 100px;
  padding-top: 4rem;
  padding-bottom: 4rem;
}

.nav-link.router-link-active {
  font-weight: bold;
  color: #0d6efd !important;
}

</style>
