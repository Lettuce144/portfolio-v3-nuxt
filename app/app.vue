<script setup lang="ts">
import Navbar from "./components/Navbar.vue";
</script>

<template>
  <div class="min-h-screen bg-background notebook-grid">
    <Navbar />
    <main class="container mx-auto px-4 py-8">
      <NuxtPage />
    </main>
  </div>
</template>
