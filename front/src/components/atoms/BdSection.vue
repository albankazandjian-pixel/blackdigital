<template>
  <div class="section">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.section {
  display: flex;
  padding: $spacing-32 $spacing-16;
  flex-direction: column;
  justify-content: space-between;
  flex-grow: 1;
  max-width: $max-content-width;
  gap: $spacing-16;

  @media (min-width: $breakpoint-desktop) {
    padding: 50px $spacing-32;
    width: $max-content-width;
    flex-direction: row;
    gap: $spacing-32;
  }
}
</style>
