<script setup>
import { ref } from "vue";
import { useAuthStore } from "../stores/auth";

const authStore = useAuthStore();
const name = ref("");
const email = ref("");
const password = ref("");
const errorMessage = ref("");
const loading = ref(false);

async function handleRegister() {
  errorMessage.value = "";
  loading.value = true;
  try {
    await authStore.register(name.value, email.value, password.value);
  } catch (err) {
    errorMessage.value = ("Register failed.", err);
    throw err;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="max-w-[768px] mx-auto">
    <main
      class="px-5 py-8 lg:p-10 bg-slate-900 border border-slate-800 rounded-tl-3xl rounded-tr-3xl shadow flex flex-col gap-10 h-[calc(100vh_-_80px)] h-full overflow-y-auto"
    >
      <form
        @submit.prevent="handleRegister"
        class="max-w-[500px] mx-auto w-full flex flex-col gap-5"
      >
        <h2 class="text-2xl font-semibold text-center">Register</h2>

        <!-- Error message -->
        <p class="alert alert-danger" id="error-message"></p>

        <div class="rounded-xl overflow-hidden">
          <input
            v-model="email"
            id="email"
            type="email"
            placeholder="Email"
            class="form-input"
            name="email"
          />

          <p class="text-danger" id="email-error"></p>

          <input
            v-model="password"
            id="password"
            type="password"
            placeholder="Password"
            class="form-input"
            name="password"
          />

          <p id="password-error"></p>

          <input
            v-model="name"
            id="full_name"
            type="text"
            placeholder="Full Name"
            class="form-input"
            name="full_name"
          />

          <p id="full_name-error"></p>
        </div>

        <div>
          <button type="submit" class="btn btn-lg w-full">
            {{ loading ? "Register..." : "Register" }}
          </button>
        </div>
      </form>

      <div class="text-center text-gray-300 mt-5">
        Already have an account?
        <RouterLink to="/login" class="text-blue-400 hover:underline">
          Login
        </RouterLink>
      </div>
    </main>
  </div>
</template>
