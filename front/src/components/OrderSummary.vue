<template>
  <table class="orderSummary" v-if="!isLoading">
    <tbody>
      <tr v-if="domainResponse?.domain">
        <td>
          {{ domainResponse.domain }}<br />
          <span v-if="isSubDomain()">{{ $t('global@subdomain_registration') }}</span>
          <span v-else>
            {{
              $t('global@domain_registration', {
                tld: getTld(domainResponse.domain)
              })
            }}</span
          ><br />
          1 {{ $t('global@year') }}
        </td>
        <td class="has-text-right">
          <span v-if="domainResponse.price">
            {{
              domainResponse.price.toLocaleString('fr-FR', {
                style: 'currency',
                currency: 'EUR'
              })
            }}</span
          >
          <span v-else> {{ $t('global@free') }} </span><br />
          <a @click.prevent="deleteDomain">
            <font-awesome-icon icon="trash-alt" />
          </a>
        </td>
      </tr>
      <tr v-if="plan">
        <td>
          {{ getName() }} Plan<br />
          1 {{ $t('global@year') }}
        </td>
        <td class="has-text-right" v-html="displayPlan()" />
      </tr>
      <tr v-if="store.template">
        <td>
          Template {{ store.template }}<br />
          <Suspense>
            <TemplateScreenshot
              :size="256"
              type="wordpress"
              style="width: 256px"
              :slug="store.template"
            />
          </Suspense>
        </td>
        <td>
          {{ $t('global@free') }}
        </td>
      </tr>
      <tr>
        <td colspan="2">
          <BdForm
            v-if="!discountResponse.amount"
            :modelValue="false"
            @submit.prevent="validateDiscountCode"
          >
            <div class="orderSummary__combo">
              <BdInput
                v-model="discountCode"
                type="text"
                id="discountCode"
                name="discountCode"
                autocomplete="on"
                :error="msg.discountCode"
                :placeholder="$t('global@discount_code')"
                @update:modelValue="updateModel('discountCode', $event)"
              />
              <BdButton :loading="isLoading">
                {{ $t('global@apply') }}
              </BdButton>
            </div>
          </BdForm>
          <div v-else>
            {{ displayDiscount }} <br />
            {{ $t(discountResponse.description) }}
            <BdButton @click.prevent="deleteDiscount">
              <span class="icon is-small">
                <font-awesome-icon icon="times" />
              </span>
            </BdButton>
          </div>
        </td>
      </tr>
      <tr>
        <td>{{ $t('global@vat') }}</td>
        <td class="has-text-right">
          {{ displayVAT() }}
        </td>
      </tr>
      <tr>
        <td>
          <h2>{{ $t('form@subtotal') }} (EUR)</h2>
        </td>
        <td class="has-text-right">
          <h2 v-html="displayTotal()" />
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script lang="ts" setup>
import { builderStore } from '@/stores/builder'
import { orderStore } from '@/stores/order'
import TemplateScreenshot from './TemplateScreenshot.vue'
import { ref } from 'vue'
import type { ErrorMessages } from '@/helpers/useFormValidation'

const store = builderStore()
const storeOrder = orderStore()
const isLoading = ref(false)
const domainResponse = ref<DomainInfo | null>(null)
const products = ref<OrderPlan[]>([])
const discountCode = ref('')
let msg = ref<ErrorMessages>({})

const props = defineProps<{
  plan: string | null
}>()

const emit = defineEmits(['domainResponse', 'priceChange'])

try {
  isLoading.value = true
  if (store.newDomain) {
    domainResponse.value = (await store.search(store.domain as string, store.country)).matches[0]
  }
  products.value = await storeOrder.getProducts()
  emit('domainResponse')
  emit('priceChange')
} catch (e) {
  console.log(e)
} finally {
  isLoading.value = false
}

//   domainResponse: { price: string; domain: string } = { price: '', domain: '' }
//   products = {}
//   isLoading = false
//   server: string | null = null
//   showSubmitButton = true
//   msg: string | null = null
const discountResponse = ref<{ amount: number; price?: number }>({
  amount: 0
})
//   discountCode: string | null = null

const isSubDomain = () => {
  return domainResponse.value?.domain && domainResponse.value.domain.includes('blackdigital.fr')
}

const product = () => {
  return products.value.find((product) => product.name.toLowerCase() === props.plan)
}

const getName = () => {
  return product()?.name ?? ''
}

