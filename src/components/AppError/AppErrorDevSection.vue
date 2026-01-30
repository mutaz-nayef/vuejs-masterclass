<script setup lang="ts">
defineProps<{
  message: string
  customCode: number
}>()
</script>
<template>
  <div>
    <iconify-icon icon="lucide:triangle-alert" class="error__icon" />
    <h1 class="error__code">{{ customCode }}</h1>
    <p class="error__msg">{{ message }}</p>
    <div class="error-footer">
      <RouterLink to="/">
        <Button class="max-w-36"> Back to homepage </Button>
      </RouterLink>
    </div>
  </div>
</template>
