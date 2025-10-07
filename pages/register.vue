<template>
  <Header />
  <div class="register">
    <div class="register-card">
      <div class="register-title">新規登録</div>
      <form @submit.prevent="register" novalidate>
        <input v-model="name" type="text" placeholder="ユーザーネーム" maxlength="20" required />
        <span v-if="errors.name" class="error">{{ errors.name }}</span>

        <input v-model="email" type="email" placeholder="メールアドレス" required />
        <span v-if="errors.email" class="error">{{ errors.email }}</span>

        <input v-model="password" type="password" placeholder="パスワード" minlength="6" required />
        <span v-if="errors.password" class="error">{{ errors.password }}</span>

        <button type="submit">新規登録</button>
      </form>
      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { useRouter } from 'vue-router'
import { useAuth } from '~/composables/useAuth'

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const errors = ref({})

const router = useRouter()
const auth = useAuth()

const register = async () => {
  errors.value = {}

  // 入力チェック
  if (!name.value) errors.value.name = 'ユーザーネームは必須です'
  else if (name.value.length > 20) errors.value.name = '20文字以内で入力してください'

  if (!email.value) errors.value.email = 'メールアドレスは必須です'
  else if (!/^[\w.-]+@[\w.-]+\.\w+$/.test(email.value)) errors.value.email = '正しいメール形式で入力してください'

  if (!password.value) errors.value.password = 'パスワードは必須です'
  else if (password.value.length < 6) errors.value.password = '6文字以上で入力してください'

  if (Object.keys(errors.value).length > 0) return

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email.value, password.value)
    await updateProfile(userCredential.user, { displayName: name.value })
    router.push('/')
  } catch (e) {
    error.value = '登録に失敗しました。もう一度お試しください'
    console.error('Firebase登録エラー:', e.code, e.message)
  }
}
</script>

<style scoped>
.register {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #1e2530
}

.register-card {
  background-color: #fff;
  padding: 20px 50px;
  border-radius: 7px;
  width: 100%;
  max-width: 350px;
  text-align: center;
}

.register-title {
  font-size: 22px;
  color: #333;
  font-weight: bold;
}

.register-card input {
  display: block;
  width: 100%;
  padding: 12px 10px;
  margin-top: 14px;
  border: 1px solid black;
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
}

.register-card button {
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

.register-card button:hover {
  background-color: #5321c7;
}

.error {
  color: red;
  font-size: 0.85em;
  margin-bottom: 8px;
  display: block;
  text-align: left;
}
</style>