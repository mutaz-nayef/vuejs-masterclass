<script setup lang="ts">
const props = defineProps<{
  message: string
  customCode: number
  isCustomError: boolean
}>()

const error = ref({
  code: 500,
  msg: 'Ops, something went wrong!',
})

if (props.isCustomError) {
  error.value.code = props.customCode
  error.value.msg = props.message
}

console.log(props.customCode)
if (props.customCode === 404) {
  error.value.msg = 'Sorry we could not find this page :('
}
</script>
<template>
  <div>
    <iconify-icon icon="lucide:triangle-alert" class="error__icon" />
    <h1 class="error__code">{{ error.code }}</h1>
    <p class="error__msg">{{ error.msg }}</p>
    <div class="error-footer">
      <RouterLink to="/">
        <Button class="max-w-36"> Back to homepage </Button>
      </RouterLink>
    </div>
  </div>
</template>
