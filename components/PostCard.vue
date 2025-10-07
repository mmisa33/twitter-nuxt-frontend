<template>
    <div class="post-card">
        <div class="post-header">
            <p class="username">{{ post.user.name }}</p>
            <div class="actions">
                <div class="action-item" @click="$emit('like', post.id)">
                    <img class="icon" :src="post.liked ? '/heart-filled.png' : '/heart.png'" alt="いいね" />
                    <span>{{ post.likes_count }}</span>
                </div>
                <div class="action-item" @click="$emit('delete', post.id)">
                    <img class="icon" src="/cross.png" alt="削除" />
                </div>
                <!-- コメント詳細アイコン（showDetailLinkがtrue時のみ表示） -->
                <div v-if="showDetailLink" class="action-item" @click="$router.push(`/posts/${post.id}`)">
                <img class="icon" src="/detail.png" alt="コメント" />
                </div>

            </div>
        </div>
        <p class="content">{{ post.content }}</p>
        <small class="date">{{ formatDate(post.created_at) }}</small>
    </div>
</template>

<script setup>
defineProps({
    post: Object,
    showDetailLink: {
        type: Boolean,
        default: true, // デフォルトでは表示
    }
})

const formatDate = (date) => new Date(date).toLocaleString()
</script>

<style scoped>
.post-card {
    padding: 15px;
    color: #fff;
    border-left: 1px solid #ccc;
    border-bottom: 1px solid #ccc;
}

.post-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.username {
    margin: 0;
    font-weight: bold;
}

.actions {
    display: flex;
    gap: 14px;
}

.action-item {
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
}

.actions .icon {
    width: 20px;
    height: 20px;
}

.content {
    margin: 2px 0;
    font-size: 14px;
}

.date {
    font-size: 12px;
    color: #aaa;
}
</style>
