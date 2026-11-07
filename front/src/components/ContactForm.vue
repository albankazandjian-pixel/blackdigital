<template>
  <BdForm
    :title="$t('contact@contact_us')"
    :subTitle="$t('contact@we_will_answer_you')"
    class="contact"
    :modelValue="success"
    :error="serverError"
    @submit="sendContact"
  >
    <BdInput
      id="name"
      :modelValue="fields?.name.value"
      :label="$t('form@name')"
      :placeholder="$t('form@your_name')"
      :error="msg?.name"
      @update:modelValue="updateModel('name', $event)"
    />

    <BdInput
      id="company"
      :modelValue="fields?.company.value"
      :label="$t('form@company')"
      :placeholder="$t('form@your_company_name')"
      :error="msg?.company"
      @update:modelValue="updateModel('company', $event)"
    />

    <BdInput
      id="email"
      type="email"
      :modelValue="fields?.email.value"
      label="Email"
      placeholder="email@domain.com"
      :error="msg?.email"
      @update:modelValue="updateModel('email', $event)"
    >
      <template #left>
        <font-awesome-icon icon="envelope" />
      </template>
    </BdInput>

    <BdInput
      id="phone"
      type="tel"
      :modelValue="fields?.phone.value"
      :label="$t('form@phone')"
      placeholder="0123456789"
      :error="msg?.phone"
      pattern="[0-9]{10}"
      @update:modelValue="updateModel('phone', $event)"
    >
      <span class="contact__small">Format: 0123456789</span>
      <template #left>
        <font-awesome-icon icon="phone" />
      </template>
    </BdInput>

    <BdTextarea
      id="message"
      name="message"
      :label="$t('form@your_message')"
      :modelValue="fields?.message.value"
      :error="msg?.message"
      @update:modelValue="updateModel('message', $event)"
    ></BdTextarea>

    <BdCheckbox
      id="terms"
      name="terms"
      :modelValue="fields?.terms.value"
      :error="msg?.terms"
      @update:modelValue="updateModel('terms', $event)"
    >
      <div>
        {{ $t('form@I_agree_to_the') }}
        <a @click="showTerms = true" class="link">{{ $t('global@terms_of_use').toLowerCase() }}*</a>
      </div>
    </BdCheckbox>

    <BdButton type="primary" :disabled="!showSubmitButton">
      {{ $t('global@send') }}
    </BdButton>

    <template #success>
      {{ $t('contact@thank_you_we_v_received') }}
    </template>
  </BdForm>
  <BdModal v-model="showTerms" :title="$t('global@terms_of_use')">
    <AsyncContentTerms :show-title="false" v-if="showTerms" />
  </BdModal>
</template>

<script lang="ts" setup>
import { ref, defineAsyncComponent } from 'vue'
import {
  validateForm,
  getFormValues,
  type Fields,
  type ErrorMessages,
  handleError
} from '@/helpers/useFormValidation'
import { contactStore } from '@/stores/contact'

const showTerms = ref(false)
const AsyncContentTerms = defineAsyncComponent(() => import('@/components/ContentTerms.vue'))
const store = contactStore()
const serverError = ref('')

const fields = ref<Fields>({
  name: { value: '' },
  company: { value: '' },
  email: { value: '' },
  phone: { value: '' },
  message: { value: '' },
  terms: { value: false }
})

const showSubmitButton = ref(true)
const success = ref(false)

let msg = ref<ErrorMessages>({})

async function sendContact() {
  msg.value = {}
  serverError.value = ''
  showSubmitButton.value = false

  try {
    validateForm(fields.value)

    await store.contact(getFormValues(fields.value))
    success.value = true
  } catch (error) {
    const { field, form } = handleError(error)
    msg.value = field
    serverError.value = form
    showSubmitButton.value = true
  }
}

function updateModel(fieldName: string, newValue: string | boolean) {
  fields.value[fieldName].value = newValue
  msg.value[fieldName] = ''
}
</script>

<style lang="scss" scoped>
.contact {
  justify-content: center;

  &__small {
    font-size: 0.8rem;
  }
}
</style>
