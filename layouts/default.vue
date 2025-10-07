<!-- layouts/default.vue -->
<template>
    <div class="app">
        <!-- サイドバーはログイン済みのときだけ表示 -->
        <aside v-if="userStore.isLoggedIn" class="sidebar">
            <Sidebar />
        </aside>

        <main class="main">
            <NuxtPage />
        </main>
    </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '~/stores/user'
import { useAuth } from '~/composables/useAuth'
import Sidebar from '~/components/Sidebar.vue'

const auth = useAuth()
const userStore = useUserStore()
const router = useRouter()

onMounted(() => {
    auth?.onAuthStateChanged((user) => {
        if (user) {
            userStore.login(user)
        } else {
            userStore.logout()
            if (!['/login', '/register'].includes(router.currentRoute.value.path)) {
                router.push('/login')
            }
        }
    })
})
</script>

<style scoped>
.app {
    display: flex;
    min-height: 100vh;
    background-color: #1e2530;
    color: white;
}
.main {
    flex: 1;
    display: flex;
    flex-direction: column;
}
</style>
