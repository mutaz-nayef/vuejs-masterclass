<script setup lang="ts">
import api from '@/services/axios'
import { columns } from '@/utils/tasksColumns'

usePageStore().pageData.title = 'My Tasks'

const tasks = ref([])

const getTasks = async () => {
  try {
    const response = await api.get('/tasks')
    tasks.value = response.data.tasks
    console.log(response.data)
  } catch (error) {
    console.error(error)
  }
}
await getTasks()
</script>

<template>
  <DataTable v-if="tasks" :columns="columns" :data="tasks" />
</template>
