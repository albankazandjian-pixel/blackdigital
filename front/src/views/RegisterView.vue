<template>
  <BdSection class="register">
    <BdBox class="register__stretch">
      <BdForm
        :title="$t('global@title_register')"
        :subTitle="$t('global@subtitle_register')"
        :modelValue="success"
        autocomplete="on"
        :error="serverError"
        @submit="checkForm"
      >
        <BdInput
          id="firstName"
          v-model="fields.firstName.value"
          name="firstName"
          type="text"
          :label="$t('form@firstName')"
          :placeholder="$t('form@your_first_name')"
          :error="msg.firstName"
          @update:modelValue="updateModel('firstName', $event)"
        />
        <BdInput
          id="lastName"
          v-model="fields.lastName.value"
          name="lastName"
          type="text"
          :label="$t('form@lastName')"
          :placeholder="$t('form@your_last_name')"
          :error="msg.lastName"
          @update:modelValue="updateModel('lastName', $event)"
        />

        <BdRadio
          name="isCompany"
          :label="$t('form@are_you_an_individual')"
          v-model="fields.isCompany.value"
          :options="{
            false: $t('form@individual'),
            true: $t('form@company')
          }"
          :error="msg.isCompany"
          @update:modelValue="updateModel('isCompany', $event)"
        />

        <BdInput
          v-if="fields.isCompany.value === 'true'"
          id="company"
          v-model="fields.company.value"
          type="text"
          name="company"
          :label="$t('form@company')"
          :placeholder="$t('form@your_company_name')"
          :error="msg.company"
          @update:modelValue="updateModel('company', $event)"
        />

        <BdInput
          id="address1"
          v-model="fields.address1.value"
          name="address1"
          type="text"
          :placeholder="$t('form@your_address')"
          :label="$t('form@address1')"
          :error="msg.address1"
          @update:modelValue="updateModel('address1', $event)"
        />

        <BdInput
          id="city"
          v-model="fields.city.value"
          name="city"
          type="text"
          :placeholder="$t('form@your_city')"
          :label="$t('form@city')"
          :error="msg.city"
          @update:modelValue="updateModel('city', $event)"
        />

        <BdInput
          id="zipCode"
          v-model="fields.zipCode.value"
          name="zipCode"
          type="text"
          :placeholder="$t('form@your_zip_code')"
          :label="$t('form@zipCode')"
          :error="msg.zipCode"
          @update:modelValue="updateModel('zipCode', $event)"
        />

        <BdSelect
          id="country"
          v-model="fields.country.value"
          name="country"
          :label="$t('form@country')"
          @update:modelValue="updateModel('country', $event)"
          :options="sortedCountries"
          :error="msg.country"
          :placeholder="$t('form@choose_your_country')"
        />

        <BdInput
          v-model="fields.email.value"
          type="email"
          id="email"
          name="email"
          autocomplete="on"
          label="Email"
          :error="msg.email"
          @update:modelValue="updateModel('email', $event)"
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
          placeholder="********"
          :error="msg.password"
          :guide="$t('form@password_guideline')"
          @update:modelValue="updateModel('password', $event)"
        >
          <template #left>
            <font-awesome-icon icon="lock" />
          </template>
        </BdInput>

        <BdInput
          v-model="fields.phone.value"
          type="phone"
          id="phone"
          name="phone"
          :label="$t('form@phone')"
          :error="msg.phone"
          pattern="[0-9\+\-\(\) ]{5,}"
          placeholder="+33 6 12 34 56 78"
          @update:modelValue="updateModel('phone', $event)"
          guide="Format: +33 6 12 34 56 78"
        />

        <BdCaptcha
          id="captcha"
          label="Verification"
          v-model="fields.captcha.value"
          :error="msg.captcha"
          @update:modelValue="updateModel('captcha', $event)"
        />

        <BdCheckbox
          id="terms"
          name="terms"
          :modelValue="fields.terms.value"
          :error="msg.terms"
          @update:modelValue="updateModel('terms', $event)"
        >
          <div>
            {{ $t('form@I_agree_to_the') }}
            <a @click="showTerms = true" class="link"
              >{{ $t('global@terms_of_use').toLowerCase() }}*</a
            >
          </div>
        </BdCheckbox>

        <BdButton type="primary" :disabled="!showSubmitButton" :loading="!showSubmitButton">
          {{ $t('global@register') }}
        </BdButton>
      </BdForm>
    </BdBox>
  </BdSection>
  <BdModal v-model="showTerms" :title="$t('global@terms_of_use')">
    <AsyncContentTerms v-if="showTerms" :show-title="false" />
  </BdModal>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref, defineAsyncComponent } from 'vue'
import { userStore } from '@/stores/user'
import { useI18n } from 'vue-i18n'
import {
  getFormValues,
  validateForm,
  handleError,
  type Fields,
  type ErrorMessages
} from '@/helpers/useFormValidation'

const showTerms = ref(false)
const AsyncContentTerms = defineAsyncComponent(() => import('@/components/ContentTerms.vue'))
let showSubmitButton = ref(true)

let success = false

let msg = ref<ErrorMessages>({})

const serverError = ref('')

const fields = ref<Fields>({
  firstName: { value: '' },
  lastName: { value: '' },
  isCompany: { value: 'false' },
  company: { value: '', optional: true },
  address1: { value: '' },
  zipCode: { value: '' },
  city: { value: '' },
  country: { value: '' },
  email: { value: '' },
  password: { value: '' },
  phone: { value: '' },
  terms: { value: '' },
  captcha: { value: '' }
})

const store = userStore()

const { locale, messages } = useI18n()

onMounted(async () => {
  await getCaptcha()
})

const getCaptcha = async () => {
  try {
    const res: string = await store.fetchCaptcha()
    const captcha = document.getElementById('captchaImg')
    if (captcha) {
      captcha.innerHTML = res
    }
  } catch (error) {
    const { form } = handleError(error)
    serverError.value = form
  }
}

const checkForm = async () => {
  msg.value = {}
  serverError.value = ''
  showSubmitButton.value = false

  try {
    validateForm(fields.value)

    await store.createUser(getFormValues(fields.value))
  } catch (error) {
    const { field, form } = handleError(error)
    msg.value = field
    serverError.value = form
    await getCaptcha()
    showSubmitButton.value = true
  }
}

const updateModel = (fieldName: string, newValue: string) => {
  if (fieldName === 'isCompany') {
    fields.value['company'].optional = newValue === 'false'
  }
  fields.value[fieldName].value = newValue
  delete msg.value[fieldName]
}

const sortedCountries = computed((): Record<string, string> => {
  return Object.entries(messages.value[locale.value].iso3136 as Record<string, string>)
    .sort(([, a], [, b]) => {
      if (a < b) {
        return -1
      }
      if (a > b) {
        return 1
      }
      return 0
    })
    .reduce((r, [k, v]) => ({ ...r, [k]: v }), {})
})
</script>

<style lang="scss" scoped>
.register {
  display: flex;
  flex-direction: column;
  max-width: 480px;

  &__stretch {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
