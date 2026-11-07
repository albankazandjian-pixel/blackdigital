<template>
  <div class="card">
    <div class="card__header" :class="{ ['card__header--' + type]: !!type }">
      <slot name="header" />
    </div>
    <div class="card__content">
      <slot />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { BdBoxType } from '../atoms/BdBox.vue'

defineProps<{
  type: BdBoxType
}>()
</script>

<style lang="scss" scoped>
.card {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  flex-basis: 0;
  background-color: $scheme-main;
  // border: 1px solid $scheme-main-bis;
  @include box-shadow;

  &__header {
    padding: $spacing-16;
    border-radius: 4px 4px 0 0;

    &--info,
    &--success,
    &--warning {
      box-shadow:
        0 0.25em 0.5em -0.125em var(--shadow),
        0 0 0 1px var(--shadow);
    }

    &--transparent {
      box-shadow: unset;
      background-color: unset;
    }

    &--info {
      background-color: $blue;
    }

    &--success {
      background-color: $green;
    }

    &--warning {
      background-color: $yellow;
    }

    &--alert {
      background-color: $red;
    }
  }

  &__content {
    padding: $spacing-16;
  }
}
</style>
