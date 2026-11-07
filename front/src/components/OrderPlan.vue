<template>
  <BdCard :type="type" class="orderPlan">
    <template #header>
      <div class="orderPlan__header">
        <div>
          <div class="orderPlan__header__title">{{ plan.name }}</div>
          <div class="orderPlan__header__subtitle">
            {{ $t(`development@${slug}_subtitle`) }}
          </div>
        </div>
        <figure class="orderPlan__header__icon">
          <img v-if="icon" :src="icon" />
        </figure>
      </div>
    </template>
    <div class="orderPlan__content">
      <div class="orderPlan__price">
        <span><span class="orderPlan__currency">&euro;</span> {{ plan.price }} </span>/{{
          $t('development@month')
        }}
        <br />
        <span class="orderPlan__frequency">{{ $t('development@billed_annually') }}</span>
      </div>
      <BdButton class="orderPlan__button" @click="$emit('planSelected', slug)">
        {{ $t('development@cta', { plan: slug }) }}
      </BdButton>
      <p class="orderPlan__description">
        {{ $t(`development@${slug}_description`) }}
      </p>
      <table class="orderPlan__table">
        <tbody>
          <tr>
            <td>
              {{ $t('development@storage', { size: displaySize(plan.storage_mb) }) }}
            </td>
          </tr>
          <tr>
            <td>{{ $t('development@standard_themes') }}</td>
          </tr>
          <tr>
            <td>
              {{ $t('development@bandwidth', { size: displaySize(plan.bandwidth_mb) }) }}
            </td>
          </tr>
          <tr>
            <td>
              {{ $t('development@email_addresses', { number: plan.email_nb }) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </BdCard>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'

const icon = ref<string | null>(null)
const props = defineProps<{
  plan: OrderPlan
  type: string
}>()

const slug = props.plan.name.toLowerCase()

const displaySize = (mb: number) => {
  if (mb < 1024) {
    return `${mb}MB`
  } else {
    return `${mb / 1024}GB`
  }
}

onMounted(async () => {
  icon.value = (await import(`@/assets/plan_${slug}.svg`)).default
})
</script>

<style lang="scss" scoped>
.orderPlan {
  &__header {
    display: flex;
    justify-content: space-between;

    &__title {
      @include font-header();
    }

    &__subtitle {
      @include font-subheader();
    }

    &__icon {
      width: $size-64;
      height: $size-64;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: $spacing-16;
  }

  &__table {
    width: 100%;
    border-style: hidden;
    font-size: 12px;
    border-radius: $size-8;
    box-shadow: 0 0 0 1px $scheme-main-bis;

    th,
    td {
      padding: $spacing-16;
      text-align: left;
    }

    tr:nth-child(even) {
      background-color: $scheme-main-bis;
    }
  }

  &__button {
    width: 100%;
  }

  &__price {
    font-size: 24px;
    font-weight: $bold;
  }

  &__currency {
    color: $scheme-invert-bis;
    font-weight: normal;
  }

  &__frequency {
    color: $scheme-invert-bis;
    font-size: 12px;
    font-weight: normal;
  }

  &__description {
    text-align: justify;
    line-height: 1.3rem;
    @media (min-width: $breakpoint-desktop) {
      height: 110px;
    }
  }
}
</style>
