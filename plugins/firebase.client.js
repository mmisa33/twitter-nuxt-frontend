// plugins/firebase.client.js
import { auth } from '~/utils/firebase'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.provide('auth', auth)
})
