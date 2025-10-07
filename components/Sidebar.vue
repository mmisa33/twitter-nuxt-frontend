<template>
    <aside class="sidebar">
        <nav class="sidebar-nav">
            <!-- ロゴ -->
            <NuxtLink to="/" class="sidebar-link">
                <img src="/logo.png" alt="サイトロゴ" class="logo" />
            </NuxtLink>

            <!-- ホームリンク -->
            <NuxtLink to="/" class="sidebar-link">
                <img src="/home.png" alt="ホーム" class="logo" /> ホーム
            </NuxtLink>

            <!-- ログアウト -->
            <div class="sidebar-link logout" @click="logout">
                <img src="/logout.png" alt="ログアウト" class="logo" /> ログアウト
            </div>

            <!-- シェア欄 -->
            <div class="share-box">
                <div class="share-label">シェア</div>
                <form @submit.prevent="submitShare" novalidate>
                    <textarea v-model="shareText"></textarea>
                    <span v-if="errors.content" class="error">{{ errors.content }}</span>
                    <button type="submit" class="share-button">シェアする</button>
                </form>
            </div>
        </nav>
    </aside>
</template>

<script setup>
import { ref } from 'vue'
import { signOut, getAuth } from 'firebase/auth'
import { useUserStore } from '~/stores/user'
import { useRouter } from 'vue-router'
import axios from 'axios'

const shareText = ref('')
const errors = ref({})
const router = useRouter()
const userStore = useUserStore()
const auth = getAuth()

// 投稿処理（API連携）
const submitShare = async () => {
    errors.value = {}

    if (!shareText.value.trim()) {
        errors.value.content = '入力は必須です'
    } else if (shareText.value.length > 120) {
        errors.value.content = '120文字以内で入力してください'
    }

    if (Object.keys(errors.value).length > 0) return

    const user = auth.currentUser
    if (!user) {
        alert('ログインしてください')
        return
    }

    try {
        const token = await user.getIdToken()

        const res = await axios.post(
        'http://127.0.0.1:8000/api/posts',
        { content: shareText.value },
        { headers: { Authorization: `Bearer ${token}` } }
        )

        window.dispatchEvent(new CustomEvent('new-post', { detail: res.data }))
        shareText.value = ''
    } catch (err) {
        console.error('投稿失敗:', err)
        alert('投稿に失敗しました')
    }
}


// ログアウト処理
const logout = async () => {
    try {
        await signOut(auth)
        userStore.logout()
        router.push('/login')
    } catch (e) {
        console.error('ログアウト失敗:', e)
        alert('ログアウトに失敗しました')
    }
}
</script>

<style scoped>
.sidebar {
    width: 280px;
    padding: 20px;
    background-color: #1e2530;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

/* ナビゲーション */
.sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.sidebar-link {
    display: flex;
    align-items: center;
    gap: 12px;
    color: white;
    text-decoration: none;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: color 0.2s;
}

.sidebar-link:hover {
    color: #6a33f8;
}

/* ロゴ */
.logo {
    height: 25px;
}

/* シェア欄 */
.share-box {
    display: flex;
    flex-direction: column;
}

.share-label {
    margin-bottom: 10px;
    color: white;
    font-weight: 500;
}

.share-box textarea {
    width: 88%;
    min-height: 80px;
    padding: 10px;
    border-radius: 7px;
    border: 1px solid white;
    background-color: #1e2530;
    color: white;
    resize: none;
}

.share-button {
    margin-top: 13px;
    padding: 8px 12px;
    border-radius: 25px;
    background-color: #6a33f8;
    color: #fff;
    border: 3px outset black;
    font-weight: 500;
    cursor: pointer;
    align-self: flex-end;
}

.share-box button:hover {
    background-color: #5321c7;
}

/* エラーメッセージ */
.error {
    color: red;
    font-size: 0.85em;
    margin-top: 6px;
    display: block;
    text-align: left;
}
</style>