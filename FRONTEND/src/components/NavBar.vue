<script setup>
import { useRoute } from "vue-router";
import { ref } from "vue";
const route = useRoute();

import { useAuthStore } from "../stores/auth";
const authStore = useAuthStore();
const loading = ref(false);
const errorMessage = ref("");

async function handleLogout() {
  errorMessage.value = "";
  loading.value = true;
  try {
    await authStore.logout();
  } catch {
    errorMessage.value = "Logout failed.";
  } finally {
    loading.value = false;
  }
}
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
      <RouterLink to="/overview" class="button">Home</RouterLink>
      <button @click.prevent="handleLogout" to="/wallets">
        {{ loading ? "Logging out" : "Logout" }}
      </button>
      <p v-if="errorMessage" class="text-danger">{{ errorMessage }}</p>
    </nav>

    <nav v-else class="flex gap-3">
      <RouterLink to="/login">Login</RouterLink>
      <RouterLink to="/register">Register</RouterLink>
    </nav>
  </header>
</template>
