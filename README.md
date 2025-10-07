# Twitter風SNSアプリ（フロントエンド）

## 概要

このリポジトリは、Twitter風SNSアプリのフロントエンドを管理しています。  
Nuxt.jsを使用し、投稿・コメント・いいね・ユーザー認証機能を実装します。  
ユーザー認証はFirebase Authenticationを利用しています。

## 環境構築

1. リポジトリをクローン
   ```bash
   git clone git@github.com:mmisa33/twitter-nuxt-frontend.git
   ```
2. プロジェクトフォルダに移動
    ```bash
    cd twitter-nuxt-frontend
    ```
3. 依存関係をインストール
    ```bash
    npm install
    ```
4. 開発サーバー起動
    ```bash
    npm run dev
    ```
    - デフォルトURL: http://localhost:3000
    - サーバー停止: Ctrl + C

## Firebase設定（認証）

1. Firebaseコンソールでプロジェクト作成
2. 「Authentication」→「ログイン方法」でメール/パスワード有効化
3. Firebase SDKインストール
    ```bash
    npm install firebase
    ```
4. utils/firebase.ts を作成して設定
    ```bash
    import { initializeApp, getApps } from 'firebase/app'
    import { getAuth } from 'firebase/auth'

    const firebaseConfig = {
    apiKey: "ここにAPIキー",
    authDomain: "プロジェクトID.firebaseapp.com",
    projectId: "プロジェクトID",
    storageBucket: "プロジェクトID.appspot.com",
    messagingSenderId: "送信者ID",
    appId: "アプリID"
    }

    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
    const auth = getAuth(app)
    export { auth }
    ```
    > **⚠ 注意**  
    > 個人の API キーや ID は公開しないでください。
5. plugins/firebase.client.js で Nuxt に登録
    ```bash
    import { auth } from '~/utils/firebase'

    export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.provide('auth', auth)
    })
    ```
6. composables/useAuth.ts で利用可能
    ```bash
    import { useNuxtApp } from 'nuxt/app'
    import type { Auth } from 'firebase/auth'

    export const useAuth = (): Auth => {
    const { $auth } = useNuxtApp()
    return $auth as Auth
    }
    ```

## 動作確認

1. Laravel バックエンドを起動（別リポジトリ）
    ```bash
    php artisan serve
    ```
2. Nuxt フロントを起動
    ```bash
    npm run dev
    ```
3. ブラウザでアクセス  
    http://localhost:3000
  - 投稿一覧ページが表示されるか確認
  - 未ログイン時はログイン画面にリダイレクトされるか確認

## 使用技術
- Nuxt 4.0.3
- Vue 3.5.18
- Pinia（状態管理）
- Firebase Authentication（ユーザー認証）

## 補足
- バックエンド API と連携して投稿・コメント・いいねを管理しています  
- Firebase はバックエンドではユーザー作成しないため、フロントでログイン・登録を行います  
- 開発中は Nuxt（フロント）と Laravel（バックエンド）を同時起動して動作確認します  