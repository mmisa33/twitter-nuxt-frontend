// stores/user.ts
import { defineStore } from 'pinia'
import type { User } from 'firebase/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: null as User | null,
    isLoggedIn: false
  }),
  actions: {
    login(user: User) {
      this.currentUser = user
      this.isLoggedIn = true
    },
    logout() {
      this.currentUser = null
      this.isLoggedIn = false
    }
  }
})
