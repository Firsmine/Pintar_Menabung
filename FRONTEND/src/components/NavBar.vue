<script setup>
import { useRoute } from "vue-router";
const route = useRoute();
</script>

<template>
  <header class="h-[80px] px-5 flex items-center justify-between">
    <h1 class="text-xl tracking-wide font-medium">
      Pintar<span class="font-bold text-green-500">Menabung</span>
    </h1>

    <nav
      v-if="route.name !== 'login' && route.name !== 'register'"
      class="flex gap-3"
    >
      <RouterLink to="/wallets">Home</RouterLink>
    </nav>

    <nav v-else class="flex gap-3">
      <RouterLink to="/login">Login</RouterLink>
      <RouterLink to="/register">Register</RouterLink>
    </nav>
  </header>
</template>
