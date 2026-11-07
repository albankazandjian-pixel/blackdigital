<template>
  <BdSection class="forgotPassword">
    <BdBox class="forgotPassword__stretch">
      <BdForm
        :title="$t('form@password_help')"
        :subTitle="$t('form@password_help_subtitle')"
        :modelValue="success"
        :error="serverError"
        @submit="send"
      >
        <BdInput
          v-model="fields.username.value"
          type="email"
          id="email"
          name="email"
          autocomplete="on"
          label="Email"
          :error="msg.username"
          @update:modelValue="updateModel('username', $event)"
        >
          <template #left>
            <font-awesome-icon icon="envelope" />
          </template>
        </BdInput>

        <BdButton
          type="primary"
          :disabled="!showSubmitButton"
          :class="{ 'is-loading': !showSubmitButton }"
        >
          {{ $t('global@continue') }}
        </BdButton>

        <template #success>
          {{ $t('forgot@thank_you') }}
        </template>
      </BdForm>
    </BdBox>
  </BdSection>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { userStore } from '@/stores/user'
import {
  validateForm,
  type ErrorMessages,
  type Fields,
  handleError
} from '@/helpers/useFormValidation'

let msg = ref<ErrorMessages>({})

const fields = ref<Fields>({
  username: { value: '' }
})

let showSubmitButton = ref(true)
const success = ref(false)
const router = useRouter()
const store = userStore()
const serverError = ref('')

onMounted(() => {
  if (store.id) {
    router.push({ name: 'Home' })
  }
})

const send = async (): Promise<void> => {
  msg.value = {}
  showSubmitButton.value = false
  success.value = false
  serverError.value = ''

  try {
    validateForm(fields.value)
    await store.forgotPassword(fields.value.username.value as string)
    success.value = true
  } catch (error) {
    const { field, form } = handleError(error)
    msg.value = field
    serverError.value = form
    showSubmitButton.value = true
  }
}

const updateModel = (fieldName: string, newValue: string) => {
  fields.value[fieldName].value = newValue
  msg.value[fieldName] = ''
}
</script>

<style lang="scss" scoped>
.forgotPassword {
  display: flex;
  flex-direction: column;
  max-width: 480px;

  &__stretch {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
