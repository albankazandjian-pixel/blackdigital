<template>
  <BdSection class="orderCheckout">
    <div class="orderCheckout__form">
      <BdBox class="orderCheckout__user">
        <h1 class="orderCheckout__title">{{ $t('global@billing_address') }}</h1>
        <div class="orderCheckout__user__content">
          <div class="orderCheckout__user__basic">
            <div>{{ storeUser.firstName }} {{ storeUser.lastName }}</div>
            <div v-if="storeUser.company">
              {{ storeUser.company }}
            </div>
            <div>
              {{ storeUser.address1 }} <br />
              {{ storeUser.zipCode }} {{ storeUser.city }}
            </div>
          </div>
          <div class="orderCheckout__user__contact">
            <div>
              <h2 class="orderCheckout__subtitle">Email</h2>
              {{ storeUser.email }}
            </div>
            <div>
              <h2 class="orderCheckout__subtitle">{{ $t('form@phone') }}</h2>
              {{ storeUser.phone }}
            </div>
          </div>
        </div>
      </BdBox>
      <BdBox class="orderCheckout__payment">
        <label class="orderCheckout__title" for="card-element">{{ $t('form@card') }}*</label>
        <div>
          <div id="card-element" class="orderCheckout__card-element">
            <!--Stripe.js injects the Card Element-->
          </div>
        </div>

        <p v-if="amount">
          {{ $t('checkout@your_card_will_be_charged') }}
          {{
            amount.toLocaleString('fr-FR', {
              style: 'currency',
              currency: 'EUR'
            })
          }}
        </p>
        <p v-if="formError" class="orderCheckout__error">
          {{ formError }}
        </p>
        <BdButton
          type="primary"
          :loading="isLoading"
          :disabled="payButtonDisabled"
          @click="payWithCard()"
        >
          {{ $t('global@validate_payment') }}
        </BdButton>
      </BdBox>
    </div>
    <Suspense>
      <OrderSummary
        :plan="storeBuilder.plan"
        @priceChange="createOrder()"
        class="orderCheckout__summary"
      />
    </Suspense>
  </BdSection>
</template>

<script lang="ts" setup>
import OrderSummary from '@/components/OrderSummary.vue'
import { builderStore } from '@/stores/builder'
import { orderStore } from '@/stores/order'
import { userStore } from '@/stores/user'
// import order from '../components/Order'
// import user from '../components/User'
import {
  loadStripe,
  type Stripe,
  type StripeCardElement,
  type StripeCardElementChangeEvent
} from '@stripe/stripe-js'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const storeBuilder = builderStore()
const storeUser = userStore()
const storeOrder = orderStore()
const isLoading = ref(false)
const amount = ref<number | null>(null)
const clientSecret = ref<string | null>(null)
const router = useRouter()
// import { Component, Vue } from 'vue-property-decorator'

const msg = ref({})
const payButtonDisabled = ref(true)
const card = ref<StripeCardElement | null>(null)
const formError = ref<string | undefined | null>(null)
const stripe = ref<Stripe | null>(null)
const { locale } = useI18n()
//   websiteType: string | null = null
//   discountCode: string | null = null
//   server: string | null = null
//   showSubmitButton = true

if (!storeBuilder.domain) {
  router.push({ name: 'DomainSearch', params: { locale: locale.value } })
}

