<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="max-w-md w-full bg-white rounded-lg shadow p-8">
      <h2 class="text-3xl font-bold text-center mb-6">Login to Violet Health EHR</h2>
      
      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <label class="block text-sm font-medium mb-2">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full border rounded px-3 py-2"
            placeholder="admin@example.com"
          />
        </div>
        
        <div class="mb-6">
          <label class="block text-sm font-medium mb-2">Password</label>
          <input
            v-model="password"
            type="password"
            required
            class="w-full border rounded px-3 py-2"
            placeholder="Enter your password"
          />
        </div>
        
        <div v-if="error" class="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {{ error }}
        </div>
        
        <button
          type="submit"
          class="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Login
        </button>
      </form>
      
      <p class="mt-4 text-center text-sm">
        Don't have an account? <NuxtLink to="/register" class="text-indigo-600 hover:underline">Register</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
const { login } = useAuth()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')

const handleLogin = async () => {
  try {
    error.value = ''
    await login(email.value, password.value)
    router.push('/patients')
  } catch (err) {
    error.value = 'Invalid email or password'
  }
}
</script>
