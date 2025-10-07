// nuxt.config.ts
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
    modules: ['@pinia/nuxt'],
    plugins: ['~/plugins/firebase.client.js']
})
