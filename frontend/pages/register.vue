<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="max-w-md w-full bg-white rounded-lg shadow p-8">
      <h2 class="text-3xl font-bold text-center mb-6">Register for Violet Health EHR</h2>
      
      <form @submit.prevent="handleRegister">
        <div class="mb-4">
          <label class="block text-sm font-medium mb-2">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full border rounded px-3 py-2"
            placeholder="you@example.com"
          />
        </div>
        
        <div class="mb-4">
          <label class="block text-sm font-medium mb-2">Password</label>
          <input
            v-model="password"
            type="password"
            required
            class="w-full border rounded px-3 py-2"
            placeholder="Create a password"
          />
        </div>
        
        <div class="mb-6">
          <label class="block text-sm font-medium mb-2">Role</label>
          <select v-model="role" class="w-full border rounded px-3 py-2">
            <option value="patient">Patient</option>
            <option value="clinician">Clinician</option>
            <option value="researcher">Researcher</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        
        <div v-if="error" class="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {{ error }}
        </div>
        
        <button
          type="submit"
          class="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Register
        </button>
      </form>
      
      <p class="mt-4 text-center text-sm">
        Already have an account? <NuxtLink to="/login" class="text-indigo-600 hover:underline">Login</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
const { register } = useAuth()
const router = useRouter()

const email = ref('')
const password = ref('')
const role = ref('patient')
const error = ref('')

const handleRegister = async () => {
  try {
    error.value = ''
    await register(email.value, password.value, role.value)
    router.push('/patients')
  } catch (err) {
    error.value = 'Registration failed. Please try again.'
  }
}
</script>
