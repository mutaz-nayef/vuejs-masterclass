<script setup lang="ts">
import { ref } from 'vue'
import api from '@/services/axios'

const projects = ref([])

;(async function () {
  const response = await api.get('/projects')
  projects.value = response.data.projects
  console.log(response.data)
})()
</script>

<template>
  <div>
    <h1>Projects Page</h1>
    <ul>
      <li v-for="project in projects" :key="project.id">{{ project.name }}</li>
    </ul>
    <RouterLink to="/">Go to home</RouterLink>
  </div>
</template>
