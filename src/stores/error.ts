import type { CustomError } from '@/types/Error'

export const useErrorStore = defineStore('error-store', () => {
  const activeError = ref<null | CustomError>(null)
  const isCustomError = ref(false)

  const setError = ({ error, customCode }: { error: unknown; customCode: number }) => {
    if (typeof error === 'string') isCustomError.value = true
    if (typeof error === 'string' || error instanceof Error) {
      activeError.value = Error(error)
      activeError.value.customCode = customCode || 500
      return
    } else {
      activeError.value = error
      activeError.value.customCode = customCode || 500
      return
    }
  }

  const clearError = () => {
    activeError.value = null
    isCustomError.value = false
  }
  return {
    activeError,
    setError,
    isCustomError,
    clearError,
  }
})
