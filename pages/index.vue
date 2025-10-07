<template>
    <div class="header">ホーム</div>
    <div v-for="post in posts" :key="post.id">
        <PostCard :post="post" @delete="deletePost" @like="toggleLike" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { getAuth } from 'firebase/auth'
import PostCard from '@/components/PostCard.vue'

const posts = ref([])

// 投稿一覧取得
const fetchPosts = async () => {
    try {
        const user = getAuth().currentUser
        const headers = {}

        // ログイン済みの場合Authorizationヘッダーにトークンを追加
        if (user) {
            const token = await user.getIdToken()
            headers['Authorization'] = `Bearer ${token}`
        }

        const res = await axios.get('http://127.0.0.1:8000/api/posts', { headers })
        posts.value = res.data.map(p => ({
            ...p,
            liked: p.liked_by_current_user || false,
            likes_count: p.like_count || 0
        }))
    } catch (err) {
        console.error('投稿一覧取得失敗:', err)
    }
}

// 投稿削除
const deletePost = async (postId) => {
    try {
        const user = getAuth().currentUser
        if (!user) { alert('ログインしてください'); return }

        const token = await user.getIdToken()
        await axios.delete(`http://127.0.0.1:8000/api/posts/${postId}`, {
            headers: { Authorization: `Bearer ${token}` }
        })

        posts.value = posts.value.filter(p => p.id !== postId)
    } catch (err) {
        console.error('削除失敗:', err)
        alert('削除に失敗しました')
    }
}

// いいね/解除
const toggleLike = async (postId) => {
    try {
        const user = getAuth().currentUser
        if (!user) { alert('ログインしてください'); return }

        const token = await user.getIdToken()
        const post = posts.value.find(p => p.id === postId)
        if (!post) return

        if (!post.liked) {
            const res = await axios.post(
                `http://127.0.0.1:8000/api/posts/${postId}/like`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            )
            post.likes_count = res.data.likes_count
            post.liked = res.data.liked_by_current_user
        } else {
            const res = await axios.delete(
                `http://127.0.0.1:8000/api/posts/${postId}/like`,
                { headers: { Authorization: `Bearer ${token}` } }
            )
            post.likes_count = res.data.likes_count
            post.liked = res.data.liked_by_current_user
        }
    } catch (err) {
        console.error('いいね操作失敗:', err)
        alert('いいね操作に失敗しました')
    }
}

onMounted(() => {
    fetchPosts()

    // 新規投稿を受け取る
    window.addEventListener('new-post', (e) => {
        posts.value.unshift({
            ...e.detail,
            liked: e.detail.liked_by_current_user || false,
            likes_count: e.detail.like_count || 0
        })
    })
})
</script>

<style scoped>
.header {
    font-size: 20px;
    font-weight: bold;
    padding: 15px;
    border-left: 1px solid #ccc;
    border-bottom: 1px solid #ccc;
}
</style>
