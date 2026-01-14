import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'


const routes = [
    { path: '/login', component: Login },
    { path: '/register', component: Register },

]

const router = createRouter({
    history: createWebHistory('/cos30043/s105206162/dist/'), // base to prevent from log or ris page to home the path is incorrect
    routes,
    linkActiveClass: 'active',
    linkExactActiveClass: 'active'
})

export default router
