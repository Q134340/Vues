<script setup>
import NavBar from '@/components/NavBar.vue'
</script>

<template>
  <div class="app-shell">
    <NavBar />

    <main class="app-main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <footer class="app-footer">
      Mini Shelf · Vue 3 + Express 5 + Prisma + MySQL · 多用户书影音收藏馆
    </footer>
  </div>
</template>
