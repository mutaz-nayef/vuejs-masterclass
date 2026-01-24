<script setup lang="ts">
import api from '@/services/axios'

const login = async () => {
  await api.post('/api/login', {
    email: 'test@example.com',
    password: 'password',
  })
}
</script>
<template>
  <div>
    <h1>Login Page</h1>
    <a href="#" @click.prevent="login">Login</a>
  </div>
</template>
