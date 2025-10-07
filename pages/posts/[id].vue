<template>
  <div class="post-detail_header">コメント</div>
  <div class="post-detail_content">
    <!-- 投稿本体 -->
      <PostCard
      v-if="post.id"
      :post="post"
      :showDetailLink="false"
      @like="toggleLike"
      @delete="deletePost"
    />

    <!-- コメント一覧 -->
    <div class="comments_header">コメント</div>
    <div class="comments" v-if="comments.length">
      <CommentCard
        v-for="comment in comments"
        :key="comment.id"
        :comment="comment"
      />
    </div>

    <!-- コメント追加フォーム -->
    <form @submit.prevent="addComment" class="comment-form">
      <textarea v-model="newComment"></textarea>
      <!-- エラーメッセージ -->
      <span v-if="errors.content" class="error">{{ errors.content }}</span>

      <button type="submit">コメント</button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { getAuth } from 'firebase/auth'
import { useRoute, useRouter } from 'vue-router'
import PostCard from '@/components/PostCard.vue'
import CommentCard from '@/components/CommentCard.vue'

const route = useRoute()
const router = useRouter()

const post = ref({})
const comments = ref([])
const newComment = ref('')
const errors = ref({})

// 投稿詳細取得
const fetchPost = async () => {
  try {
    const user = getAuth().currentUser
    const headers = {}

    if (user) {
      const token = await user.getIdToken()
      headers['Authorization'] = `Bearer ${token}`
    }

    const res = await axios.get(`http://127.0.0.1:8000/api/posts/${route.params.id}`, { headers })

    const likedByMe = res.data.post.liked_by_current_user ?? false
    const likeCount = res.data.post.like_count ?? 0

    post.value = {
      ...res.data.post,
      liked: likedByMe,
      likes_count: likeCount,
    }

    comments.value = res.data.comments || []
  } catch (err) {
    console.error('投稿詳細取得失敗:', err)
  }
}

// コメント追加
const addComment = async () => {
  errors.value = {}

  // バリデーション
  if (!newComment.value.trim()) {
    errors.value.content = '入力は必須です'
  } else if (newComment.value.length > 120) {
    errors.value.content = '120文字以内で入力してください'
  }

  if (Object.keys(errors.value).length > 0) return

  try {
    const user = getAuth().currentUser
    if (!user) { alert('ログインしてください'); return }

    const token = await user.getIdToken()
    const res = await axios.post(
      `http://127.0.0.1:8000/api/posts/${route.params.id}/comments`,
      { content: newComment.value },
      { headers: { Authorization: `Bearer ${token}` } }
    )

    comments.value.unshift(res.data)
    newComment.value = ''
  } catch (err) {
    console.error('コメント追加失敗:', err)
    alert('コメント追加に失敗しました')
  }
}

// いいね/解除
const toggleLike = async (postId) => {
  try {
    const user = getAuth().currentUser
    if (!user) return alert('ログインしてください')

    const token = await user.getIdToken()

    if (!post.value.liked) {
      const res = await axios.post(
        `http://127.0.0.1:8000/api/posts/${postId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      post.value.likes_count = res.data.likes_count
      post.value.liked = res.data.liked_by_current_user
    } else {
      const res = await axios.delete(
        `http://127.0.0.1:8000/api/posts/${postId}/like`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      post.value.likes_count = res.data.likes_count
      post.value.liked = res.data.liked_by_current_user
    }
  } catch (err) {
    console.error('いいね操作失敗:', err)
    alert('いいね操作に失敗しました')
  }
}

// 投稿削除
const deletePost = async (postId) => {
  try {
    const user = getAuth().currentUser
    if (!user) return alert('ログインしてください')

    const token = await user.getIdToken()
    await axios.delete(`http://127.0.0.1:8000/api/posts/${postId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })

    // 削除に成功したら一覧ページへ戻す
    router.push('/')
  } catch (err) {
    console.error('削除失敗:', err)
    alert('削除に失敗しました')
  }
}

onMounted(() => {
  fetchPost()
})
</script>

<style scoped>
.post-detail_header {
  font-size: 20px;
  font-weight: bold;
  padding: 15px;
  border-left: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
}

.comments_header {
  font-size: 14px;
  padding: 10px;
  text-align: center;
  border-left: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
}

.comment-form {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}

.comment-form textarea {
  resize: none;
  margin: 10px 30px 5px 30px;
  padding: 6px;
  border-radius: 12px;
  border: 1px solid white;
  background-color: #1e2530;
  color: #fff;
}

.comment-form button {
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

/* エラーメッセージ */
.error {
  color: red;
  margin: 0 30px;
  text-align: left;
  font-size: 14px;
}
</style>
