<template>
  <BdForm :title="$t('form@signin')" :modelValue="success" :error="serverError" @submit="login">
    <BdInput
      v-model="fields.username.value"
      type="email"
      id="username"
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

    <BdInput
      v-model="fields.password.value"
      type="password"
      id="password"
      name="password"
      :label="$t('form@password')"
      :error="msg.password"
      @update:modelValue="updateModel('password', $event)"
    >
      <template #left>
        <font-awesome-icon icon="lock" />
      </template>
    </BdInput>

    <BdButton
      type="primary"
      :disabled="!showSubmitButton"
      :class="{ 'is-loading': !showSubmitButton }"
      class="loginForm__submit"
    >
      {{ $t('global@continue') }}
    </BdButton>

    <router-link
      :to="{
        name: 'ForgotPassword',
        params: { locale: $i18n.locale }
      }"
      class="loginForm__forgotPassword"
    >
      {{ $t('global@forgot_your_password') }}
    </router-link>
  </BdForm>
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
  username: { value: '' },
  password: { value: '' }
})

let showSubmitButton = ref(true)
const success = ref(false)
const serverError = ref('')
const router = useRouter()

const store = userStore()

onMounted(() => {
  if (store.id) {
    router.push({ name: 'Home' })
  }
})

const login = async (): Promise<void> => {
  msg.value = {}
  showSubmitButton.value = false
  success.value = false
  serverError.value = ''

  try {
    validateForm(fields.value)

    await store.login(fields.value.username.value as string, fields.value.password.value as string)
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
.loginForm {
  &__forgotPassword {
    margin-top: $spacing-8;
  }

  &__submit {
    align-self: stretch;
  }
}
</style>
