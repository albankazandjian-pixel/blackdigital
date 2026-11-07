<template>
  <BdSection class="dashboard">
    <h1 class="dashboard__title">{{ $t('global@welcome') }} {{ user.firstName }}</h1>

    <h1 class="title">
      {{ $t('global@orders') }}
    </h1>
    <div v-if="orders.length" class="table-container">
      <table class="table">
        <thead>
          <tr>
            <td />
            <td>{{ $t('global@domain') }}</td>
            <td>{{ $t('global@plan') }}</td>
            <td>{{ $t('global@status') }}</td>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.public_order_id">
            <td>
              {{ order.public_order_id }}
            </td>
            <td>
              {{ order.domain }}
            </td>
            <td>
              {{ order.plan }}
            </td>
            <td>
              {{ order.status }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else>You have no orders</div>

    <BdForm
      :title="$t('global@support')"
      :sub-title="$t('dashboard@support_subtitle')"
      :modelValue="success"
      @submit="checkForm"
    >
      <BdSelect
        id="topic"
        v-model="fields.topic.value"
        name="topic"
        :label="$t('global@topic')"
        @update:modelValue="updateModel('topic', $event)"
        :options="{
          website: $t('support_topics.website'),
          billing: $t('support_topics.billing'),
          other: $t('support_topics.other')
        }"
        :error="msg.topic"
      />

      <BdTextarea
        id="message"
        name="message"
        :label="$t('form@your_message')"
        :modelValue="fields.message.value"
        :error="msg.message"
        @update:modelValue="updateModel('message', $event)"
      ></BdTextarea>

      <BdButton type="primary" :disabled="!showSubmitButton">
        {{ $t('global@send') }}
      </BdButton>

      <template #success>
        {{ $t('contact@thank_you_we_v_received') }}
      </template>
    </BdForm>
  </BdSection>
</template>
<script lang="ts" setup>
import {
  handleError,
  type ErrorMessages,
  type Fields,
  validateForm
} from '@/helpers/useFormValidation'
import { contactStore } from '@/stores/contact'
import { userStore } from '@/stores/user'
import { onMounted, ref } from 'vue'

const fields = ref<Fields>({
  topic: { value: '' },
  message: { value: '' }
})

const msg = ref<ErrorMessages>({})

const user = ref<Record<string, string>>({})
const orders = ref<{ public_order_id: string; domain: string; plan: string; status: string }[]>([])
const serverError = ref('')
const showSubmitButton = ref(true)
const success = ref(false)

const storeUser = userStore()
const storeContact = contactStore()

onMounted(async () => {
  await getUserData()
})

const getUserData = async (): Promise<void> => {
  try {
    const res = await storeUser.getUser()
    user.value = res.user
    orders.value = res.orders
  } catch (error) {
    console.log(error)
  }
}

const checkForm = async (): Promise<void> => {
  msg.value = {}
  showSubmitButton.value = false

  try {
    validateForm(fields.value)
    await storeContact.contactSupport(
      fields.value.topic.value as string,
      fields.value.message.value as string
    )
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
  delete msg.value[fieldName]
}
</script>

<style lang="scss" scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  &__title {
    @include font-header;
  }
}
</style>
