// composables/useAuth.ts
import { useNuxtApp } from 'nuxt/app'
import type { Auth } from 'firebase/auth'

export const useAuth = (): Auth => {
    const { $auth } = useNuxtApp()
    return $auth as Auth
}
