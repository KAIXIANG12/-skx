import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'


const app = createApp(App)
const pinia = createPinia()

//  pinia , router
app.use(pinia)
app.use(router)


app.mount('#app')

// test
import { useUserStore } from './stores/user'
window.userStore = useUserStore()
