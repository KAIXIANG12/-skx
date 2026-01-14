<template>
  <div class="container mt-5" id="articles">
    <h2>User Articles</h2>

    <!-- search fliter -->
    <div class="row my-3">
      <div class="col-md-4">
        <input v-model="search" class="form-control" placeholder="Search articles..." />
      </div>
      <div class="col-md-3">
        <select v-model="filterBrand" class="form-select">
          <option value="">All Brands</option>
          <option>Tesla</option>
          <option>BMW</option>
          <option>Mercedes</option>
          <option>Audi</option>
        </select>
      </div>
      <div class="col-md-3">
        <select v-model="filterType" class="form-select">
          <option value="">All Types</option>
          <option>SUV</option>
          <option>MPV</option>
          <option>Sedan</option>
          <option>Sports</option>
        </select>
      </div>
    </div>

    <!-- create -->
    <div v-if="loggedInUser" class="card p-3 mb-4">
      <h5>Create New Article</h5>
      <input v-model="form.title" class="form-control my-2" placeholder="Title" />
      <textarea v-model="form.content" class="form-control my-2" placeholder="Content" />
      <input v-model="form.brand" class="form-control my-2" placeholder="Car Brand (e.g., Tesla)" />
      <select v-model="form.type" class="form-select my-2">
        <option disabled value="">Select Type</option>
        <option>SUV</option>
        <option>MPV</option>
        <option>Sedan</option>
        <option>Sports</option>
      </select>
      <button class="btn btn-primary" @click="submitArticle">Submit</button>
    </div>

    <!-- list -->
    <div v-for="(article, index) in filteredArticles" :key="index" class="card mb-3">
      <div class="card-body">
        <h5>{{ article.title }}</h5>
        <p class="text-muted">By {{ article.author }} | {{ article.brand }} | {{ article.type }}</p>
        <!-- login ok -->
        <p v-if="loggedInUser">{{ article.content }}</p>

        <!-- not login toast -->
        <p v-else class="text-muted fst-italic">Login to view full content.</p>

        <p>
          Likes: {{ article.likes }}
          <button
              v-if="loggedInUser"
              class="btn btn-sm btn-outline-success ms-2"
              @click="likeArticle(article)">
            Like
          </button>
        </p>


        <!-- edit, delete, only login author, catch the account name! -->
        <div v-if="article.author === loggedInUser">
          <button class="btn btn-sm btn-warning" @click="editArticle(index)">Edit</button>
          <button class="btn btn-sm btn-danger ms-2" @click="deleteArticle(article)">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../stores/user' //pinia user store

const userStore = useUserStore()
const articles = ref([])
const form = ref({ title: '', content: '', brand: '', type: '' })
//const loggedInUser = localStorage.getItem('loggedInUser') || ''       // use localstorage method 1
const loggedInUser = computed(() => userStore.username)  //create variable logg.. base username(js)
const search = ref('')
const filterBrand = ref('')
const filterType = ref('')

// article json
const loadArticles = async () => {
  const saved = localStorage.getItem('articles')
  if (saved) {
    articles.value = JSON.parse(saved)
  } else {

    const res = await fetch('data/articles.json')
    const json = await res.json()
    articles.value = json
    localStorage.setItem('articles', JSON.stringify(json))
  }
}


// save to localStorage
const saveArticles = () => {
  localStorage.setItem('articles', JSON.stringify(articles.value))
}

// create new art
const submitArticle = () => {
  if (!form.value.title || !form.value.content || !form.value.brand || !form.value.type) {
    alert('Please complete all fields.')
    return
  }

  const newArticle = {
    ...form.value,
    author: loggedInUser,
    likes: 0
  }

  articles.value.push(newArticle)
  saveArticles()
  form.value = { title: '', content: '', brand: '', type: '' }
}

// like
const likeArticle = (article) => {
  article.likes++
  saveArticles()
}

// delete
const deleteArticle = (article) => {
  if (!confirm('Are you sure you want to delete this article?')) return
  articles.value = articles.value.filter(
      a => !(a.title === article.title && a.author === article.author)
  )
  saveArticles()
}

// edit
const editArticle = (index) => {
  const a = articles.value[index]
  form.value = {
    title: a.title,
    content: a.content,
    brand: a.brand,
    type: a.type
  }
}

// search fliter
const filteredArticles = computed(() => {
  return articles.value.filter(a => {
    const searchMatch = [a.title, a.content, a.author, a.brand, a.type]
        .some(field => field.toLowerCase().includes(search.value.toLowerCase()))
    const brandMatch = !filterBrand.value || a.brand === filterBrand.value
    const typeMatch = !filterType.value || a.type === filterType.value
    return searchMatch && brandMatch && typeMatch
  })
})

onMounted(loadArticles)
</script>
