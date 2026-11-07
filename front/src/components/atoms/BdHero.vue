<template>
  <div class="hero" :class="{ ['hero--' + type]: !!type }">
    <BdSection class="hero__section">
      <slot />
    </BdSection>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  type?: string
}>()
</script>

<style lang="scss" scoped>
.hero {
  display: flex;
  background-color: $scheme-main-bis;
  padding: $spacing-32 $spacing-16;
  flex-direction: column;
  justify-content: center;
  flex-grow: 1;
  align-self: stretch;
  gap: $spacing-16;

  &__section.section {
    padding: 0;
  }

  @media (min-width: $breakpoint-desktop) {
    padding: $spacing-64 $spacing-32;
    flex-direction: row;
    gap: $spacing-32;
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
}
</style>
