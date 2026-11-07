<template>
  <div class="bdBox" :class="{ ['bdBox--' + type]: !!type }">
    <slot />
  </div>
</template>

<script lang="ts" setup>
export type BdBoxType = 'info' | 'success' | 'warning' | 'transparent' | 'alert'

defineProps<{
  type?: BdBoxType
}>()
</script>
<style lang="scss" scoped>
.bdBox {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 25px;
  @include box-shadow;
  padding: $spacing-16;
  flex-grow: 1;
  flex-basis: 0;
  background-color: $scheme-main;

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

  @media (min-width: $breakpoint-desktop) {
    flex-direction: row;
    padding: $spacing-32;
  }
}
</style>
