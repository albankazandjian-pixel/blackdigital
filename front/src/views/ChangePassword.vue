<template>
  <BdSection class="changePassword">
    <BdBox class="changePassword__stretch">
      <BdForm
        :modelValue="success2"
        :title="$t('form@password_help')"
        :error="serverError"
        @submit="send"
      >
        <template v-if="dataReady && success && !success2">
          <h2 class="subtitle">
            {{ $t('form@changepassword_help_subtitle') }}
          </h2>
          <BdInput
            id="password"
            v-model="fields.password.value"
            :label="$t('form@new_password')"
            type="password"
            name="password"
            placeholder="********"
            :error="msg.password"
            :guide="$t('form@password_guideline')"
          >
            <template #left>
              <font-awesome-icon icon="lock" />
            </template>
          </BdInput>

          <BdInput
            id="confirmPassword"
            v-model="fields.confirmPassword.value"
            :label="$t('form@confirm_password')"
            type="password"
            name="confirmPassword"
            placeholder="********"
            :error="msg.confirmPassword"
          >
            <template #left>
              <font-awesome-icon icon="lock" />
            </template>
          </BdInput>

          <BdButton type="primary" :disabled="!showSubmitButton">
            {{ $t('global@continue') }}
          </BdButton>
        </template>
        <div v-if="dataReady && msg.token" class="notification is-danger">
          {{ msg.token }}
        </div>
        <div v-if="success2" class="notification is-success">
          {{ $t('form@password_was_reset') }}
        </div>
      </BdForm>
    </BdBox>
  </BdSection>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { userStore } from '@/stores/user'
import FormError from '@/helpers/FormError'
import { useRoute } from 'vue-router'
import {
  validateForm,
  type ErrorMessages,
  type Fields,
  handleError
} from '@/helpers/useFormValidation'

const msg = ref<ErrorMessages>({})
let serverError = ref('')

const fields = ref<Fields>({
  password: { value: '' },
  confirmPassword: { value: '' }
})

let showSubmitButton = ref(true)
let success = ref(false)
let dataReady = ref(false)
let success2 = ref(false)
const store = userStore()
const route = useRoute()

onMounted(async () => {
  await validateToken()
  dataReady.value = true
})

const validateToken = async (): Promise<void> => {
  try {
    store.validateToken(route.params.user as string, route.params.token as string)
    success.value = true
  } catch (error) {
    if (error instanceof FormError) {
      msg.value = error.errors
    }
    showSubmitButton.value = true
  }
}

const send = async (): Promise<void> => {
  msg.value = {}
  showSubmitButton.value = false

  try {
    validateForm(fields.value)
    await store.changePassword(
      route.params.user as string,
      route.params.token as string,
      fields.value.password.value as string,
      fields.value.confirmPassword.value as string
    )
    success2.value = true
  } catch (error) {
    const { field, form } = handleError(error)
    msg.value = field
    serverError.value = form
    showSubmitButton.value = true
  }
}
</script>

<style lang="scss" scoped>
.changePassword {
  display: flex;
  flex-direction: column;
  max-width: 480px;

  &__stretch {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
