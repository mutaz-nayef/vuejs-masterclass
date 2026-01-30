<script setup lang="ts">
import api from '@/services/axios'
import { columns } from '@/utils/projectsColumns'

usePageStore().pageData.title = 'Projects'

const projects = ref([])

const getProjects = async () => {
  try {
    const response = await api.get('/projects')
    projects.value = response.data.projects
  } catch (error) {
    console.error(error)
    useErrorStore().setError({
      error: error.message,
      customCode: error.response.status,
    })
  }
}
await getProjects()
</script>

<template>
  <DataTable v-if="projects" :columns="columns" :data="projects"></DataTable>
</template>
