<template>
    <div class="comment-card">
        <div class="comment-header">
            <p class="username">{{ comment.user?.name || '名無し' }}</p>
        </div>
        <p class="content">{{ comment.content }}</p>
        <small class="date">{{ formatDate(comment.created_at) }}</small>
    </div>
</template>

<script setup>
defineProps({
    comment: Object
})

const formatDate = (date) => date ? new Date(date).toLocaleString() : ''
</script>

<style scoped>
.comment-card {
    padding: 15px;
    color: #fff;
    border-left: 1px solid #ccc;
    border-bottom: 1px solid #ccc;
}

.comment-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.username {
    margin: 0;
    font-size: 14px;
}

.content {
    margin: 4px 0;
    font-size: 10px;
}

.date {
    font-size: 12px;
    color: #aaa;
}
</style>
