<script setup>
import { RouterView } from "vue-router";
import NavBar from "./components/NavBar.vue";

function handleShortcuts(event) {
  if (event.altKey && event.key.toLowerCase() === "w") {
    event.preventDefault();
    // Add Wallet
  }
  if (event.altKey && event.key.toLowerCase() === "n") {
    event.preventDefault();
    // Add Transaction
  }
  if (event.altKey && event.key.toLowerCase() === "t") {
    event.preventDefault();
    // Transfer Money
  }
  if (event.key === "Escape") {
    //  currently open modal
  }
}
</script>

<template>
  <div class="container">
    <NavBar />
    <div class="main">
      <RouterView />
    </div>
  </div>
</template>