const displayPlan = () => {
  return product()?.price.toLocaleString('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  })
}

const displayVAT = () => {
  var plan = props.plan,
    domainPrice = domainResponse.value?.price,
    discountAmount = discountResponse.value.amount,
    p = product()
  var fixed = 0
  if (domainPrice) {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    fixed += domainPrice
  }
  if (p) {
    const price = getVAT(plan, fixed, discountAmount)
    return price.toLocaleString('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    })
  }
  return ''
}
//   get displayDiscount(): string {
//     var plan = this.plan,
//       domainPrice = this.domainResponse.price,
//       discountAmount = this.discountResponse.amount
//     // eslint-disable-next-line @typescript-eslint/ban-ts-comment
//     // @ts-ignore
//     var discount = this.getDiscountAmount(plan, domainPrice, discountAmount)
//     if (discountAmount) {
//       return (
//         '- ' +
//         (discount.toLocaleString('fr-FR', {
//           style: 'currency',
//           currency: 'EUR'
//         }) +
//           ' (- ' +
//           discountAmount +
//           '%)')
//       )
//     }
//     return ''
//   }

const getVAT = (plan: string, fixed?: number, discount?: number) => {
  return (getWholesalePrice(plan, fixed, discount) as number) * 0.2
}
const getWholesalePrice = (plan: string, fixed?: number, discount?: number) => {
  const p = product()
  if (typeof fixed == 'undefined') {
    fixed = 0
  }
  if (p) {
    if (discount) {
      return (12 * p.price + fixed) * (1 - discount / 100)
    }
    return 12 * p.price + fixed
  }
  return ''
}

const getTotalPrice = (plan: string, fixed?: number, discount?: number) => {
  return (getWholesalePrice(plan, fixed, discount) as number) + getVAT(plan, fixed, discount)
}

const displayTotal = () => {
  const plan = props.plan,
    domainPrice = domainResponse.value?.price,
    discountAmount = discountResponse.value.amount
  var fixed = 0
  if (domainPrice) {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    fixed += domainPrice
  }
  if (product()) {
    var price = getTotalPrice(plan, fixed, discountAmount)
    return price.toLocaleString('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    })
  }
  return ''
}

//   @Watch('domain')
//   onDomainChange(val: string): void {
//     if (val) {
//       this.getDomain()
//     }
//   }

//   async mounted(): Promise<void> {
//     await this.getProducts()

//     if (this.domain) {
//       await this.getDomain()
//     }

//     var data: Record<string, unknown> = order.get()
//     if (data != null) {
//       if ('discountCode' in data) {
//         // eslint-disable-next-line @typescript-eslint/ban-ts-comment
//         // @ts-ignore
//         this.discountCode = data.discountCode
//       }
//     }

//     if (this.discountCode) {
//       await this.validateDiscountCode()
//     } else {
//       this.$emit('priceChange')
//     }
//   }

//   async deleteDiscount(): Promise<void> {
//     order.save({ discountCode: null })
//     this.discountCode = null
//     // eslint-disable-next-line @typescript-eslint/ban-ts-comment
//     // @ts-ignore
//     this.discountResponse = { amount: '' }
//     this.$emit('priceChange')
//   }

const validateDiscountCode = async () => {
  //     // this.showSubmitButton = false;
  //     this.server = null
  //     this.msg = null
  //     try {
  //       const discount = await this.$api.post('/discount/validate', {
  //         code: this.discountCode
  //       })
  //       this.discountResponse = discount.data.data
  //       order.save({ discountCode: this.discountCode })
  //       this.$emit('priceChange')
  //     } catch (error) {
  //       order.save({ discountCode: null })
  //       // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //       // @ts-ignore
  //       this.discountResponse = { amount: '' }
  //       if (error.response) {
  //         var data = error.response.data
  //         for (var i in data.errors) {
  //           this.msg = this.$t(data.errors[i].msg.toLowerCase())
  //         }
  //       } else if (error.request) {
  //         // The request was made but no response was received
  //         this.server = this.$t('form@server_connection_refused')
  //       } else {
  //         // Something happened in setting up the request that triggered an Error
  //         this.server = 'Error' + error.message
  //       }
  //       // this.showSubmitButton = true;
  //     }
}

const getTld = (domain: string) => {
  if (!domain) {
    return ''
  }
  var splits = domain.split('.')
  return '.' + splits[splits.length - 1].toUpperCase()
}
//   getDiscountAmount(plan: string, fixed: number, discount: number): number {
//     return ((this.getWholesalePrice(plan, fixed) as number) * discount) / 100
//   }

//   @Emit('priceChange')
const deleteDomain = () => {
  domainResponse.value = null
  store.domain = null
}
</script>

<style lang="scss" scoped>
.orderSummary {
  width: 100%;
  border-style: hidden;
  border-radius: $size-8;
  background-color: $scheme-main;
  box-shadow: 0 0 0 1px $scheme-main-bis;

  th,
  td {
    padding: $spacing-16;
    text-align: left;
  }

  tr:nth-child(even) {
    background-color: $scheme-main-bis;
  }

  &__combo {
    display: flex;
    :deep(.input) {
      flex-grow: 1;
    }
    :deep(.bdButton) {
      border-bottom-left-radius: 0;
      border-top-left-radius: 0;
    }
    :deep(.input__input) {
      border-bottom-right-radius: 0;
      border-top-right-radius: 0;
      border-right: 0;
    }
  }
}
</style>
