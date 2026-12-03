<template>
  <div class="max-w-[768px] mx-auto">
    <header class="h-[80px] px-5 flex items-center justify-between">
      <div class="flex items-center gap-5">
        <h1 class="text-xl tracking-wide font-medium">
          Pintar<span class="font-bold text-green-500">Menabung</span>
        </h1>
      </div>

      <nav class="flex gap-3">
        <a href="/login">Login</a>
        <a href="/register">Register</a>
      </nav>
    </header>

    <main
      class="px-5 py-8 lg:p-10 bg-slate-900 border border-slate-800 rounded-tl-3xl rounded-tr-3xl shadow flex flex-col gap-10 h-[calc(100vh_-_80px)] overflow-y-auto"
    >
      <form class="max-w-[500px] mx-auto w-full flex flex-col gap-5">
        <h2 class="text-2xl font-semibold text-center">Register</h2>

        <!-- Error message -->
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

          <input
            id="full_name"
            type="text"
            placeholder="Full Name"
            class="form-input"
            name="full_name"
          />

          <p id="full_name-error"></p>
        </div>

        <div>
          <button type="submit" class="btn btn-lg w-full">Register</button>
        </div>
      </form>

      <div class="text-center text-gray-300 mt-5">
        Already have an account?
        <a href="/login" class="text-blue-400 hover:underline"> Login </a>
      </div>
    </main>
  </div>
</template>
