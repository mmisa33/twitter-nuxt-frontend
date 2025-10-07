<template>
  <Header />
  <div class="login">
    <div class="login-card">
      <div class="login-title">ログイン</div>
      <form @submit.prevent="login" novalidate>
        <input v-model="email" type="email" placeholder="メールアドレス" required />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>

        <input v-model="password" type="password" placeholder="パスワード" required />
        <span v-if="errors.password" class="error">{{ errors.password }}</span>

        <button type="submit">ログイン</button>
      </form>
      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '~/utils/firebase'
import { useUserStore } from '~/stores/user'

const email = ref('')
const password = ref('')
const error = ref('')
const errors = ref({})

const router = useRouter()
const userStore = useUserStore()

const login = async () => {
  errors.value = {}

  // 入力チェック
  if (!email.value) {
    errors.value.email = 'メールアドレスは必須です'
  } else if (!/^[\w.-]+@[\w.-]+\.\w+$/.test(email.value)) {
    errors.value.email = '正しいメール形式で入力してください'
  }

  if (!password.value) {
    errors.value.password = 'パスワードは必須です'
  }

  if (Object.keys(errors.value).length > 0) return

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email.value, password.value)
    userStore.login(userCredential.user) // Pinia にログイン状態を保存
    router.push('/') // ログイン後の画面へ遷移
  } catch (e) {
    console.error('Firebaseエラー:', e.code, e.message)
    if (e.code === 'auth/user-not-found') {
      error.value = 'ユーザーが見つかりません'
    } else if (e.code === 'auth/wrong-password') {
      error.value = 'パスワードが間違っています'
    } else {
      error.value = 'ログインに失敗しました: ' + e.message
    }
  }
}
</script>

<style scoped>
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #1e2530;
}

.login-card {
  background-color: #fff;
  padding: 20px 50px;
  border-radius: 7px;
  width: 100%;
  max-width: 350px;
  text-align: center;
}

.login-title {
  font-size: 22px;
  color: #333;
  font-weight: bold;
  margin-bottom: 20px;
}

.login-card input {
  display: block;
  width: 100%;
  padding: 12px 10px;
  margin-top: 14px;
  border: 1px solid black;
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
}

.login-card button {
  padding: 10px 22px;
  margin-top: 16px;
  background-color: #6a33f8;
  border: 3px outset black;
  color: #fff;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.login-card button:hover {
  background-color: #5321c7;
}

.error {
  color: red;
  font-size: 0.85em;
  margin-top: 6px;
  display: block;
  text-align: left;
}
</style>
