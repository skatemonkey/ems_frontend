<template>
  <div>
    <Navbar />

    <main class="content-area">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import Navbar from "./components/Navbar.vue";
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.content-area {
  padding: 20px;
}
</style>
