<script setup></script>

<template>
  <div className="max-w-[768px] mx-auto">
    <main
      class="px-5 py-8 lg:p-10 bg-slate-900 border border-slate-800 rounded-tl-3xl rounded-tr-3xl shadow flex flex-col gap-10 h-[calc(100vh_-_80px)] h-full overflow-y-auto"
    >
      <form class="max-w-[500px] mx-auto w-full flex flex-col gap-5">
        <h2 class="text-2xl font-semibold text-center">Login</h2>

        <p class="alert alert-danger" id="error-message"></p>

        <div class="rounded-xl overflow-hidden">
          <input
            id="email"
            type="email"
            placeholder="Email"
            class="form-input"
            name="email"
          />

          <p class="text-danger" id="email-error"></p>

          <input
            id="password"
            type="password"
            placeholder="Password"
            class="form-input"
            name="password"
          />

          <p id="password-error"></p>
          <p id="full_name-error"></p>
        </div>

        <div>
          <button type="submit" class="btn btn-lg w-full">Login</button>
        </div>
      </form>

      <div class="text-center text-gray-300 mt-5">
        Does not have an account?
        <RouterLink to="/register" class="text-blue-400 hover:underline">
          Register
        </RouterLink>
      </div>
    </main>
  </div>
</template>
