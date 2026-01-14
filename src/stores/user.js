import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
    state: () => ({
        username: localStorage.getItem('loggedInUser') || ''
    }),
    actions: {
        login(name) {
            this.username = name
            localStorage.setItem('loggedInUser', name)
        },
        logout() {
            this.username = ''
            localStorage.removeItem('loggedInUser')
        }
    },
    getters: {
        isLoggedIn: (state) => !!state.username
    }
})