//   mounted(): void {
//     var data = order.get()
//     if (data == null) {
//       this.$router.push({ name: 'PlanChoice' })
//     }
//     data = user.get()
//     for (const prop in data) {
//       if (prop in this) {
//         this[prop] = data[prop]
//       }
//     }
//     // this.createOrder();
//   }
const createOrder = async () => {
  msg.value = {}
  const res = await storeOrder.submit({
    plan: storeBuilder.plan ?? '',
    template: storeBuilder.template ?? '',
    brand: storeBuilder.brand ?? '',
    websiteType: storeBuilder.websiteType ?? '',
    ...(storeBuilder.newDomain && { domain: storeBuilder.domain ?? '' })
  })
  clientSecret.value = res.client_secret
  amount.value = res.amount
  await runStripe()
  //       plan: string | null
  //       template: string | null
  //       domain: string | null
  //       brand: string | null
  //       websiteType: string | null
  //       discountCode: string | null
  //       clientSecret: string | null
  //     } = {
  //       plan: this.plan,
  //       template: this.template,
  //       domain: this.domain,
  //       brand: this.brand,
  //       websiteType: this.websiteType,
  //       discountCode: this.discountCode,
  //       clientSecret: null
  //     }
  //     try {
  //       var res = await this.$api.post('/order', params)
  //       params.clientSecret = res.data.clientSecret
  //       this.clientSecret = params.clientSecret
  //       order.save(params)
  //       this.amount = res.data.amount
  //       this.loadStripe()
  //     } catch (error) {
  //       if (error.response) {
  //         data = error.response.data
  //         if ('error' in data && data.error == 'form@user_not_logged_in') {
  //           localStorage.removeItem('user')
  //           this.$router.go(-1)
  //           // this.$emit("authState", "loggedOut");
  //         }
  //         for (var i in data.errors as Array<{ param: string; msg: string }>) {
  //           // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //           // @ts-ignore
  //           this.msg[data.errors[i].param] = this.$t(
  //             // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //             // @ts-ignore
  //             data.errors[i].msg.toLowerCase()
  //           )
  //         }
  //       } else if (error.request) {
  //         // The request was made but no response was received
  //         this.server = this.$t('form@server_connection_refused')
  //       } else {
  //         // Something happened in setting up the request this triggered an Error
  //         this.server = 'Error' + error.message
  //       }
  //       this.showSubmitButton = true
  //     }
}
const runStripe = async () => {
  stripe.value = await loadStripe(import.meta.env.VITE_APP_STRIPE_PUBLISHABLE_KEY)
  if (!stripe.value) {
    return
  }
  const elements = stripe.value.elements()
  const theme = localStorage.getItem('theme')
  let color = '#ffffff'
  if (theme == 'light') {
    color = '#000000'
  }
  const style = {
    base: {
      iconColor: color,
      color: color,
      fontWeight: 400,
      fontFamily:
        'Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, Helvetica, Arial, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '20px',
      ':focus': {
        color: color
      },
      '::placeholder': {
        color: color
      },
      ':focus::placeholder': {
        color: color
      }
    },
    invalid: {
      fontFamily: 'Arial, sans-serif',
      color: '#fa755a',
      iconColor: '#fa755a'
    }
  }
  card.value = elements.create('card', { style: style })
  card.value.mount('#card-element')
  card.value.on('ready', () => {
    card.value?.focus()
  })
  card.value.on('change', cardChange)
}

const cardChange = (event: StripeCardElementChangeEvent) => {
  // Disable the Pay button if there are no card details in the Element
  payButtonDisabled.value = event.empty
  formError.value = event.complete ? null : 'error'
}

const payWithCard = async () => {
  if (!card.value || !clientSecret.value || !stripe.value) {
    return
  }
  isLoading.value = true
  payButtonDisabled.value = true
  const result = await stripe.value.confirmCardPayment(clientSecret.value, {
    payment_method: {
      card: card.value
    }
  })
  isLoading.value = false
  if (result.error) {
    formError.value = result.error.message
    payButtonDisabled.value = false
  } else {
    router.push({ name: 'ThankYou' })
  }
}
</script>

<style lang="scss" scoped>
.orderCheckout {
  display: flex;
  flex-direction: column;
  gap: $spacing-32;

  @media (min-width: $breakpoint-desktop) {
    flex-direction: unset;
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: $spacing-32;
    flex: 3 0 0;
  }

  &__user {
    display: flex;
    flex-direction: column;
    gap: $spacing-16;

    &__content {
      display: flex;
      flex-direction: column;
      gap: $spacing-32;

      @media (min-width: $breakpoint-desktop) {
        flex-direction: unset;
      }
    }
  }

  &__payment {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  &__summary {
    flex: 2 0 0;
  }

  &__title {
    @include font-header();
  }

  &__subtitle {
    @include font-default;
    margin-bottom: $spacing-8;
    font-family: 'Roboto';
    font-size: 1.2rem;
    font-weight: 700;
    line-height: 1.8rem;
  }

  &__card-element {
    @include box-shadow();
    padding: $spacing-8;
  }

  &__error {
    @include font-form-error;
    margin-top: $spacing-4;
  }
}
</style>
