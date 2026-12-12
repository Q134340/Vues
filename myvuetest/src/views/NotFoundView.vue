<template>
  <div class="page container not-found">
    <div class="code">404</div>
    <h1>这一页不在书架上</h1>
    <p class="muted">链接可能写错了，或者这条收藏已经被删除。</p>
    <div class="actions">
      <RouterLink to="/" class="btn btn-primary">回到首页</RouterLink>
      <RouterLink to="/shelf" class="btn">打开收藏库</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  align-items: center;
  justify-content: center;
  min-height: 62vh;
  text-align: center;
  gap: 12px;
}

.code {
  font-size: clamp(4.5rem, 14vw, 8rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.05em;
  background: linear-gradient(135deg, var(--primary), var(--warning));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.not-found h1 {
  font-size: clamp(1.3rem, 3vw, 1.8rem);
  letter-spacing: -0.02em;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 12px;
  flex-wrap: wrap;
  justify-content: center;
}
</style>
