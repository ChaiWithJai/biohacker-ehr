<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-indigo-600">Violet Health EHR</h1>
          </div>
          <div class="flex items-center space-x-4">
            <NuxtLink to="/patients" class="text-gray-700 hover:text-indigo-600">Patients</NuxtLink>
            <NuxtLink to="/login" class="text-gray-700 hover:text-indigo-600">Login</NuxtLink>
            <NuxtLink to="/register" class="text-gray-700 hover:text-indigo-600">Register</NuxtLink>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <div class="text-center">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Open-Source EHR for Biohackers
          </h2>
          <p class="text-xl text-gray-600 mb-8">
            A minimal, extensible Electronic Health Record system built with FHIR standards
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div class="bg-white p-6 rounded-lg shadow">
              <h3 class="text-lg font-semibold mb-2">FHIR Compliant</h3>
              <p class="text-gray-600">Built on open healthcare data standards</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow">
              <h3 class="text-lg font-semibold mb-2">Extensible</h3>
              <p class="text-gray-600">Easy to customize and add new features</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow">
              <h3 class="text-lg font-semibold mb-2">Open Source</h3>
              <p class="text-gray-600">AGPL licensed for freedom and transparency</p>
            </div>
          </div>

          <div class="mt-12">
            <NuxtLink 
              to="/patients" 
              class="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 inline-block"
            >
              Get Started
            </NuxtLink>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Violet Health EHR',
  description: 'Open-source EHR boilerplate for biohackers'
})
</script>
