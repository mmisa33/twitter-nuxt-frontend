<template>
    <header class="header">
        <img src="/logo.png" alt="サイトロゴ" class="logo" />
        <nav class="nav-links">
            <NuxtLink to="/register" class="nav-link">新規登録</NuxtLink>
            <NuxtLink to="/login" class="nav-link">ログイン</NuxtLink>
        </nav>
    </header>
</template>

<script setup>
</script>

<style scoped>
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 30px;
    background-color: #1e2530;
}

.logo {
    height: 40px;
}

.nav-link {
    color: #fff;
    text-decoration: none;
    margin-left: 16px;
    font-weight: 500;
    transition: color 0.2s;
}

.nav-link:hover {
    color: #6a33f8;
}
</style>
