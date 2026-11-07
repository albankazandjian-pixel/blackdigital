<template>
  <CommonLayout>
    <template #header>
      <ol class="conversionLayout__steps">
        <BdStep
          :completed="step > 1"
          :active="step === 1"
          @click="step > 1 && router.push({ name: 'DomainSearch' })"
        >
          {{ t('global@step1') }}
        </BdStep>
        <BdStep
          :completed="step > 2"
          :active="step === 2"
          @click="step > 2 && router.push({ name: 'TemplateChoice' })"
        >
          {{ t('global@step2') }}
        </BdStep>
        <BdStep
          :completed="step > 3"
          :active="step === 3"
          @click="step > 3 && router.push({ name: 'PlanChoice' })"
        >
          {{ t('global@step3') }}
        </BdStep>
        <BdStep :completed="step > 4" :active="step === 4"> {{ t('global@step4') }} </BdStep>
      </ol>
    </template>
    <slot />
    <Suspense v-if="step === 4">
      <OrderSummary
        :plan="storeBuilder.plan"
        @priceChange="$emit('priceChange')"
        class="conversionLayout__summary"
      />
    </Suspense>
  </CommonLayout>
</template>

<script lang="ts" setup>
import { builderStore } from '@/stores/builder'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

const storeBuilder = builderStore()
const { t } = useI18n()
const route = useRoute()
const router = useRouter()

const step = computed(() => {
  switch (route.name) {
    case 'DomainSearch':
      return 1
    case 'TemplateChoice':
      return 2
    case 'PlanChoice':
      return 3
    case 'Checkout':
      return 4
    default:
      return 0
  }
})
</script>

<style lang="scss" scoped>
.conversionLayout {
  $self: &;

  &__steps {
    display: none;
    width: 500px;

    @media (min-width: $breakpoint-desktop) {
      display: flex;
    }
  }
}
</style>
