<template>
  <BdSection class="planChoice">
    <div class="planChoice__container">
      <h1 class="planChoice__title">
        {{ t('development@title_website') }}
      </h1>
      <h2 class="planChoice__subtitle">
        {{ t('development@subtitle_website') }}
      </h2>
      <div class="planChoice__content">
        <OrderPlan
          v-for="product in products"
          v-bind:key="product.name"
          :plan="product"
          :type="productColor(product.name)"
          @planSelected="scrollToContact($event)"
        />
      </div>
    </div>
    <div class="planChoice__orderSummary">
      <Suspense>
        <OrderSummary
          :plan="plan"
          :domain="storeBuilder.domain"
          :country="storeBuilder.country"
          :template="storeBuilder.template"
          @domainResponse="setDomainResponse($event)"
        />
      </Suspense>
      <BdForm v-if="plan" title="" :modelValue="false" autocomplete="on" @submit="checkout">
        <BdCheckbox id="terms" name="terms" v-model="fields.terms.value" :error="msg.terms">
          <div>
            {{ $t('form@I_agree_to_the') }}
            <a @click="showTerms = true" class="link"
              >{{ $t('global@terms_and_conditions').toLowerCase() }}*</a
            >
          </div>
        </BdCheckbox>
        <BdButton type="primary" :disabled="!showSubmitButton" :loading="!showSubmitButton">
          {{ $t('global@checkout') }}
        </BdButton>
      </BdForm>
      <BdModal v-model="showTerms" :title="$t('global@terms_and_conditions')">
        <AsyncContentTerms v-if="showTerms" :show-title="false" />
      </BdModal>
    </div>
  </BdSection>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import OrderSummary from '@/components/OrderSummary.vue'
import OrderPlan from '@/components/OrderPlan.vue'
import { defineAsyncComponent, onMounted, ref } from 'vue'
import { orderStore } from '@/stores/order'
import {
  handleError,
  validateForm,
  type ErrorMessages,
  type Fields
} from '@/helpers/useFormValidation'
import { builderStore } from '@/stores/builder'
import { useRouter } from 'vue-router'

const storeBuilder = builderStore()
const products = ref<OrderPlan[]>([])
const store = orderStore()
const router = useRouter()

const fields = ref<Fields>({
  terms: { value: '' }
})
const msg = ref<ErrorMessages>({})
const showTerms = ref(false)
const showSubmitButton = ref(true)

const { t } = useI18n()
const plan = ref<string | null>(null)

const contact = ref()

const AsyncContentTerms = defineAsyncComponent(() => import('@/components/ContentTerms.vue'))

const productColor = (val: string) => {
  switch (val) {
    case 'Standard':
      return 'warning'
    case 'Premium':
      return 'info'
    default:
      return ''
  }
}

onMounted(async () => {
  products.value = await store.getProducts()
})

const scrollToContact = (p: string) => {
  plan.value = p
  storeBuilder.plan = p
  if (contact.value) {
    contact.value.$el.scrollIntoView({ behavior: 'smooth' })
  }
}
//   showSubmitButton = true
//   domainResponse: Event | null = null
//   terms = false
//   showTerms = false
//   mounted(): void {
//     var data = order.get()
//     if (data != null) {
//       for (const prop in data) {
//         if (prop in this) {
//           this[prop] = data[prop]
//         }
//       }
//     }
//     if (this.domain) {
//       this.showSubmitButton = false
//     }
//   }

const setDomainResponse = () => {
  // this.showSubmitButton = true
  // this.domainResponse = e
}

const checkout = () => {
  showSubmitButton.value = false
  try {
    validateForm(fields.value)
    router.push({
      name: 'Checkout'
    })
  } catch (error) {
    const { field } = handleError(error)
    msg.value = field
    showSubmitButton.value = true
  }
}
</script>

<style lang="scss" scoped>
.planChoice {
  display: flex;
  flex-direction: column;

  @media (min-width: $breakpoint-desktop) {
    flex-direction: unset;
  }

  &__title {
    @include font-header();
  }

  &__subtitle {
    @include font-subheader();
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: $spacing-32;
    @media (min-width: $breakpoint-desktop) {
      flex-direction: row;
    }
  }

  &__container {
    flex: 5 1 0;
  }

  &__orderSummary {
    display: flex;
    flex-direction: column;
    gap: $spacing-16;
    flex: 2 1 0;
  }
}
</style>
