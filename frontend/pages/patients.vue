<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <NuxtLink to="/" class="text-2xl font-bold text-indigo-600">Violet Health EHR</NuxtLink>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-sm">{{ user?.email }} ({{ user?.role }})</span>
            <button @click="logout(); router.push('/login')" class="text-sm text-gray-700 hover:text-indigo-600">Logout</button>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-3xl font-bold text-gray-900">Patients</h2>
          <button 
            @click="showAddForm = true"
            class="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Add Patient
          </button>
        </div>

        <div v-if="showAddForm" class="bg-white p-6 rounded-lg shadow mb-6">
          <h3 class="text-xl font-semibold mb-4">Add New Patient</h3>
          <form @submit.prevent="addPatient">
            <div class="grid grid-cols-2 gap-4">
              <input v-model="newPatient.firstName" placeholder="First Name" required class="border p-2 rounded" />
              <input v-model="newPatient.lastName" placeholder="Last Name" required class="border p-2 rounded" />
              <input v-model="newPatient.email" type="email" placeholder="Email" class="border p-2 rounded" />
              <input v-model="newPatient.phone" placeholder="Phone" class="border p-2 rounded" />
            </div>
            <div class="mt-4 flex gap-2">
              <button type="submit" class="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Save</button>
              <button type="button" @click="showAddForm = false" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">Cancel</button>
            </div>
          </form>
        </div>

        <div class="bg-white shadow overflow-hidden sm:rounded-lg">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="patient in patients" :key="patient.id">
                <td class="px-6 py-4 whitespace-nowrap">{{ patient.firstName }} {{ patient.lastName }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ patient.email }}</td>
                <td class="px-6 py-4 whitespace-nowrap">{{ patient.phone }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <button @click="exportPatient(patient.id)" class="text-indigo-600 hover:text-indigo-900">Export</button>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="patients.length === 0" class="text-center py-12 text-gray-500">
            No patients yet. Add your first patient above!
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
const config = useRuntimeConfig()
const apiBase = config.public.apiBase
const { loadFromStorage, getAuthHeaders, isAuthenticated, user, logout } = useAuth()
const router = useRouter()

const patients = ref([])
const showAddForm = ref(false)
const newPatient = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
})

const fetchPatients = async () => {
  try {
    const response = await fetch(`${apiBase}/api/patients`, {
      headers: getAuthHeaders()
    })
    if (response.ok) {
      patients.value = await response.json()
    } else {
      console.error('Failed to fetch patients')
    }
  } catch (error) {
    console.error('Error fetching patients:', error)
  }
}

const addPatient = async () => {
  try {
    const response = await fetch(`${apiBase}/api/patients`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders()
      },
      body: JSON.stringify(newPatient.value)
    })
    if (response.ok) {
      showAddForm.value = false
      newPatient.value = { firstName: '', lastName: '', email: '', phone: '' }
      await fetchPatients()
    }
  } catch (error) {
    console.error('Error adding patient:', error)
  }
}

const exportPatient = async (patientId) => {
  try {
    const response = await fetch(`${apiBase}/api/patients/${patientId}/export`, {
      headers: getAuthHeaders()
    })
    if (response.ok) {
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `patient-${patientId}-data.json`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    }
  } catch (error) {
    console.error('Error exporting patient:', error)
  }
}

onMounted(() => {
  loadFromStorage()
  if (!isAuthenticated.value) {
    router.push('/login')
  } else {
    fetchPatients()
  }
})
</script>
